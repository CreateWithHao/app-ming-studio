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
  let current;
  let inMemory = { sequence: 0, remaining: [] };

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
        Array.isArray(state?.remaining) &&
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
    const byline = artwork ? (zh ? '图源' : 'Image') : (zh ? '摄影' : 'Photo');
    document.getElementById('scene-byline').textContent =
      byline + ' · ' + (zh && current.authorZh ? current.authorZh : current.author);
    caption.textContent = title;
    document.getElementById('full-scene-title').textContent = title;
    document.getElementById('full-scene-note').textContent = note;
    document
      .getElementById('photo-close')
      .setAttribute('aria-label', zh ? '关闭图像' : 'Close image');
    trigger.setAttribute(
      'aria-label',
      zh ? '欣赏完整图像，' + title : 'View full image, ' + title,
    );
    const heading = document.createElement('h3');
    heading.textContent = artwork
      ? (zh ? '馆藏图像' : 'Collection image')
      : (zh ? '背景摄影' : 'Cover photograph');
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
      ? (zh ? '原作经裁切并转为 WebP。' : 'Cropped from the original and converted to WebP. ')
      : (zh ? '图片已缩小并转为 WebP。' : 'Resized and converted to WebP. ');
    changes.textContent = preparation + (zh
      ? '展示时按屏幕尺寸取景。图片沿用上述许可。'
      : 'The frame adapts to your screen. The image retains the license above.');
    credit.replaceChildren(heading, attribution, changes);
  }

  function rotate() {
    const saved = readRotation();
    let remaining = saved.catalog === catalog && Array.isArray(saved.remaining)
      ? [...new Set(saved.remaining)].filter(
          (id) => byId.has(id) && id !== saved.last,
        )
      : [];
    if (!remaining.length) {
      remaining = [...byId.keys()];
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      if (remaining.length > 1 && remaining[0] === saved.last) {
        const j = 1 + Math.floor(Math.random() * (remaining.length - 1));
        [remaining[0], remaining[j]] = [remaining[j], remaining[0]];
      }
    }
    current = byId.get(remaining.shift());
    saveRotation({
      last: current.id,
      remaining,
      catalog,
      sequence: saved.sequence + 1,
    });
    image.style.objectPosition = current.position || 'center';
    image.src = current.file;
    updateLanguage();
  }

  function openScene() {
    // Coordinate simultaneous opens in same-origin tabs when Web Locks is available.
    try {
      if (navigator.locks?.request) {
        navigator.locks.request(key, rotate).catch(rotate);
        return;
      }
    } catch {
      // Sandboxed pages may expose the property but deny access to it.
    }
    rotate();
  }

  const sceneDialog = document.getElementById('scene-dialog');
  trigger.addEventListener('click', () => {
    if (!current) return;
    const fullImage = document.getElementById('full-scene-photo');
    fullImage.src = current.file;
    fullImage.alt = image.alt;
    sceneDialog.showModal();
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
