(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const strings = {
    brand: ['Ming Studio', '名笺'],
    create: ['Create a name', '起名'],
    formatLabel: ['Name order', '原名写法'],
    single: ['Given name only', '仅填名或单名'],
    givenFirst: ['Given name, then family name', '名在前，姓在后'],
    familyFirst: ['Family name, then given name', '姓在前，名在后'],
    familyLabel: ['Family name', '姓'],
    familyPronLabel: ['How do you say your family name?', '姓怎么读？'],
    familyError: [
      'Enter your family name, or choose “Given name only”.',
      '请填写姓，或选择“仅填名或单名”。',
    ],
    familyPronError: [
      'Add the sound of your family name in Latin letters.',
      '请用拉丁字母补充姓的读音。',
    ],
    cardTab: ['Name card', '姓名卡'],
    how: ['How it works', '取名方法'],
    title: ['Your name,', '为你取个'],
    title2: ['in Chinese.', '中文名。'],
    intro: [
      'Find a Chinese name that echoes your own, in sound and meaning.',
      '从原名的读音出发，找到声音相近、寓意也合心意的中文名字。',
    ],
    given: ['Given or sole name', '名或单名'],
    try: ['Try', '试试'],
    meaning: ['What does your name mean?', '你的名字有什么含义？'],
    optional: ['Optional', '选填'],
    tune: ['Pronunciation & meaning', '读音与寓意'],
    pronLabel: ['How do you say your name?', '你的名字怎么读？'],
    pronHint: [
      'Write the sounds in Latin letters. Separate syllables with hyphens.',
      '用拉丁字母写出近似读音，音节之间可加短横线。',
    ],
    traitLabel: ['A quality you’d like to express', '你希望名字体现哪种特质？'],
    any: ['No preference', '不限'],
    wisdom: ['Wisdom', '智慧'],
    strength: ['Strength', '力量'],
    grace: ['Grace', '优雅'],
    peace: ['Peace', '安宁'],
    light: ['Light', '光明'],
    generate: ['Find my Chinese name', '寻找我的中文名'],
    method: ['Method & sources', '取名方法与来源'],
    sample: ['Example name card', '示例姓名卡'],
    for: ['A name for ', '给'],
    forEnd: ['', '的中文名'],
    surname: ['Family name', '姓'],
    personal: ['Given name', '名'],
    hear: ['Hear Mandarin', '听普通话读音'],
    copy: ['Copy name', '复制姓名'],
    copied: ['Name copied.', '姓名已复制。'],
    manualCopy: ['Select and copy: ', '可选中复制：'],
    audioMissing: [
      'This browser has no on-device Mandarin voice available. See the pinyin under each character.',
      '此浏览器未提供本机普通话语音，可查看每个汉字下方的拼音。',
    ],
    why: ['Why this name?', '推荐理由'],
    choices: ['Suggested names', '候选名字'],
    sourceLink: ['Name origin', '查看原名词源'],
    sound: ['Sound match', '近音对应'],
    english: ['US English reading (CMUdict)', '美式英语参考读音（CMUdict）'],
    known: ['Suggested reading', '参考读音'],
    user: ['Your reading', '你提供的读音'],
    estimated: ['Estimated reading', '推测读音'],
    meaningKnown: ['Recorded meaning', '原名释义'],
    meaningUser: ['Your meaning', '你提供的含义'],
    unknown: [
      'The original meaning is unknown. You can add it to refine the suggestions.',
      '原名含义待确认，可补充释义后重新匹配。',
    ],
    yesMatch: [
      'A given-name character echoes this meaning.',
      '名字用字与这一寓意有关联。',
    ],
    noMatch: [
      'The given name was chosen for its sound and positive associations. The original meaning has no close match here.',
      '此名保留近音与正向寓意，暂未找到贴近原义的用字。',
    ],
    yesTrait: [
      'The selected quality is reflected in the given name.',
      '名字用字包含所选特质。',
    ],
    noTrait: [
      'There was no close sound match expressing the selected quality.',
      '近音候选中未匹配到所选特质。',
    ],
    nameError: ['Enter your given name to begin.', '请先填写你的原名。'],
    pronError: [
      'Please add a pronunciation using Latin letters, such as so-fee-ah.',
      '请补充拉丁字母读音，例如 so-fee-ah。',
    ],
    ready: ['Your name suggestions are ready.', '中文名候选已生成。'],
    selection: ['Selected name', '当前姓名'],
    close: ['Close', '关闭'],
  };
  let lang = 0;
  try {
    lang = localStorage.getItem('ming-language') === 'zh' ? 1 : 0;
  } catch {}
  const t = (key) => strings[key][lang];
  const svg = (id) =>
    '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const esc = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[c],
    );
  let request = { name: 'Moana', pronunciation: '', meaning: '', trait: '' },
    data = NameEngine.generate(request);
  let example = true,
    index = 0,
    errorKey = '';
  function syncNameFields() {
    const order = $('name-format').value;
    const family = $('family-field');
    const hasFamily = order !== 'single';
    family.hidden = !hasFamily;
    $('family-name').required = hasFamily;
    $('given-field').querySelector('label').textContent = t(
      hasFamily ? 'personal' : 'given',
    );
    $('family-reading-field').hidden = !hasFamily;
    const fields = $('source-fields');
    if (order === 'family-first') fields.prepend(family);
    else fields.append(family);
  }
  function originalDisplayName(input) {
    if (!input.familyName) return input.name;
    const parts =
      input.order === 'family-first'
        ? [input.familyName, input.name]
        : [input.name, input.familyName];
    return parts.join(
      parts.every((part) =>
        /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+$/u.test(
          part,
        ),
      )
        ? ''
        : ' ',
    );
  }
  $('name-format').addEventListener('change', () => {
    syncNameFields();
    $('error').textContent = '';
    errorKey = '';
    for (const id of [
      'name',
      'family-name',
      'family-reading',
      'pronunciation',
    ]) {
      $(id).removeAttribute('aria-invalid');
      $(id).removeAttribute('aria-describedby');
    }
  });
  function updateLanguage() {
    document.documentElement.lang = lang ? 'zh-Hans' : 'en';
    document.title = t('brand') + (lang ? ' · 中文起名' : ' · Chinese Name Generator by Sound and Meaning');
    document
      .querySelectorAll('[data-t]')
      .forEach((el) => (el.textContent = t(el.dataset.t)));
    $('lang').lastElementChild.textContent = lang ? 'EN' : '中文';
    $('lang').lastElementChild.lang = lang ? 'en' : 'zh-Hans';
    $('lang').setAttribute(
      'aria-label',
      lang ? 'Switch to English' : '切换为中文',
    );
    document
      .querySelector('.view-switch')
      .setAttribute('aria-label', t('brand'));
    $('family-name').placeholder = lang ? '例如 Tanaka' : 'e.g. Tanaka';
    $('family-reading').placeholder = lang
      ? '例如 tah-nah-kah'
      : 'e.g. tah-nah-kah';
    $('name').placeholder = lang ? '例如 Moana' : 'e.g. Moana';
    $('meaning').placeholder = lang
      ? '中／英文，例如：智慧、光明'
      : 'In English or Chinese, e.g. wisdom';
    $('pronunciation').placeholder = lang ? '例如 so-fee-ah' : 'e.g. so-fee-ah';
    $('close').setAttribute('aria-label', t('close'));
    document.querySelector('.help').setAttribute('aria-label', t('how'));
    $('error').textContent = errorKey ? t(errorKey) : '';
    syncNameFields();
    globalThis.MingBackground?.updateLanguage();
    render();
  }
  function render() {
    const r = data.results[index];
    const profile =
      globalThis.NameProfiles[
        request.name.normalize('NFKC').trim().toLowerCase()
      ];
    const origin =
      profile && data.source === 'known'
        ? ' <a href="' +
          esc(profile.sourceUrl) +
          '" target="_blank" rel="noreferrer">' +
          t('sourceLink') +
          ' ↗</a>'
        : '';
    const note =
      data.source === 'unknown'
        ? t('unknown') +
          (profile
            ? ' <a href="' +
              esc(profile.sourceUrl) +
              '" target="_blank" rel="noreferrer">' +
              t('sourceLink') +
              ' ↗</a>'
            : '')
        : t(data.source === 'known' ? 'meaningKnown' : 'meaningUser') +
          ' · ' +
          esc(lang ? data.meaningZh || data.meaning : data.meaning) +
          '<br>' +
          t(r.matchedMeaning ? 'yesMatch' : 'noMatch') +
          origin;
    const added = r.meaningAddition
      ? '<p>' +
        (lang ? '取义用字' : 'Character chosen for meaning') +
        ' · ' +
        esc(r.meaningAddition) +
        '</p>'
      : '';
    const omitted = r.omittedSounds?.length
      ? '<p>' +
        (lang ? '省略的原名音节' : 'Original syllables omitted') +
        ' · ' +
        esc(r.omittedSounds.join(' · ')) +
        '</p>'
      : '';
    const matchedChars = r.characters.filter((c) =>
      r.meaningCharacters.includes(c.hanzi),
    );
    const bridge = matchedChars.length
      ? '<p class="meaning-bridge">' +
        esc(lang ? data.meaningZh || data.meaning : data.meaning) +
        ' &rarr; ' +
        matchedChars
          .map((c) => esc(c.hanzi) + ' · ' + esc(lang ? c.zh : c.en))
          .join(' / ') +
        '</p>'
      : '';
    const orderLine =
      '<p class="order-line">' +
      esc(t('surname')) +
      ' <b lang="zh-Hans">' +
      esc(r.characters[0].hanzi) +
      '</b> <span aria-hidden="true">·</span> ' +
      esc(t('personal')) +
      ' <b lang="zh-Hans">' +
      esc(
        r.characters
          .slice(1)
          .map((c) => c.hanzi)
          .join(''),
      ) +
      '</b></p>';
    let familyNote = '';
    if (data.familyReading) {
      const labels = {
        hanzi: lang ? '沿用原姓' : 'Original surname retained',
        user: lang ? '你提供的姓氏读音' : 'Your family-name reading',
        estimated: lang ? '推测的姓氏读音' : 'Estimated family-name reading',
      };
      familyNote =
        '<p>' +
        labels[data.familyReadingSource] +
        ' · ' +
        esc(request.familyName) +
        ' (' +
        esc(data.familyReading) +
        ')';
      if (data.familyReadingSource !== 'hanzi')
        familyNote +=
          '<br>' +
          (lang ? '取音' : 'Sound used') +
          ' · ' +
          esc(data.familyAnchor) +
          ' → ' +
          esc(r.characters[0].pinyin);
      familyNote += '</p>';
    }
    const pairing = r.soundPairs
      .map((p) => esc(p.from) + ' → ' + esc(p.to))
      .join(' · ');
    $('result').innerHTML =
      '<div class="choices" role="group" aria-label="' +
      t('choices') +
      '">' +
      data.results
        .map(
          (result, i) =>
            '<button type="button" data-index="' +
            i +
            '" lang="zh-Hans" aria-pressed="' +
            (i === index) +
            '">' +
            esc(result.hanzi) +
            '</button>',
        )
        .join('') +
      '</div>' +
      '<div class="nameplate" aria-label="' +
      esc(r.hanzi) +
      '">' +
      r.characters
        .map(
          (c) =>
            '<div class="glyph"><b lang="zh-Hans">' +
            esc(c.hanzi) +
            '</b><i>' +
            esc(c.pinyin) +
            '</i></div>',
        )
        .join('') +
      '</div>' +
      '<h2 id="card-heading" class="card-caption">' +
      (example ? t('sample') + ' · ' : '') +
      esc(t('for') + originalDisplayName(request) + t('forEnd')) +
      '</h2>' +
      orderLine +
      '<div class="card-actions"><button type="button" id="hear">' +
      svg('sound') +
      t('hear') +
      '</button><button type="button" id="copy-name">' +
      svg('copy') +
      t('copy') +
      '</button></div><p class="inline-status" id="action-status" role="status"></p>' +
      '<details id="reason" open><summary>' +
      t('why') +
      svg('chevron').replace('class="icon"', 'class="icon fold"') +
      '</summary>' +
      '<div class="breakdown">' +
      r.characters
        .map(
          (c, i) =>
            '<div class="char-row"><span class="char-badge' +
            (c.hanzi.length > 1 ? ' compound' : '') +
            '" lang="zh-Hans">' +
            esc(c.hanzi) +
            '</span><p>' +
            (i
              ? esc(lang ? c.zh : c.en) + '<small>' + t('personal') + '</small>'
              : t('surname') + ' · ' + esc(c.pinyin)) +
            '</p></div>',
        )
        .join('') +
      '</div>' +
      '<div class="notes">' +
      bridge +
      familyNote +
      '<p>' +
      t(data.soundSource) +
      ' · ' +
      esc(data.pronunciation) +
      '<br>' +
      t('sound') +
      ' · ' +
      pairing +
      '</p>' +
      added +
      omitted +
      '<p>' +
      note +
      '</p>' +
      (request.trait
        ? '<p>' + t(r.matchedTrait ? 'yesTrait' : 'noTrait') + '</p>'
        : '') +
      '</div></details>';
  }
  const tabs = [$('create-tab'), $('card-tab')];
  function showView(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      $(tab.getAttribute('aria-controls')).hidden = !active;
    }
  }
  for (const tab of tabs) {
    tab.addEventListener('click', () => showView(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['Home', 'End', 'ArrowLeft', 'ArrowRight'].includes(event.key))
        return;
      event.preventDefault();
      const next =
        event.key === 'Home'
          ? tabs[0]
          : event.key === 'End'
            ? tabs[1]
            : tabs.find((t) => t !== tab);
      showView(next);
      next.focus();
    });
  }
  function generate() {
    const order = $('name-format').value;
    const next = {
      order,
      familyName: order === 'single' ? '' : $('family-name').value.trim(),
      familyPronunciation:
        order === 'single' ? '' : $('family-reading').value.trim(),
      name: $('name').value.trim(),
      pronunciation: $('pronunciation').value.trim(),
      meaning: $('meaning').value.trim(),
      trait: $('trait').value,
    };
    const output =
      order !== 'single' && !next.familyName
        ? { error: 'familyName' }
        : NameEngine.generate(next);
    const errors = {
      name: ['nameError', 'name'],
      familyName: ['familyError', 'family-name'],
      familyPronunciation: ['familyPronError', 'family-reading'],
      pronunciation: ['pronError', 'pronunciation'],
    };
    for (const [, id] of Object.values(errors)) {
      $(id).removeAttribute('aria-invalid');
      $(id).removeAttribute('aria-describedby');
    }
    errorKey = output.error ? errors[output.error][0] : '';
    $('error').textContent = errorKey ? t(errorKey) : '';
    if (output.error) {
      const field = $(errors[output.error][1]);
      if (field.closest('#tuning')) $('tuning').open = true;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', 'error');
      field.focus();
      return;
    }
    request = next;
    data = output;
    example = false;
    index = 0;
    render();
    $('announce').textContent = t('ready') + ' ' + data.results[0].hanzi;
    showView($('card-tab'));
    $('card-tab').focus({ preventScroll: true });
    if (matchMedia('(max-width:799px)').matches)
      $('studio').scrollIntoView({ block: 'start' });
  }
  $('name-form').addEventListener('submit', (e) => {
    e.preventDefault();
    generate();
  });
  document.querySelector('.examples').addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    $('name-format').value = 'single';
    syncNameFields();
    $('family-name').value = '';
    $('family-reading').value = '';
    $('name').value = e.target.textContent;
    $('pronunciation').value = '';
    $('meaning').value = '';
    generate();
  });
  $('lang').addEventListener('click', () => {
    lang = 1 - lang;
    try {
      localStorage.setItem('ming-language', lang ? 'zh' : 'en');
    } catch {}
    updateLanguage();
  });
  $('result').addEventListener('click', async (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const r = data.results[index];
    if (button.dataset.index !== undefined) {
      index = Number(button.dataset.index);
      render();
      document
        .querySelector('[data-index="' + index + '"]')
        .focus({ preventScroll: true });
      $('announce').textContent =
        t('selection') + ' ' + data.results[index].hanzi;
      return;
    }
    if (button.id === 'copy-name') {
      try {
        await navigator.clipboard.writeText(r.hanzi + ' · ' + r.pinyin);
        $('action-status').textContent = t('copied');
      } catch {
        $('action-status').textContent =
          t('manualCopy') + r.hanzi + ' · ' + r.pinyin;
      }
    }
    if (button.id === 'hear') {
      const voice = window.speechSynthesis
        ?.getVoices()
        .find(
          (v) =>
            v.localService &&
            /^(cmn|zh(?:[-_](?:CN|SG|TW|Hans|Hant))(?:[-_](?:CN|SG|TW))?$|zh$)/i.test(
              v.lang,
            ) &&
            !/cantonese|yue|粤|廣東/i.test(v.name),
        );
      if (!voice) {
        $('action-status').textContent = t('audioMissing');
        return;
      }
      const message = new SpeechSynthesisUtterance(r.hanzi);
      message.lang = voice.lang;
      message.voice = voice;
      message.rate = 0.78;
      message.onerror = () => {
        if (document.getElementById('action-status'))
          $('action-status').textContent = t('audioMissing');
      };
      speechSynthesis.cancel();
      speechSynthesis.speak(message);
    }
  });
  window.speechSynthesis?.getVoices();
  document.querySelectorAll('[data-method]').forEach((b) =>
    b.addEventListener('click', () => {
      const parts = lang
        ? [
            [
              '先听读音',
              '分别填写姓和名时，姓和名各自匹配；中文候选统一姓在前。只填名时，从原名的参考读音或你填写的读音中提取音节，再寻找普通话读音相近的姓和名。多音节原名会取其中一部分。',
            ],
            [
              '再看字义',
              '在近音候选中，优先匹配原义，再考虑你选择的特质。资料库有多种解释的原名，可由你补充具体含义。',
            ],
            [
              '筛选名字',
              '使用常见姓氏和带正向寓意的用字，并对组合做普通话谐音筛查。方言读音和地区联想可能不同。计算在你的设备上完成。',
            ],
            [
              '设计与数据参考',
              '移动版保留起名和姓名卡两个视图。文字刊头参考《巴黎评论》，摄影与题注参考《Aperture》。原名词源链接随结果提供。美式读音取自 CMUdict，与公开的常见名拼写表交叉筛选。pypinyin 和 CCNC 用于研究汉字读音和姓名结构。',
            ],
          ]
        : [
            [
              'Start with sound',
              'When you enter both parts, we match your family name and given name separately. Chinese suggestions put the family name first. With a given name alone, we match parts of your suggested or supplied pronunciation to Mandarin surname and given-name syllables. Longer names may contribute only a few sounds.',
            ],
            [
              'Look for meaning',
              'Within that sound shortlist, we look for a link to your original meaning, then your preferred quality. You can supply a meaning for an ambiguous name.',
            ],
            [
              'Screen combinations',
              'We use familiar surnames and positive given-name characters and screen for selected awkward Mandarin homophones. Regional associations can vary. Names are processed on your device.',
            ],
            [
              'Design & data references',
              'The typographic masthead draws on The Paris Review and the photographic presentation on Aperture. Known name origins are linked on each result. US English readings come from CMUdict, filtered by a list of given names. We also consulted pypinyin and CCNC for Mandarin readings and name structure.',
            ],
          ];
      $('method-body').innerHTML =
        parts.map(([h, p]) => '<h3>' + h + '</h3><p>' + p + '</p>').join('') +
        '<p><a target="_blank" rel="noreferrer" href="https://www.theparisreview.org/">The Paris Review ↗</a> · <a target="_blank" rel="noreferrer" href="https://aperture.org/editorial/">Aperture ↗</a> · <a target="_blank" rel="noreferrer" href="https://github.com/cmusphinx/cmudict">CMUdict ↗</a> · <a target="_blank" rel="noreferrer" href="https://github.com/hadley/data-baby-names">Name spellings ↗</a> · <a target="_blank" rel="noreferrer" href="https://github.com/mozillazg/python-pinyin">pypinyin ↗</a> · <a target="_blank" rel="noreferrer" href="https://github.com/jaaack-wang/ccnc">CCNC ↗</a></p>';
      $('method-dialog').showModal();
    }),
  );
  $('close').addEventListener('click', () => $('method-dialog').close());
  updateLanguage();
})();
