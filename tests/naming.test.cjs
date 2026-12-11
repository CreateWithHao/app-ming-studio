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
