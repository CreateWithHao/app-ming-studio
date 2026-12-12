const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
require('../photos.js');

test('all 99 images are distinct local files with bilingual captions and licenses', () => {
  const photos = globalThis.MingPhotos;
  assert.equal(photos.length, 99);
  for (const key of ['id', 'file', 'source', 'en', 'zh']) {
    assert.equal(
      new Set(photos.map((photo) => photo[key])).size,
      photos.length,
      key,
    );
  }
  const directory = join(__dirname, '..', 'photos');
  const files = readdirSync(directory).filter((name) => name.endsWith('.webp'));
  assert.deepEqual(
    files.sort(),
    photos.map((photo) => photo.file.slice(7)).sort(),
  );
  const hashes = new Set();
  for (const photo of photos) {
    assert.match(photo.file, /^photos\/[a-z0-9_-]+\.webp$/);
    for (const key of ['noteZh', 'noteEn', 'author', 'title', 'license']) {
      assert.ok(photo[key]?.trim(), photo.id + ' ' + key);
    }
    assert.match(photo.source, /^https:\/\//);
    assert.match(photo.licenseUrl, /^https:\/\/creativecommons\.org\//);
    const buffer = readFileSync(join(__dirname, '..', photo.file));
    assert.equal(buffer.toString('ascii', 8, 12), 'WEBP', photo.id);
    hashes.add(createHash('sha256').update(buffer).digest('hex'));
  }
  assert.equal(hashes.size, photos.length);
});
