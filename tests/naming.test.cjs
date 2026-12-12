const test = require('node:test');
const assert = require('node:assert/strict');
require('../english-readings.js');
require('../profiles.js');
const { generate } = require('../engine.js');

const example = { name: 'Sophia', familyName: 'Wu', gender: 'neutral' };

test('a given name, a family name and a supported gender option are required', () => {
  for (const [field, value] of [
    ['name', '  '],
    ['familyName', ''],
    ['gender', undefined],
    ['gender', 'unrecognized'],
  ]) {
    const result = generate({ ...example, [field]: value });
    assert.equal(result.error, field);
    assert.equal(result.results.length, 0);
  }
});

test('gender affects given-name ranking and each choice preserves the surname', () => {
  const namesByGender = ['female', 'male', 'neutral'].map((gender) => {
    const { results } = generate({ ...example, name: 'Alex', gender });
    const names = results.map((r) => r.hanzi);
    assert.equal(new Set(names).size, names.length);
    assert.ok(names.length >= 6 && names.length <= 9);
    assert.ok(results.every((r) => r.characters[0].hanzi === '吴'));
    return names;
  });
  assert.equal(new Set(namesByGender.map((names) => names[0])).size, 3);
});

test('a one-syllable given name also gets a full set of distinct choices', () => {
  const { results } = generate({ name: 'Bo', familyName: '歐陽', gender: 'male' });
  assert.ok(results.length >= 6 && results.length <= 9);
  assert.equal(new Set(results.map((r) => r.hanzi)).size, results.length);
  assert.ok(results.every((r) => r.characters[0].hanzi === '歐陽'));
});

test('gender screening covers sound matches, meaning additions and expanded choices', () => {
  for (const name of ['Na', 'Nana', 'Lina']) {
    for (const meaning of ['', 'beauty', 'flower']) {
      const { results } = generate({ name, familyName: 'Fu', gender: 'male', meaning });
      assert.equal(results.length, 9);
      assert.ok(results.every((r) => r.hanzi.startsWith('傅')));
      assert.ok(results.every((r) => !/[娜娴婉妍莉蕊]/u.test(r.hanzi.slice(1))));
    }
  }
  const female = generate({ name: 'Na', familyName: '傅', gender: 'female' });
  assert.ok(female.results.some((r) => r.hanzi === '傅娜'));
  const male = generate({ name: 'Na', familyName: '傅', gender: 'male' });
  assert.equal(male.results[0].hanzi, '傅纳');
});

test('common spellings use familiar surname characters, even for multi-syllable surnames', () => {
  for (const [hanzi, ...spellings] of [
    ['吴', 'Wu', 'Woo', 'Ng'],
    ['王', 'Wang'],
    ['李', 'Li', 'Lee'],
    ['张', 'Zhang', 'Cheung'],
    ['刘', 'Liu', 'Liú'],
    ['陈', 'Chen', 'Chan'],
    ['林', 'Lin', 'Lim'],
    ['金', 'Kim', '김'],
    ['朴', 'Park'],
    ['崔', 'Choi'],
    ['阮', 'Nguyễn'],
    ['田中', 'Tanaka', '田中'],
    ['史', 'Smith'],
    ['贾', 'García', 'Garcia'],
    ['欧阳', 'Ouyang', 'Ou-Yang'],
    ['司马', 'Sima'],
  ]) {
    for (const familyName of spellings) {
      const { results } = generate({ ...example, familyName });
      assert.equal(results.length, 9, familyName);
      assert.ok(
        results.every((r) => r.characters[0].hanzi === hanzi),
        familyName,
      );
    }
  }
});

test('written family names and pronunciation overrides take priority', () => {
  const surname = (familyName, familyPronunciation) =>
    generate({ ...example, familyName, familyPronunciation }).results[0]
      .characters[0].hanzi;
  assert.equal(surname('黎', 'wang'), '黎');
  assert.equal(surname('吳', 'li'), '吳');
  assert.equal(surname('Kim', 'wu'), '吴');
  assert.equal(surname('Lí'), '黎');
  assert.equal(surname('Lǐ'), '李');
});

test('meaning suggestions distinguish a shared sound from an added character', () => {
  for (const name of [
    'Sophia',
    'Sofia',
    'Noor',
    'Luna',
    'Muhammad',
    'Amin',
    'Alexander',
  ]) {
    const result = generate({ ...example, name });
    const first = result.results.slice(0, 3);
    assert.ok(
      first.some((r) => r.matchedMeaning),
      name,
    );
    assert.ok(
      first.some((r) => !r.meaningAddition),
      name,
    );
    for (const r of result.results) {
      assert.equal(
        r.soundPairs.length + Number(!!r.meaningAddition),
        r.characters.length,
      );
      assert.equal(
        r.soundPairs.length - 1 + r.omittedSounds.length,
        result.pronunciation.split('-').length,
      );
      if (r.meaningAddition)
        assert.ok(r.meaningCharacters.includes(r.meaningAddition));
    }
  }
});

test('the first three choices vary in sound, and homophones are screened across the family boundary', () => {
  for (const name of [
    'Emily',
    'Leo',
    'Na',
    'Lina',
    'Sophia',
    'David',
    'Yong',
    'Zhi',
  ]) {
    const { results } = generate({ ...example, name });
    const readings = results
      .slice(0, 3)
      .map((r) => r.pinyin.normalize('NFD').replace(/\p{M}/gu, ''));
    assert.equal(new Set(readings).size, 3, name);
    assert.ok(
      results.every((r) => !/^吴[勇智知志]/.test(r.hanzi)),
      name,
    );
  }
});

test('male suggestions keep a word for moisture when the original meaning is dew', () => {
  for (const name of ['Tal', 'טל', '이슬']) {
    const { results } = generate({ name, familyName: 'Wu', gender: 'male' });
    assert.ok(results.slice(0, 3).some((r) => r.meaningCharacters.includes('润')));
    assert.ok(results.every((r) => !/[娜露梦彤]/u.test(r.hanzi)));
  }
});
