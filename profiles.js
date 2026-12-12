// Pronunciations are editable syllable guides. A shared spelling alone does not
// establish a person's language, family tradition or intended meaning.
(() => {
  const profiles = Object.create(null);
  function add(spellings, pronunciation, meaning, meaningZh, tags, entry) {
    const profile = {
      pronunciation,
      meaning,
      meaningZh,
      tags,
      sourceUrl: 'https://www.behindthename.com/name/' + entry,
    };
    for (const spelling of spellings.split('|')) {
      profiles[spelling.normalize('NFKC').trim().toLowerCase()] = profile;
    }
  }

  add('Sophia|Σοφία', 'so-fee-ah', 'wisdom', '智慧', ['wisdom'], 'sophia');
  add('Sophie', 'so-fee', 'wisdom', '智慧', ['wisdom'], 'sophie');
  add('Sofia|Sofía', 'so-fee-ah', 'wisdom', '智慧', ['wisdom'], 'sofia');
  add('София', 'sah-fee-yah', 'wisdom', '智慧', ['wisdom'], 'sofia');
  add('Leo', 'lee-oh', 'lion', '狮子', ['lion', 'strength'], 'leo');
  add('Irene', 'eye-reen', 'peace', '和平', ['peace'], 'irene');
  add(
    'Phoebe',
    'fee-bee',
    'radiance and purity',
    '明亮、纯净',
    ['light', 'purity'],
    'phoebe',
  );
  add('Zoe|Zoë|Zoey', 'zoh-ee', 'life', '生命', ['life'], 'zoe');
  add(
    'Felix',
    'fee-liks',
    'good fortune and success',
    '幸运、成功',
    ['luck'],
    'felix',
  );
  add(
    'Clara',
    'klah-rah',
    'clarity and brightness',
    '清澈、明亮',
    ['light', 'clarity'],
    'clara',
  );
  add('Luna', 'loo-nah', 'moon', '月亮', ['moon'], 'luna');
  add('Aurora', 'uh-ror-uh', 'dawn', '黎明', ['dawn', 'light'], 'aurora');
  add('Nadezhda|Надежда', 'nah-dezh-dah', 'hope', '希望', ['hope'], 'nadezhda');
  add('Lyubov|Любовь', 'lyoo-bof', 'love', '爱', ['love'], 'lyubov');
  add(
    'Svetlana|Светлана',
    'svyet-lah-nah',
    'from a root for light or the world',
    '词根有光明、世界之义',
    ['light'],
    'svetlana',
  );

  add('Noor|Nur|Nour|نور|নূর', 'noor', 'light', '光明', ['light'], 'nur');
  add('Farah|فرح', 'fah-rah', 'joy', '喜悦', ['joy'], 'farah');
  add(
    'Karim|Kareem|كريم',
    'kah-reem',
    'generosity and nobility',
    '慷慨、高尚',
    ['kindness', 'noble'],
    'karim',
  );
  add(
    'Salim|Saleem|سليم',
    'sah-leem',
    'safe and well',
    '平安、健全',
    ['peace', 'health'],
    'salim',
  );
  add(
    'سالم',
    'sah-lim',
    'safe and well',
    '平安、健全',
    ['peace', 'health'],
    'salim',
  );
  add('Iman|إيمان', 'ee-mahn', 'faith', '信念', ['faith'], 'iman');
  add('Hilal|هلال', 'hee-lahl', 'crescent moon', '新月', ['moon'], 'hilal');
  add('Najm|نجم', 'najm', 'star', '星辰', ['star'], 'najm');
  add(
    'Farid|Fareed|فريد',
    'fah-reed',
    'rare and precious',
    '独特、珍贵',
    ['precious'],
    'farid',
  );
  add('Omid|امید', 'oh-meed', 'hope', '希望', ['hope'], 'omid');
  add('Bahar|بهار', 'bah-hahr', 'springtime', '春天', ['spring'], 'bahar');
  add('Roshan|روشن', 'roh-shan', 'brightness', '明亮', ['light'], 'roshan');
  add('Tal|טל|טַל', 'tahl', 'dew', '露珠', ['dew'], 'tal');
  add('Shira|שירה|שִׁירָה', 'shee-rah', 'singing', '歌唱', ['music'], 'shira');
  add('Lior|ליאור|לִיאוֹר', 'lee-or', 'my light', '我的光', ['light'], 'lior');

  add(
    'Priya|प्रिया|பிரியா',
    'pree-yah',
    'beloved',
    '心爱的人',
    ['love'],
    'priya',
  );
  add(
    'Deepa|Dipa|दीपा|ਦੀਪਾ',
    'dee-pah',
    'lamplight',
    '灯火',
    ['light'],
    'dipa',
  );
  add(
    'Chandra|चन्द्र|चन्द्रा',
    'chan-drah',
    'moon',
    '月亮',
    ['moon'],
    'chandra',
  );
  add('Ravi|रवि', 'ruh-vee', 'sun', '太阳', ['sun', 'light'], 'ravi');
  add('Ananda|Ānanda', 'ah-nan-dah', 'bliss', '喜悦', ['joy'], 'ananda');
  add('आशा|ಆಶಾ', 'ah-shah', 'wish or hope', '心愿、希望', ['hope'], 'asha-1');
  add('तारा|تارا', 'tah-rah', 'star', '星辰', ['star'], 'tara-2');

  add('Zuri', 'zoo-ree', 'beautiful', '美好', ['beauty'], 'zuri');
  add('Imani', 'ee-mah-nee', 'faith', '信念', ['faith'], 'imani');
  add('Jabari', 'juh-bahr-ee', 'powerful', '强大', ['strength'], 'jabari');
  add('Neema', 'neh-eh-mah', 'divine grace', '恩典', ['blessing'], 'neema');
  add('Baraka', 'bah-rah-kah', 'blessing', '祝福', ['blessing'], 'baraka');
  add('Thando', 'tahn-doh', 'to love', '爱', ['love'], 'thando');
  add('Naledi', 'nah-leh-dee', 'star', '星辰', ['star'], 'naledi');

  add('Moana', 'moh-ah-nah', 'ocean', '海洋', ['sea'], 'moana');
  add('Aroha', 'ah-roh-hah', 'love', '爱', ['love'], 'aroha');
  add(
    'Kailani',
    'kai-lah-nee',
    'sea and sky',
    '海洋与天空',
    ['sea', 'sky'],
    'kailani',
  );
  add(
    'Xochitl|Xóchitl',
    'shoh-cheetl',
    'flower',
    '花朵',
    ['flower'],
    'xochitl',
  );
  add('Inti', 'in-tee', 'sun', '太阳', ['sun', 'light'], 'inti');

  add('Haneul|하늘', 'hah-neul', 'sky', '天空', ['sky'], 'haneul');
  add('Iseul|이슬', 'ee-seul', 'dew', '露珠', ['dew'], 'iseul');
  add('Seulgi|슬기', 'seul-gee', 'wisdom', '智慧', ['wisdom'], 'seulgi');
  add('Minh', 'ming', 'brightness', '明亮', ['light'], 'minh');
  add('Hoa', 'hwah', 'flower', '花朵', ['flower'], 'hoa');

  // These romanizations and kana leave the origin or the specific kanji open.
  add('Amara', 'ah-mah-rah', '', '', [], 'amara');
  add('Akira|あきら|アキラ', 'ah-kee-rah', '', '', [], 'akira');
  add('Yuki|ゆき|ユキ', 'yoo-kee', '', '', [], 'yuki');
  add('Haru|はる|ハル', 'hah-roo', '', '', [], 'haru');
  add('Sakura|さくら|サクラ', 'sah-koo-rah', '', '', [], 'sakura');
  add('Hikari|ひかり|ヒカリ', 'hee-kah-ree', '', '', [], 'hikari');
  add('Sora|そら|ソラ', 'soh-rah', '', '', [], 'sora');
  add('Asha', 'ah-shah', '', '', [], 'asha');
  add('Tara', 'tah-rah', '', '', [], 'tara');

  add(
    'Muhammad|Mohammad|Mohammed|Mohamed|محمد',
    'moo-ham-mad',
    'worthy of praise',
    '值得称赞',
    ['praise'],
    'muhammad',
  );
  add(
    'Ahmed|Ahmad|أحمد|احمد',
    'ah-mad',
    'most worthy of praise',
    '最值得称赞',
    ['praise'],
    'ahmad',
  );
  add(
    'Aisha|Aishah|عائشة',
    'ah-ee-shah',
    'alive',
    '富有生命',
    ['life'],
    'aisha',
  );
  add('Salma|سلمى', 'sal-mah', 'safe', '平安', ['peace'], 'salma');
  add('Layla|ليلى', 'lai-lah', 'night', '夜晚', ['night'], 'layla');
  add('Amin|أمين', 'ah-meen', 'truthful', '诚实', ['honesty'], 'amin');

  add('Alice', 'a-lis', 'of noble character', '品格高尚', ['noble'], 'alice');
  add('David', 'day-vid', 'beloved', '挚爱', ['love'], 'david');
  add(
    'Ethan',
    'ee-thuhn',
    'firm and enduring',
    '坚定、恒久',
    ['strength'],
    'ethan',
  );
  add('Grace', 'grays', 'grace', '恩典、优雅', ['grace', 'blessing'], 'grace');
  add('Peter', 'pee-ter', 'stone', '岩石', ['stone'], 'peter');
  add('Victor', 'vik-ter', 'victor', '胜利者', ['victory'], 'victor');
  add('John', 'jahn', 'God is gracious', '上主施恩', ['blessing'], 'john');
  add('Michael', 'my-kul', 'who is like God?', '谁能与神相比？', [], 'michael');
  add(
    'Anna|Анна|Άννα',
    'an-nah',
    'favour or grace',
    '恩惠',
    ['blessing'],
    'anna',
  );
  add('Emma', 'em-uh', 'whole or great', '完整或伟大', ['wholeness'], 'emma');
  add('Olivia', 'uh-liv-ee-uh', '', '', [], 'olivia');
  add(
    'Alexander',
    'al-ig-zan-der',
    'defender of people',
    '守护众人',
    ['protection'],
    'alexander',
  );
  add(
    'Alejandro',
    'ah-leh-hahn-droh',
    'defender of people',
    '守护众人',
    ['protection'],
    'alejandro',
  );
  add('Diego', 'dyeh-goh', '', '', [], 'diego');
  add(
    'Mateo',
    'mah-teh-oh',
    'a gift from God',
    '上主的赠礼',
    ['blessing'],
    'mateo',
  );
  add('María', 'mah-ree-ah', '', '', [], 'mari10a');
  add('Maria', 'mah-ree-ah', '', '', [], 'maria');
  add('Pierre', 'pyehr', 'stone', '岩石', ['stone'], 'pierre');
  add('Léa', 'leh-ah', '', '', [], 'le10a');

  add(
    'Ivan|Иван|Іван',
    'ee-vahn',
    'God is gracious',
    '上主施恩',
    ['blessing'],
    'ivan',
  );
  add(
    'Aleksandr|Александр',
    'ah-lyek-sandr',
    'defender of people',
    '守护众人',
    ['protection'],
    'aleksandr',
  );
  add(
    'Mikhail|Михаил',
    'mee-khah-eel',
    'who is like God?',
    '谁能与神相比？',
    [],
    'mikhail',
  );
  add('Alina|Алина|Аліна', 'ah-lee-nah', '', '', [], 'alina');

  add(
    'Arjun|अर्जुन|ಅರ್ಜುನ್',
    'ar-joon',
    'white or clear',
    '洁白或清澈',
    ['clarity'],
    'arjun',
  );
  add('Vijay|विजय|விஜய்', 'vi-jay', 'victory', '胜利', ['victory'], 'vijay');
  add(
    'Sanjay|संजय|સંજય',
    'sun-jay',
    'complete victory',
    '全胜',
    ['victory'],
    'sanjay',
  );
  add(
    'Lakshmi|Laxmi|लक्ष्मी|లక్ష్మి',
    'luk-shmee',
    'a sign or mark',
    '标记、象征',
    [],
    'lakshmi',
  );

  add('Somchai', 'som-chai', '', '', [], 'somchai');
  add(
    'สมชัย',
    'som-chai',
    'worthy of victory',
    '配得上胜利',
    ['victory'],
    'somchai',
  );
  add(
    'สมชาย',
    'som-chaai',
    'worthy man',
    '值得敬重的男子',
    ['worth'],
    'somchai',
  );
  add(
    'Somsak|สมศักดิ์',
    'som-sak',
    'worthy of honour or strength',
    '配得上荣誉或力量',
    ['strength'],
    'somsak',
  );
  add(
    'Siriporn|ศิริพร',
    'see-ree-pon',
    'splendour and blessing',
    '光彩与祝福',
    ['blessing'],
    'siriporn',
  );
  add('Arthit|อาทิตย์', 'ah-thit', 'sun', '太阳', ['sun', 'light'], 'arthit');

  globalThis.NameProfiles = profiles;
})();
