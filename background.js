(() => {
  const photos = globalThis.MingPhotos;
  if (!Array.isArray(photos) || !photos.length) return;

  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  const catalog = [...byId.keys()].sort().join('|');
  const key = 'ming-photo-rotation-v1';
  const image = document.getElementById('scene-photo');
  const caption = document.getElementById('scene-caption');
  const credit = document.getElementById('photo-credit');
  const trigger = document.getElementById('scene-credit-trigger');
  // Pale paper and silk need dark type. The other covers use light type.
  const paper = new Set([
    'culture-679368',
    'culture-398727',
    'culture-143237',
    'culture-130497',
    'culture-130940',
    'culture-141693',
    'culture-679355',
    'culture-149098',
    'culture-679377',
    'culture-679347',
    'culture-679352',
    'culture-679353',
    'culture-679376',
    'culture-149615',
    'culture-152824',
    'culture-152829',
    'culture-161286',
    'culture-149612',
    'culture-152833',
    'culture-160290',
    'culture-162869',
    'culture-136951',
    'culture-136409',
    'culture-679088',
    'culture-679369',
    'culture-149658',
    'culture-143776',
    'culture-149791',
  ]);
  // Start each shuffled set with one cover from each theme, in random order.
  const openings = [
    [
      'culture-679368',
      'culture-398727',
      'culture-679088',
      'culture-143776',
      'culture-149791',
    ],
    [
      'tasteart-moon-gate',
      'tasteart-brushes',
      'garden-window',
      'lifeart-river',
      'urban-binhai',
    ],
    [
      'techart-fast',
      'techart-wenchang',
      'lifeart-curve',
      'techart-chuanshan',
      'urban-husutong',
    ],
  ];
  let current;
  let inMemory = { sequence: 0, order: [] };

  function readRotation() {
    const candidates = [inMemory];
    for (const store of ['localStorage', 'sessionStorage']) {
      try {
        candidates.push(JSON.parse(window[store].getItem(key)));
      } catch {
        // Some browsers restrict storage for local files and private windows.
      }
    }
    try {
      candidates.push(history.state?.[key]);
    } catch {
      // Same-page navigation can still use the in-memory copy.
    }
    return candidates.reduce(
      (latest, state) =>
        (Array.isArray(state?.order) || Array.isArray(state?.remaining)) &&
        Number.isSafeInteger(state.sequence) &&
        state.sequence > latest.sequence
          ? state
          : latest,
      inMemory,
    );
  }

  function saveRotation(state) {
    inMemory = state;
    for (const store of ['localStorage', 'sessionStorage']) {
      try {
        window[store].setItem(key, JSON.stringify(state));
      } catch {
        // Keep the next available store in sync as a fallback.
      }
    }
    try {
      history.replaceState({ ...history.state, [key]: state }, '');
    } catch {
      // An embedded document can restrict access to all three stores.
    }
  }

  function link(text, href) {
    const element = document.createElement('a');
    element.textContent = text;
    element.href = href;
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
    return element;
  }

  function updateLanguage() {
    if (!current) return;
    const zh = document.documentElement.lang.startsWith('zh');
    const artwork = current.kind === 'artwork';
    const title = zh ? current.zh : current.en;
    const note = (zh ? current.noteZh : current.noteEn) || '';
    image.alt = note ? title + ' · ' + note : title;
    document
      .getElementById('scene-prev')
      .setAttribute('aria-label', zh ? '上一幅' : 'Previous image');
    document
      .getElementById('scene-next')
      .setAttribute('aria-label', zh ? '下一幅' : 'Next image');
    document.getElementById('scene-byline').textContent =
      zh && current.authorZh ? current.authorZh : current.author;
    caption.textContent = title;
    document.getElementById('full-scene-title').textContent = title;
    document.getElementById('full-scene-note').textContent = note;
    document
      .getElementById('photo-close')
      .setAttribute('aria-label', zh ? '关闭图像' : 'Close image');
    trigger.setAttribute(
      'aria-label',
      zh ? '欣赏作品，' + title : 'Explore the image, ' + title,
    );
    const heading = document.createElement('h3');
    heading.textContent = artwork
      ? zh
        ? '馆藏图像'
        : 'Collection image'
      : current.kind === 'illustration'
        ? zh
          ? '背景插画'
          : 'Illustration'
        : zh
          ? '背景摄影'
          : 'Cover photograph';
    const attribution = document.createElement('p');
    attribution.append(
      link(current.title, current.source),
      ' · ',
      current.author + (current.copyright ? ' · ' + current.copyright : ''),
      ' · ',
      link(current.license, current.licenseUrl),
    );
    const changes = document.createElement('p');
    const preparation = current.cropped
      ? zh
        ? '原作经裁切并转为 WebP。'
        : 'Cropped from the original and converted to WebP. '
      : zh
        ? '图片已缩小并转为 WebP。'
        : 'Resized and converted to WebP. ';
    changes.textContent =
      preparation +
      (zh
        ? '展示时按屏幕尺寸取景。图片沿用上述许可。'
        : 'The frame adapts to your screen. The image retains the license above.');
    credit.replaceChildren(heading, attribution, changes);
  }

  function rotate(step) {
    const saved = readRotation();
    let order = saved.order || [];
    let index = order.indexOf(saved.last);
    const fresh =
      saved.catalog !== catalog ||
      index < 0 ||
      order.length !== photos.length ||
      !order.every((id) => byId.has(id));
    // Reload exhausts the shuffled set before starting a new one.
    // The gallery arrows can browse both ways, including across the ends.
    if (fresh || (!step && index === order.length - 1)) {
      order = [...byId.keys()];
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const covers = new Set(
        openings.map((group) =>
          order.find((id) => group.includes(id) && id !== saved.last),
        ),
      );
      order = order
        .filter((id) => covers.has(id))
        .concat(order.filter((id) => !covers.has(id)));
      index = 0;
    } else {
      // A second tab may have moved the shared cursor since this page opened.
      if (current && step) index = order.indexOf(current.id);
      index = (index + (step || 1) + order.length) % order.length;
      if (order[index] === current?.id) index = (index + 1) % order.length;
    }
    current = byId.get(order[index]);
    saveRotation({
      last: current.id,
      order,
      catalog,
      sequence: saved.sequence + 1,
    });
    document.body.classList.toggle('paper', paper.has(current.id));
    const number = String(index + 1).padStart(2, '0');
    document.getElementById('counter').innerHTML =
      number + '<span>/</span>' + photos.length;
    image.style.objectPosition = current.position || 'center';
    image.src = current.file;
    updateLanguage();
    if (sceneDialog.open) displayArtwork();
  }

  function openScene(step = 0) {
    const advance = () => rotate(step);
    // Coordinate simultaneous opens in same-origin tabs when Web Locks is available.
    try {
      if (navigator.locks?.request) {
        navigator.locks.request(key, advance).catch(advance);
        return;
      }
    } catch {
      // Sandboxed pages may expose the property but deny access to it.
    }
    advance();
  }

  document
    .getElementById('scene-prev')
    .addEventListener('click', () => openScene(-1));
  document
    .getElementById('scene-next')
    .addEventListener('click', () => openScene(1));
  const sceneDialog = document.getElementById('scene-dialog');
  const controls = document.querySelector('.gallery-controls');
  function displayArtwork() {
    const fullImage = document.getElementById('full-scene-photo');
    fullImage.src = current.file;
    fullImage.alt = caption.textContent;
  }
  trigger.addEventListener('click', () => {
    if (!current) return;
    displayArtwork();
    sceneDialog.querySelector('.dialog-head').prepend(controls);
    sceneDialog.showModal();
  });
  sceneDialog.addEventListener('close', () => trigger.after(controls));
  sceneDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') openScene(-1);
    if (event.key === 'ArrowRight') openScene(1);
  });
  document
    .getElementById('photo-close')
    .addEventListener('click', () => sceneDialog.close());

  window.MingBackground = { updateLanguage };
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) openScene();
  });
  openScene();
})();
