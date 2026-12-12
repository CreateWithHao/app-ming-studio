// All readings are Mandarin. Surname glosses identify their role in the name.
(function () {
  'use strict';

  const surnameRows = `苏 sū
林 lín
安 ān
沈 shěn
陆 lù
卢 lú
何 hé
罗 luó
叶 yè
莫 mò
方 fāng
高 gāo
顾 gù
陈 chén
江 jiāng
石 shí
唐 táng
许 xǔ
周 zhōu
马 mǎ
梁 liáng
宋 sòng
徐 xú
杨 yáng
温 wēn
季 jì
夏 xià
钟 zhōng
程 chéng
潘 pān
米 mǐ
齐 qí
杜 dù
田 tián
傅 fù
柯 kē
乔 qiáo
雷 léi
白 bái
易 yì
艾 ài
韩 hán
贺 hè
黎 lí
宁 nìng
李 lǐ
施 shī
陶 táo
尹 yǐn
蓝 lán
柳 liǔ
梅 méi
戴 dài
范 fàn
丁 dīng
沙 shā
向 xiàng
孟 mèng
康 kāng
纪 jǐ
欧 ōu
俞 yú
胡 hú
庞 páng
邵 shào
万 wàn
段 duàn
巴 bā
左 zuǒ
贝 bèi
岳 yuè
索 suǒ
毕 bì
穆 mù`;

  // Positive characters suitable for given names. Tags describe the gloss, not the bearer.
  const givenRows = `安|ān|平安|peace|peace
宁|níng|安宁|tranquility|peace
恬|tián|安适|serenity|peace
静|jìng|宁静|stillness|peace
和|hé|和睦|harmony|peace kindness
舒|shū|舒展自在|ease|peace grace
怡|yí|和悦|contentment|joy peace
悦|yuè|喜悦|delight|joy
欣|xīn|欣喜|joy|joy
欢|huān|欢乐|happiness|joy
畅|chàng|畅达|free expression|joy
笑|xiào|笑容|a smile|joy
朗|lǎng|明朗|brightness|light joy
晴|qíng|晴朗|clear skies|light sun
明|míng|明亮、明辨|clarity and insight|light wisdom
晖|huī|日光|sunlight|light sun
曦|xī|晨光|first light|dawn light sun hope
晨|chén|清晨|morning|light hope
昕|xīn|黎明|dawn|dawn light sun hope
昭|zhāo|光明|radiance|light
映|yìng|映照|reflection of light|light
阳|yáng|阳光|sunshine|light sun
烁|shuò|闪耀|sparkle|light
辉|huī|光辉|brilliance|light
灿|càn|灿烂|splendor|light
煜|yù|照耀|illumination|light
星|xīng|星辰|star|star light
月|yuè|月亮|moon|moon nature
皓|hào|洁白明亮|luminous white|light
慧|huì|智慧|wisdom|wisdom
睿|ruì|睿智|discernment|wisdom
哲|zhé|明智|wisdom|wisdom
智|zhì|才智|intelligence|wisdom
思|sī|思考|thought|wisdom
知|zhī|知晓|knowledge|wisdom
理|lǐ|道理、条理|reason|wisdom
敏|mǐn|敏捷、聪敏|quick understanding|wisdom
颖|yǐng|聪颖|intelligence|wisdom
博|bó|博学|breadth of learning|wisdom
学|xué|学问|learning|wisdom
文|wén|文采|literary talent|learning
书|shū|书卷|books|learning
斐|fěi|文采出众|literary distinction|learning
才|cái|才能|talent|learning
艺|yì|技艺|artistry|music learning
雅|yǎ|高雅|elegance|grace beauty
娴|xián|娴雅|refinement|grace
婉|wǎn|温婉|gentleness|grace kindness
娜|nà|姿态优美|graceful bearing|grace beauty
纳|nà|接纳、包容|openness and acceptance|kindness
姿|zī|风姿|poise|grace beauty
美|měi|美好|beauty|beauty
妍|yán|美好|loveliness|beauty grace
秀|xiù|秀美、出众|beauty and distinction|beauty
丽|lì|美丽|beauty|beauty
佳|jiā|美好|excellence|beauty
嘉|jiā|美好、赞许|excellence and praise|noble praise
仪|yí|仪态|dignified bearing|grace noble
芳|fāng|芳香|fragrance|flower nature
芬|fēn|芬芳|sweet fragrance|flower nature
菲|fēi|草木芳美|fragrant foliage|nature beauty
芙|fú|芙蓉|lotus blossom|flower nature
蓉|róng|芙蓉|hibiscus or lotus blossom|flower nature
兰|lán|兰花|orchid|flower nature
莲|lián|莲花|lotus|flower nature
荷|hé|荷花|lotus blossom|flower nature
莉|lì|茉莉|jasmine|flower nature
菊|jú|菊花|chrysanthemum|flower nature
蕊|ruǐ|花蕊|heart of a flower|flower nature
梅|méi|梅花|plum blossom|flower nature
芷|zhǐ|白芷、香草|fragrant herb|nature
英|yīng|英才、花朵|distinction or blossom|flower strength
茵|yīn|绿草如茵|soft green grass|nature
萱|xuān|萱草|daylily|flower nature
竹|zhú|竹子|bamboo|nature
松|sōng|松树|pine tree|forest nature
柏|bǎi|柏树|cypress|forest nature
桐|tóng|桐树|paulownia tree|forest nature
森|sēn|森林|forest|forest nature
林|lín|树林|woodland|forest nature
枫|fēng|枫树|maple|forest nature
青|qīng|青翠|verdant green|nature
岚|lán|山间雾气|mountain mist|nature mountain
山|shān|山岳|mountain|mountain nature
岳|yuè|高山|great mountain|mountain strength
峰|fēng|山峰|mountain peak|mountain strength
岩|yán|岩石|rock|stone mountain strength
川|chuān|河川|river|river nature
溪|xī|溪流|stream|river nature
澜|lán|波澜|great waves|sea river
涛|tāo|大浪|surging waves|sea
洋|yáng|海洋|ocean|sea nature
海|hǎi|大海|sea|sea nature
清|qīng|清澈|clarity|clarity purity
泉|quán|泉水|spring water|river nature
露|lù|露水|dew|dew nature
云|yún|云朵|cloud|nature
雨|yǔ|雨水|rain|nature
雪|xuě|雪花|snow|nature
春|chūn|春天|springtime|spring hope nature
秋|qiū|秋天|autumn|nature
珠|zhū|珍珠|pearl|pearl beauty
珍|zhēn|珍贵|precious|precious beauty
玉|yù|美玉|jade|jade beauty
琳|lín|美玉|fine jade|jade beauty
瑶|yáo|美玉|precious jade|jade beauty
瑾|jǐn|美玉|lustrous jade|jade beauty
瑜|yú|美玉|fine jade|jade beauty
琪|qí|美玉|beautiful jade|jade beauty
珂|kē|似玉的美石|jade-like stone|jade beauty
珊|shān|珊瑚|coral|sea beauty
瑞|ruì|吉祥|good fortune|luck blessing hope
祺|qí|吉祥|good fortune|luck blessing hope
望|wàng|期望|aspiration|hope
新|xīn|新生|renewal|hope
远|yuǎn|高远|far-reaching ambition|hope
航|háng|航行|voyage|hope
志|zhì|志向|aspiration|strength hope
毅|yì|坚毅|resolve|strength
勇|yǒng|勇敢|courage|strength
健|jiàn|强健|vigor|health strength
刚|gāng|刚强|fortitude|strength
立|lì|自立|independence|strength
坚|jiān|坚定|steadfastness|strength
恒|héng|持之以恒|constancy|strength
卓|zhuó|卓越|excellence|strength
豪|háo|豪迈|boldness|strength
雄|xióng|雄健|strength|strength
威|wēi|威严|commanding presence|strength
力|lì|力量|strength|strength
胜|shèng|胜利|victory|victory strength
凯|kǎi|凯旋|triumph|victory strength
捷|jié|获胜、敏捷|victory and agility|victory
杰|jié|杰出|distinction|strength
仁|rén|仁爱|benevolence|kindness love
慈|cí|慈爱|compassion|kindness love
善|shàn|善良|kindness|kindness
恩|ēn|恩惠|favor and kindness|kindness grace blessing
怀|huái|心怀、包容|embrace and openness|kindness
爱|ài|爱意|love|love
念|niàn|思念|fond remembrance|love
熙|xī|和乐、光明|harmony and brightness|light joy
礼|lǐ|礼仪|courtesy|grace noble
信|xìn|诚信|trustworthiness|noble faith honesty
诚|chéng|真诚|sincerity|noble honesty
诺|nuò|承诺|a promise|noble
贞|zhēn|坚定正直|integrity|noble
谦|qiān|谦逊|humility|noble kindness
德|dé|品德|virtue|noble
韵|yùn|韵律|rhythm|music grace
音|yīn|声音、音律|musical sound|music
弦|xián|琴弦|musical string|music
歌|gē|歌声|song|music joy
诗|shī|诗歌|poetry|learning music
颂|sòng|赞颂|praise|music praise
梦|mèng|梦想|dream|hope
飞|fēi|飞翔|flight|hope
羽|yǔ|羽毛|feather|nature
维|wéi|维系|connection|kindness
泰|tài|安泰|well-being|peace
康|kāng|安康|health and well-being|peace health
佑|yòu|庇佑|protection|protection kindness
涵|hán|包容、涵养|inclusiveness and cultivation|kindness grace
凡|fán|平凡、质朴|simplicity|peace
帆|fān|船帆|sail|sea hope
丹|dān|红色、赤诚|vermilion and sincerity|noble
曼|màn|柔美|gracefulness|grace beauty
碧|bì|青绿色|jade green|jade nature
彤|tóng|红色|vermilion|light
锦|jǐn|锦绣|fine brocade|beauty
禧|xǐ|福气|blessing|blessing joy hope
扬|yáng|昂扬|uplifted spirit|hope strength
达|dá|通达|understanding and accomplishment|wisdom
福|fú|福气|good fortune|luck blessing
生|shēng|生命、生长|life and growth|life
纯|chún|纯净|purity|purity
洁|jié|洁净|purity|purity
霄|xiāo|云霄|sky|sky
天|tiān|天空|sky|sky
希|xī|希望|hope|hope
展|zhǎn|舒展、展现|unfolding and expression|hope
湛|zhàn|清澈、深厚|clarity and depth|clarity
磊|lěi|磊落、众石|integrity and stones|stone noble
璞|pú|未经雕琢的玉|uncarved jade|jade stone precious
圆|yuán|圆满|wholeness|wholeness
全|quán|完整、周全|completeness|wholeness
宵|xiāo|夜晚|night|night
慕|mù|敬慕、向往|admiration|love hope
言|yán|言语、表达|speech and expression|learning
光|guāng|光亮|light|light
贤|xián|德才兼备|worthy and capable|worth noble
岱|dài|泰山|Mount Tai|mountain nature
迈|mài|迈进|striding forward|hope
克|kè|克己、自持|self-mastery|strength
荣|róng|生机繁盛|flourishing|life nature
俊|jùn|俊秀、才智出众|talent and distinction|wisdom beauty
峻|jùn|山势高峻|a lofty peak|mountain strength
旭|xù|初升的太阳|the rising sun|light hope
瀚|hàn|广阔|vastness|sea
铭|míng|铭记|lasting remembrance|learning
泽|zé|恩泽、润泽|grace and kindness|kindness blessing
宇|yǔ|广阔的天地|the expanse of the sky|sky
翔|xiáng|高飞|soaring|hope
楠|nán|常绿乔木|an evergreen tree|tree nature
润|rùn|润泽、滋养|nourishing moisture|dew water kindness
霖|lín|甘霖|a welcome rain|water blessing
衡|héng|平衡、公正|balance and fairness|noble
宏|hóng|宏大、宽广|breadth of vision|noble
楷|kǎi|楷模|a worthy example|worth
麟|lín|祥瑞之兽|an auspicious mythical creature|blessing
伦|lún|人伦、条理|order and kinship|noble
轩|xuān|气度轩昂|dignified bearing|grace noble
孟|mèng|四季之始|the beginning of a season|hope
辰|chén|日月星辰|celestial lights|star light`;

  const plain = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  function readSurnames(rows) {
    return rows.split('\n').map((line) => {
      const [hanzi, pinyin] = line.split(' ');
      return { hanzi, pinyin, en: 'Family name', zh: '姓氏', tags: [] };
    });
  }
  const surnames = readSurnames(surnameRows);
  const extraSurnames = readSurnames(`王 wáng
张 zhāng
刘 liú
赵 zhào
黄 huáng
吴 wú
郑 zhèng
孙 sūn
朱 zhū
郭 guō
邓 dèng
曹 cáo
曾 zēng
袁 yuán
冯 féng
于 yú
董 dǒng
萧 xiāo
谢 xiè
金 jīn
朴 piáo
洪 hóng
姜 jiāng
蔡 cài
崔 cuī
阮 ruǎn
史 shǐ
贾 jiǎ
肖 xiāo
廖 liào
彭 péng
吕 lǚ
姚 yáo
魏 wèi
薛 xuē
蒋 jiǎng
汪 wāng
邱 qiū
熊 xióng
秦 qín
侯 hóu
龙 lóng
毛 máo
谭 tán
郝 hǎo
龚 gōng
邹 zōu
孔 kǒng
武 wǔ
钱 qián
严 yán
常 cháng
赖 lài
文 wén`);
  const familySurnames = [...surnames, ...extraSurnames];
  const familyByHanzi = new Map(familySurnames.map((c) => [c.hanzi, c]));
  const traditional =
    '蘇苏 陸陆 盧卢 羅罗 葉叶 顧顾 陳陈 許许 馬马 楊杨 溫温 鍾钟 鐘钟 齊齐 喬乔 韓韩 賀贺 寧宁 藍蓝 紀纪 歐欧 龐庞 萬万 貝贝 畢毕 張张 劉刘 趙赵 黃黄 吳吴 鄭郑 孫孙 鄧邓 馮冯 蕭萧 謝谢 賈贾 呂吕 蔣蒋 龍龙 譚谭 龔龚 鄒邹 錢钱 嚴严 賴赖'.split(
      ' ',
    );
  for (const [variant, simplified] of traditional) {
    familyByHanzi.set(variant, {
      ...familyByHanzi.get(simplified),
      hanzi: variant,
    });
  }
  for (const [spellings, readings] of [
    ['欧阳 歐陽', ['ōu', 'yáng']],
    ['司马 司馬', ['sī', 'mǎ']],
    ['上官', ['shàng', 'guān']],
    ['诸葛 諸葛', ['zhū', 'gě']],
    ['司徒', ['sī', 'tú']],
    ['田中', ['tián', 'zhōng']],
  ]) {
    for (const hanzi of spellings.split(' ')) {
      const members = [...hanzi].map((h, i) => ({
        hanzi: h,
        pinyin: readings[i],
      }));
      familyByHanzi.set(hanzi, {
        hanzi,
        pinyin: readings.join(''),
        members,
        en: 'Family name',
        zh: '姓氏',
        tags: [],
      });
    }
  }
  // These are suggested spellings, never evidence of the speaker's origin.
  // Exact Han characters and a custom pronunciation take priority.
  const surnameBySpelling = new Map();
  for (const c of familyByHanzi.values()) {
    for (const reading of [c.pinyin, plain(c.pinyin)]) {
      if (!surnameBySpelling.has(reading)) surnameBySpelling.set(reading, c);
    }
  }
  for (const group of [
    '王 wang wong',
    '李 li lee 이',
    '张 chang cheung',
    '刘 liu lau',
    '陈 chan tran',
    '吴 wu woo ng',
    '林 lam lim',
    '吕 lü lv',
    '杨 yeung',
    '何 ho',
    '蔡 tsai',
    '周 chow chou',
    '郑 jeong 정',
    '徐 xu',
    '金 kim gim 김',
    '朴 park pak 박',
    '崔 choi 최',
    '姜 강',
    '阮 nguyen',
    '黎 le',
    '田中 tanaka',
    '史 smith',
    '贾 garcia',
  ]) {
    const [hanzi, ...spellings] = group.split(' ');
    for (const spelling of spellings)
      surnameBySpelling.set(spelling, familyByHanzi.get(hanzi));
  }

  const given = givenRows.split('\n').map((line) => {
    const [hanzi, pinyin, zh, en, tags] = line.split('|');
    return { hanzi, pinyin, zh, en, tags: tags.split(' ') };
  });

  const meanings = {
    wisdom:
      'wisdom wise intelligence intelligent clever insight knowledge understanding sage 智慧 睿智 聪慧 聪明 明智 明理 学识',
    learning:
      'learning literary scholarly scholar poetry literature talent 才华 文采 文学 学问 才学',
    strength:
      'strength strong bravery brave courage courageous bold mighty power powerful firm steadfast protector warrior 坚强 强大 力量 勇气 勇敢 刚毅 保护 勇士',
    grace:
      'grace graceful gracious elegance elegant refined poise graceful 优雅 高雅 温婉',
    peace:
      'peace peaceful calm serene serenity tranquility tranquil harmony quiet 平安 安宁 平静 宁静 和平 和谐',
    light:
      'light bright brightness radiant shining radiant luminous illumination dawn 阳光 光明 光亮 闪耀 明亮 黎明',
    joy: 'joy happy happiness cheerful delight laughter 喜悦 快乐 幸福 欢笑',
    nature: 'nature natural earth 自然 大地',
    kindness:
      'kind kindness gentle gentleness mercy merciful benevolent compassion generous 仁慈 善良 仁爱 温柔 宽厚',
    beauty: 'beauty beautiful lovely pretty fair 美丽 美好 美貌 秀美',
    hope: 'hope hopeful aspiration renewal rebirth 希望 期望 新生 心愿',
    love: 'love beloved dear lovable 爱情 挚爱 爱意 心爱',
    music: 'music melody musical rhythm song 音乐 旋律 歌声',
    victory: 'victory victorious triumph successful champion 胜利 凯旋 获胜',
    noble:
      'noble nobility honorable honourable virtuous sincere faithful 高贵 尊贵 高尚 诚信 真诚',
    flower:
      'flower flowers floral blossom blossoms rose lily jasmine lotus orchid 花朵 花卉 玫瑰 百合 茉莉 荷花 兰花',
    sea: 'sea ocean wave waves 海洋 大海 海浪',
    stone: 'stone rock 岩石 石头',
    wholeness: 'whole wholeness complete 完整 圆满',
    moon: 'moon lunar moonlight 月亮 月光 月',
    star: 'star stars stellar 星辰 星星',
    sun: 'sun sunlight sunshine solar 太阳 日光',
    spring: 'spring springtime 春天 春季',
    forest: 'forest woods woodland tree 森林 树林 树木',
    river: 'river stream brook water 河流 溪流 流水',
    mountain: 'mountain mountains peak 山峰 高山 山岳',
    pearl: 'pearl pearls 珍珠',
    jade: 'jade emerald 玉石 翡翠 美玉',
    purity: 'pure purity clean 纯洁 纯净',
    luck: 'luck lucky fortune fortunate 好运 幸运 吉祥',
    life: 'life birth living alive 生命 生活',
    sky: 'sky skies heaven 天空 云霄',
    faith: 'faith trust belief 信念 信任',
    dew: 'dew 露水 露珠',
    precious: 'precious treasured 珍贵 宝贵',
    dawn: 'dawn daybreak sunrise 黎明 晨光',
    blessing: 'blessing blessed 福气 祝福 恩典 恩惠',
    health: 'health healthy vigorous 安康 健康',
    clarity: 'clarity 清澈 清晰',
    praise: 'praise praised praiseworthy 赞美 赞扬 称赞',
    night: 'night evening 夜晚 夜色',
    protection: 'protection protect defender 守护 庇佑',
    honesty: 'honesty honest truthful 诚实 守信',
    worth: 'worthy honour honor 贤德 值得敬重',
  };

  function semanticTags(text) {
    const words = plain(text).match(/[a-z]+/g) || [];
    return Object.keys(meanings).filter((tag) =>
      meanings[tag]
        .split(' ')
        .some((term) =>
          /^[a-z]/.test(term) ? words.includes(term) : text.includes(term),
        ),
    );
  }

  function romanize(s) {
    return plain(s)
      .replace(/æ/g, 'ae')
      .replace(/œ/g, 'oe')
      .replace(/ß/g, 'ss')
      .replace(/ø/g, 'o')
      .replace(/ł/g, 'l')
      .replace(/[ðđ]/g, 'd')
      .replace(/þ/g, 'th')
      .replace(/ı/g, 'i')
      .replace(/[’']/g, '')
      .replace(/[.·‐‑–—]/g, '-')
      .trim();
  }

  function splitSound(s) {
    const roman = romanize(s);
    if (!/^[a-z\s-]+$/.test(roman)) return [];
    // Explicit separator boundaries take precedence over the fallback syllabification.
    const parts = roman.split(/[\s-]+/).filter(Boolean);
    if (parts.length > 1) return parts;
    const word = roman.replace(/([aeiou])y(?=[aeiou])/g, '$1j');
    const groups =
      word.match(
        /[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?|[^aeiouy]+$/g,
      ) || [];
    if (groups.length > 1 && !/[aeiouy]/.test(groups[groups.length - 1])) {
      const tail = groups.pop();
      groups[groups.length - 1] += tail;
    }
    if (groups.length === 0) return parts;
    let index = 0;
    return groups.map((group) => {
      const original = roman.slice(index, index + group.length);
      index += group.length;
      return original;
    });
  }

  const onsetNeighbors = [
    ['b', 'p', 'v', 'f'],
    ['m', 'n'],
    ['l', 'n', 'r'],
    ['d', 't'],
    ['g', 'k', 'h'],
    ['k', 'q'],
    ['s', 'z', 'sh', 'c'],
    ['j', 'zh', 'ch', 'q'],
    ['x', 'sh', 's'],
    ['zh', 'z'],
    ['w', 'v', 'f'],
    ['th', 's'],
    ['th', 't', 'd'],
  ];

  const vowelRows = {
    a: [0, 0],
    e: [0.44, 0.5],
    i: [0, 1],
    o: [0.85, 0.46],
    u: [1, 1],
    ə: [0.48, 0.5],
  };

  function phones(s, mandarin) {
    let value = romanize(s);
    if (!mandarin) {
      value = value
        .replace(/^sch/, 'sh')
        .replace(/^ph/, 'f')
        .replace(/^kh/, 'h')
        .replace(/^ck|^qu|^c(?=[aou])/, 'k')
        .replace(/^([bcdfghjklmnpqrstvwxz]+)y$/, '$1ai')
        .replace(/ah|arh/g, 'a')
        .replace(/ee|ea|ie/g, 'i')
        .replace(/oo|ouh/g, 'u')
        .replace(/oh/g, 'o')
        .replace(/eh/g, 'e')
        .replace(/uh/g, 'ə')
        .replace(/igh|eye/g, 'ai')
        .replace(/ay|ey/g, 'ei')
        .replace(/ow/g, 'au')
        .replace(/igh/g, 'ai');
    }
    const head = value.match(/^(?:zh|ch|sh|th|[^aeiouə])/);
    let onset = head ? head[0] : '';
    let rime = value.slice(onset.length);
    if (!mandarin && onset === 'c') onset = 's';
    if (onset === 'y' && (rime.startsWith('i') || !rime)) {
      onset = '';
      rime = rime || 'i';
    }
    // Treat wu, woo and Mandarin wú alike when comparing their vowel sound.
    if (onset === 'w' && rime === 'u') onset = '';

    if (!mandarin) rime = rime.replace(/y$/, 'i').replace(/h$/, '');
    return {
      onset,
      vowels: [...rime].filter((v) => vowelRows[v]),
      coda: (rime.match(/[^aeiouə]+$/) || [''])[0],
    };
  }

  function similarity(a, b) {
    const onset =
      a.onset === b.onset
        ? 1
        : onsetNeighbors.some(
              (group) => group.includes(a.onset) && group.includes(b.onset),
            )
          ? 0.66
          : (!a.onset && b.onset === 'y') || (!b.onset && a.onset === 'y')
            ? 0.85
            : !a.onset || !b.onset
              ? 0.3
              : 0.04;
    const left = a.vowels,
      right = b.vowels;
    const vowelDist = (x, y) => {
      if (!x || !y) return 0.9;
      const [ax, ay] = vowelRows[x],
        [bx, by] = vowelRows[y];
      return Math.min(1, Math.hypot(ax - bx, ay - by));
    };
    const vowelScore =
      1 -
      (vowelDist(left[0], right[0]) + vowelDist(left.at(-1), right.at(-1))) / 2;
    const coda =
      a.coda === b.coda
        ? 1
        : a.coda.startsWith('n') && b.coda.startsWith('n')
          ? 0.75
          : 0.22;
    return 0.51 * onset + 0.4 * vowelScore + 0.09 * coda;
  }

  for (const character of [...familySurnames, ...given])
    character.sound = phones(character.pinyin, true);

  function near(segment, pool, minimum = 5, tags = []) {
    const target = phones(segment, false);
    const ranked = pool
      .map((c) => ({ c, score: similarity(target, c.sound) }))
      .sort((a, b) => b.score - a.score);
    // Only near-sounding characters reach the semantic pass.
    const credible = ranked.filter(
      (row) => row.score >= ranked[0].score - 0.195,
    );
    const count = Math.max(minimum, Math.min(20, credible.length));
    // A related word can be a little farther away if it keeps the initial
    // sound, e.g. Sophia's "so" and 思 (sī, thought).
    return ranked.filter(
      ({ c, score }, i) =>
        i < count ||
        (score >= 0.59 &&
          target.onset &&
          c.sound.onset === target.onset &&
          c.tags.some((tag) => tags.includes(tag))),
    );
  }

  // Exact characters and tone-independent syllable sequences screened in Mandarin.
  const blockedWords = new Set(
    '小人 美人 丽人 佳人 情人 爱人 伟人 亲人 无名 无情 国庆 伟大 万岁 一心 一意 单身 凡人 诗人 佳丽 雅思 托福 佳能 华为 联想 可乐 可口 比亚迪 抖音 春秋 月经 精英 母亲 空军 如厕 明星 明朝 清朝 国王 国君 女王 力量 人民 云南 星星 月月 小明 大力 生命 洋人 文明 秋天 春天 一生 茉莉花 生音 生意'.split(
      ' ',
    ),
  );
  const blockedSounds = new Set(
    `yang wei|wei suo|du zi|du hai|du yao|du cai|du fan|du shen|du ju|gao wan|gao li dai|shi zhen xiang|shi ke lang|shi tai|shi bai|shi ren|shi shen|shi ming|shi ye|shi yi|shi xin|shi xue|shi zhi|shi wang|shi luo|shi de|shi li|sha ren|sha ji|sha si|sha zhu|sha yu|sha qi|sha shen|si ren|si wang|si xing|si xin|si ji|si lu|si shen|si hai|si hui|fu shi|fu bai|fu du|fu xin|hu shuo|hu li|hu jing|hu yan|mo wang|bi yun|bi shi|bi xu|bi ming|bi jing|bei ju|bei ai|bei tong|bei fen|bei pan|fan jian|fan du|fan ren|fan xing|fan na|fan wei|feng zi|feng liu|fan si|he bi|ke si|ke xing|ke lian|ke bei|ke yi|mei yong|mei li qi|mei ming|mei xin|mei ren|mei yi si|mei lu|hu jin tao|jiang jie shi|si da lin|dan shen|dan xin|dan xiao|duan ming|duan zi|dai zi|dai sha|dai bi|lei si|lei ren|tang shi|zhao si|jian ren|jian yin|jian shi|jian ming|yin jian|yin jing|yin si|yin yu|yin du|yin xian|cai lang|bai lei|bai shi|bai du|bai jia|bai yin|bi yun tao|wang ba|wang ming|fang du|fang si|fang sheng|fang qi|ye ji|ye ren|ye zhong|ye xin|ye sheng|yi tong|pan xing|pan si|liu xue|liu lei|liu du|qiu jin|qiu fan|qiu si|qiu ren|ji jian|ji bai|ji fei|ji du|ji fen|ji li|ji yan|ji xing|ji ming|lei can|hai ren|hai si|yin hui|bei bi|bei jian|bei qi|ai zi|ai si|ai ren|ming bi|ming yun|ming zhong|ma ren|ma fan|ma mu|ma yao|ma shu|ma tong|ma lu|ma hu|ma li|ma shi|xia liu|xia ren|xia zuo|xia yi|xia jian|xia si|xia luo|xia du|qiao zhu|hao du|hao ming|hao si|ba dan|ba ya|xiong an|xiong sha|xiong qi|xiong ba|luo ming|luo lei|qian da|qian ma|ke jin|mei you|mei qian|mei xue|ning si|shi du|an sha|an lian|an hao|an jian|en yuan|sheng yi`.split(
      '|',
    ),
  );

  function suitable(chars) {
    if (chars[0].hanzi === '吴' || chars[0].hanzi === '吳') {
      const initial = plain(chars[1].pinyin);
      if (['yong', 'neng', 'chi', 'zhi', 'de', 'qing'].includes(initial))
        return false;
      if (['生', '理', '力'].includes(chars[1].hanzi)) return false;
      if (chars.length === 2 && ['li', 'xin', 'ming', 'lu', 'lun'].includes(initial))
        return false;
    }
    if (new Set(chars.map((c) => plain(c.pinyin))).size < chars.length)
      return false;
    for (let i = 0; i < chars.length - 1; i++) {
      for (let j = i + 2; j <= chars.length; j++) {
        const part = chars.slice(i, j);
        if (
          blockedWords.has(part.map((c) => c.hanzi).join('')) ||
          blockedSounds.has(part.map((c) => plain(c.pinyin)).join(' '))
        )
          return false;
      }
    }
    return true;
  }

  // A modest tie-breaker for familiar given-name pairings.
  const pairs = new Set(
    `俊杰 俊熙 明轩 俊朗 俊豪 泽宇 泽霖 天宇 宇航 宇轩 俊凯 安伦 凯伦 旭阳 思远 思涵 思宁 思哲 思雅 思颖 思睿 安宁 安澜 安琪 安雅 安和 安悦 昕诺 明诺 诺曦 露月 月娜 露娜 慧雅 思斐 斐思 思菲 毅飞 睿思 月兰 诺阳 云霄 清和 清雅 清溪 清远 清妍 清宁 清扬 晴川 晴岚 晴雪 晨曦 晨阳 晨辉 晨星 晨雨 晨露 星月 星晴 明慧 明睿 明哲 明月 明远 明朗 明德 明珠 书涵 书雅 书宁 书颖 诗涵 诗雅 诗韵 诗雨 诗晴 诗琪 诗怡 诗音 欣怡 欣悦 欣妍 欣雅 欣宁 静怡 静雅 静思 恬静 婉宁 婉清 婉仪 婉晴 佳宁 佳音 佳怡 佳慧 佳颖 佳欣 佳琪 佳丽 佳仪 佳琳 佳悦 嘉宁 嘉欣 嘉怡 嘉慧 嘉文 嘉仪 嘉悦 嘉瑞 慧敏 慧颖 慧琳 慧宁 雅文 雅宁 雅静 雅琪 雅琳 雅涵 雅诗 雅韵 雅仪 菲雅 斐雅 文雅 文静 文慧 文博 文思 文哲 文清 文德 志远 志恒 志诚 志明 志坚 志勇 志立 立恒 立诚 立志 立峰 立新 凯文 凯歌 凯瑞 远航 云帆 云舒 云溪 云岚 云海 云松 云飞 云清 海宁 海清 海洋 海涛 海川 海峰 雨晴 雨涵 雨萱 雨桐 雨欣 雨晨 雨诗 雪晴 雪梅 雪宁 雪松 玉兰 玉梅 玉洁 玉珍 玉琳 芷兰 芷晴 芷涵 芷宁 芷萱 芷琳 芳菲 芳兰 芬芳 琳娜 丽娜 丽雅 莉雅 莉娜 美娜 美琳 美琪 美慧 美玉 美仪 曼宁 曼丽 曼云 梦琪 梦瑶 梦涵 梦雅 梦云 维安 维宁 维新 维扬 瑞安 瑞宁 瑞雪 瑞阳 瑞峰 瑞琪 敏慧 敏仪 博文 博远 哲明 睿哲 睿智 睿博 健宁 健雄 健豪 健明 毅恒 卓立 仁杰 仁德 仁和 德明 德安 德仁 宁远 舒雅 舒晴 舒宁 韵诗 韵涵 悦宁 悦欣 昕怡 昕悦 昕妍 希宁 希文 希雅 诺雅 安诺 祺安 松涛 松岩 岚清 雅慈 念雅 月岚 兰月 昕达 志达 晴芳 明芳 维明 昕维 碧晖 思达 慧达 德达 康达 志帆 诺晴 映诺 诺昕 雅慧 雅思 慧斐 曦诺 月宁 林安 静林 瑞珍 岱维 岱威 雨琪 雨珂 月圆 慕嘉 思言 明丽`.split(
      ' ',
    ),
  );

  // Editorial cues from conventional given names. Unmarked characters suit any style.
  // Score the spelling rather than assigning a gender to a meaning or a quality.
  const feminineCues = new Set(
    '静丹露梦彤荷雪月洁贞瑾悦恬怡晴慧颖娴婉娜妍丽芳芬菲芙蓉兰莲莉蕊芷茵萱琳瑶珊韵曼雅仪',
  );
  const masculineCues = new Set(
    '俊峻瀚铭泽翔宏伦轩衡朗皓晖辉哲博松岳峰岩涛航志毅勇健刚豪雄威凯杰磊',
  );
  // Strong style markers limit which given-name characters this recommender offers.
  // Less strongly associated characters remain available and influence ranking only.
  const feminineForms = new Set(
    '娜娴婉妍姿美丽芳芬芙蓉兰莲莉菊蕊梅芷茵萱珠瑶珊曼菲琳碧怡颖晴慧荷露彤梦',
  );
  const masculineForms = new Set('雄刚磊豪勇威毅峻');
  function styleAffinity(character, gender) {
    const leaning =
      Number(masculineCues.has(character)) -
      Number(feminineCues.has(character));
    if (gender === 'neutral') return -Math.abs(leaning);
    return gender === 'male' ? leaning : -leaning;
  }

  function generate({
    name = '',
    pronunciation = '',
    familyName = '',
    familyPronunciation = '',
    gender = '',
    meaning = '',
    trait = '',
  } = {}) {
    const key = name.normalize('NFKC').trim().toLowerCase();
    const entry = Object.hasOwn(globalThis.NameProfiles || {}, key)
      ? globalThis.NameProfiles[key]
      : null;
    const userMeaning = meaning.trim();
    const source = userMeaning ? 'user' : entry?.meaning ? 'known' : 'unknown';
    const english = Object.hasOwn(globalThis.EnglishReadings || {}, key)
      ? globalThis.EnglishReadings[key]
      : '';
    const soundSource = pronunciation.trim()
      ? 'user'
      : entry?.pronunciation
        ? 'known'
        : english
          ? 'english'
          : 'estimated';
    const sound =
      pronunciation.trim() || entry?.pronunciation || english || name.trim();
    const parts = splitSound(sound);
    const output = {
      pronunciation: parts.join('-'),
      meaning: userMeaning || entry?.meaning || '',
      meaningZh: userMeaning || entry?.meaningZh || '',
      source,
      soundSource,
      results: [],
    };
    if (!key || !/\p{L}/u.test(key)) return { ...output, error: 'name' };
    const suppliedFamily = familyName.normalize('NFKC').trim();
    if (!/\p{L}/u.test(suppliedFamily))
      return { ...output, error: 'familyName' };
    if (!['male', 'female', 'neutral'].includes(gender))
      return { ...output, error: 'gender' };
    if (!parts.length || !parts.every((p) => /[aeiouy]/.test(p)))
      return { ...output, error: 'pronunciation' };

    const tags = userMeaning ? semanticTags(userMeaning) : entry?.tags || [];
    const last = parts.length - 1;
    const fixed = familyByHanzi.get(suppliedFamily);
    let family;
    if (fixed) {
      family = { c: fixed, score: 1 };
      output.familyReading = fixed.pinyin;
      output.familyReadingSource = 'hanzi';
      output.familyAnchor = fixed.pinyin;
    } else {
      const suppliedReading = familyPronunciation.trim();
      const spelling = (suppliedReading || suppliedFamily)
        .toLowerCase()
        .replace(/[\s-]+/g, '');
      const known =
        surnameBySpelling.get(spelling) ||
        surnameBySpelling.get(romanize(spelling));
      const words = suppliedReading
        ? [suppliedReading]
        : romanize(suppliedFamily).split(/[\s-]+/);
      const wordSounds = words.map(splitSound);
      if (
        !known &&
        wordSounds.some(
          (parts) => !parts.length || parts.some((p) => !/[aeiouy]/.test(p)),
        )
      )
        return { ...output, error: 'familyPronunciation' };
      const familyParts = wordSounds.flat();
      output.familyReading = familyParts.join('-') || spelling;
      output.familyReadingSource = suppliedReading ? 'user' : 'estimated';
      output.familyAnchor = known ? output.familyReading : familyParts[0];
      family = known
        ? { c: known, score: 1 }
        : near(output.familyAnchor, familySurnames)[0];
    }
    const ranked = [];
    function add(rest, indices, additionIndex = -1) {
      if (
        (gender === 'male' && rest.every(({ c }) => feminineCues.has(c.hanzi))) ||
        (gender === 'female' && rest.every(({ c }) => masculineCues.has(c.hanzi))) ||
        (gender === 'neutral' && rest.length === 2 &&
          (rest.every(({ c }) => feminineCues.has(c.hanzi)) ||
           rest.every(({ c }) => masculineCues.has(c.hanzi))))
      )
        return;
      const chars = [family.c, ...rest.map((item) => item.c)];
      const screenChars = family.c.members
        ? [...family.c.members, ...chars.slice(1)]
        : chars;
      if (!suitable(screenChars)) return;
      const actual = rest.flatMap((item) => item.c.tags);
      const matchedTags = tags.filter((tag) => actual.includes(tag));
      const matchedTrait = !!trait && actual.includes(trait);
      const matchedMeaning = matchedTags.length > 0;
      const tones = chars.map(
        (c) =>
          c.pinyin.normalize('NFD').match(/[\u0304\u0301\u030c\u0300]/)?.[0] ||
          '',
      );
      const cadence = tones.filter(
        (tone, index) => index && tone !== tones[index - 1],
      ).length;
      const anchors = rest.filter((_, i) => i !== additionIndex);
      const soundScore =
        (family.score + anchors.reduce((sum, x) => sum + x.score, 0)) /
        (1 + anchors.length);
      const pair = chars
        .slice(1)
        .map((c) => c.hanzi)
        .join('');
      const style =
        rest.reduce(
          (sum, item) => sum + styleAffinity(item.c.hanzi, gender),
          0,
        ) / rest.length;
      const score =
        soundScore +
        (matchedMeaning ? 0.24 : 0) +
        Math.min(2, matchedTags.length) * 0.012 +
        (matchedTrait ? 0.075 : 0) +
        cadence * 0.008 +
        style * 0.046 +
        (pairs.has(pair) ? 0.062 : 0) -
        (indices[0] ? 0.044 : 0) -
        (additionIndex !== -1 ? 0.086 + (parts.length > 2 ? 0.034 : 0) : 0);
      ranked.push({
        chars,
        score,
        matchedMeaning,
        matchedTrait,
        indices,
        additionIndex,
      });
    }

    const positions = last ? [0, last] : [0];
    const givenPool = given.filter(
      ({ hanzi }) =>
        (gender === 'female' || !feminineForms.has(hanzi)) &&
        (gender === 'male' || !masculineForms.has(hanzi)),
    );
    const meaningPool = tags.length
      ? givenPool.filter((c) => c.tags.some((t) => tags.includes(t)))
      : [];
    const shortlist = [];
    const used = new Set();
    const readings = new Set();
    function select(row, distinct = false) {
      const key = row.chars
        .slice(1)
        .map((c) => c.hanzi)
        .sort()
        .join('');
      if (used.has(key)) return;
      const reading = row.chars
        .slice(1)
        .map((c) => plain(c.pinyin))
        .join(' ');
      if (distinct && readings.has(reading)) return;
      used.add(key);
      readings.add(reading);
      shortlist.push(row);
    }

    // Screen the closest sounds first. A short or blocked syllable may need a
    // wider pool to fill the card; those suggestions follow the closer matches.
    for (const minimum of [5, 24, givenPool.length]) {
      ranked.length = 0;
      const firstChoices = near(parts[0], givenPool, minimum, tags);
      const lastChoices = last
        ? near(parts[last], givenPool, minimum, tags)
        : [];
      const middleChoices = last > 1 ? near(parts[1], givenPool, 5, tags) : [];
      for (const first of firstChoices) {
        if (last) {
          for (const second of lastChoices) add([first, second], positions);
          for (const second of middleChoices) add([first, second], [0, 1]);
        } else add([first], positions);
      }
      for (const middle of middleChoices)
        for (const end of lastChoices) add([middle, end], [1, last]);
      const direct = (row) =>
        Number(row.matchedMeaning && row.additionIndex === -1);
      // If no sound match carries the meaning, offer one sound and one
      // explicitly marked meaning character alongside a phonetic choice.
      if (meaningPool.length && !ranked.some(direct)) {
        for (const c of meaningPool) {
          for (const end of (last ? lastChoices : firstChoices).slice(0, 5))
            add([{ c }, end], [last], 0);
          for (const first of firstChoices.slice(0, 5))
            add([first, { c }], [0], 1);
        }
      }
      ranked.sort((a, b) => direct(b) - direct(a) || b.score - a.score);
      if (!shortlist.length && ranked.length && meaningPool.length) {
        const best = ranked[0];
        const phonetic = ranked.find((row) => row.additionIndex === -1);
        if (phonetic) select(phonetic);
        if (last && direct(best)) {
          // Make room for a closer sound even if it has no semantic match.
          const closer = ranked.find((row) => !row.matchedMeaning);
          if (closer && closer.score > best.score - 0.24) select(closer, true);
        }
      }
      // Offer different readings up front. Alternate spellings remain available.
      for (const row of ranked) {
        if (shortlist.length >= 3) break;
        select(row, true);
      }
      if (shortlist.length < 3) continue;
      for (const row of ranked) {
        select(row);
        if (shortlist.length === 9) break;
      }
      if (shortlist.length === 9) break;
    }
    for (const row of shortlist) {
      const { chars, additionIndex } = row;
      const hanzi = chars.map((c) => c.hanzi).join('');
      const nameParts = chars.map((c) => c.pinyin);
      const upper = (s) => s[0].toUpperCase() + s.slice(1);
      const givenPinyin = nameParts
        .slice(1)
        .map((p, i) => (i && /^[aoe]/.test(plain(p)) ? "'" : '') + p)
        .join('');
      const anchorReadings = nameParts
        .slice(1)
        .filter((_, i) => i !== additionIndex);
      const soundPairs = row.indices.map((idx, i) => ({
        from: parts[idx],
        to: anchorReadings[i],
      }));
      if (!fixed)
        soundPairs.unshift({ from: output.familyAnchor, to: nameParts[0] });
      output.results.push({
        hanzi,
        pinyin: upper(nameParts[0]) + ' ' + upper(givenPinyin),
        characters: chars.map(({ hanzi, pinyin, en, zh }) => ({
          hanzi,
          pinyin,
          en,
          zh,
        })),
        matchedMeaning: row.matchedMeaning,
        matchedTrait: row.matchedTrait,
        soundPairs,
        meaningCharacters: chars
          .slice(1)
          .filter((c) => c.tags.some((tag) => tags.includes(tag)))
          .map((c) => c.hanzi),
        meaningAddition:
          additionIndex === -1 ? '' : chars[1 + additionIndex].hanzi,
        omittedSounds: parts.filter((_, i) => !row.indices.includes(i)),
      });
    }
    if (!output.results.length) output.error = 'pronunciation';
    return output;
  }

  globalThis.NameEngine = { generate };
  if (typeof module !== 'undefined' && module.exports)
    module.exports = globalThis.NameEngine;
})();
