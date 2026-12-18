import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GENRES,
  OBJECT_LIBRARY,
  HOOK_STYLES,
  POV_OPTIONS,
  formatObjectForms,
  rollRandomObjects,
  generateStoryStarter
} from '../shared/generator.js';
import { createAppServer } from '../server.js';

test('library metadata is well-populated', () => {
  assert.ok(GENRES.length >= 10);
  assert.ok(OBJECT_LIBRARY.length >= 50);
  assert.ok(HOOK_STYLES.length >= 4);
  assert.ok(POV_OPTIONS.length >= 4);
});

test('formatObjectForms handles articles, vowels, and plurals accurately', () => {
  const vowel = formatObjectForms('unread postcard');
  assert.equal(vowel.indefinite, 'an unread postcard');
  assert.equal(vowel.definite, 'the unread postcard');
  assert.equal(vowel.isPlural, false);

  const consonant = formatObjectForms('a cracked brass compass');
  assert.equal(consonant.bare, 'cracked brass compass');
  assert.equal(consonant.indefinite, 'a cracked brass compass');

  const exception = formatObjectForms('one-way ticket');
  assert.equal(exception.indefinite, 'a one-way ticket');

  const plural = formatObjectForms('two silver coins');
  assert.equal(plural.isPlural, true);
  assert.equal(plural.indefinite, 'two silver coins');
});

test('rollRandomObjects returns two distinct objects and respects locks', () => {
  const [a, b] = rollRandomObjects({ seed: 42 });
  assert.notEqual(a.id, b.id);
  assert.notEqual(a.label, b.label);

  const [kept1, rolled2] = rollRandomObjects({ keepFirst: 'cracked brass compass', seed: 99 });
  assert.equal(kept1.label, 'cracked brass compass');
  assert.notEqual(rolled2.label, 'cracked brass compass');
});

test('generateStoryStarter weaves both objects into every genre without pronoun leaks', () => {
  for (const genre of GENRES) {
    for (const pov of ['first', 'third', 'second']) {
      const result = generateStoryStarter({
        genreId: genre.id,
        object1: 'cracked brass compass',
        object2: 'unread postcard from 1987',
        pov,
        seed: 12345
      });

      assert.equal(result.genre.id, genre.id);
      assert.equal(result.pov, pov);
      assert.ok(result.paragraph.includes('cracked brass compass'), `Missing obj1 in ${genre.id}`);
      assert.ok(result.paragraph.includes('unread postcard from 1987'), `Missing obj2 in ${genre.id}`);
      assert.ok(result.wordCount >= 30, `Paragraph too short in ${genre.id}`);
      assert.equal(result.sparks.length, 3);

      if (pov === 'third') {
        assert.equal(/\bmy\b/i.test(result.paragraph), false, `First-person leak in third-person ${genre.id}: ${result.paragraph}`);
      }
      if (pov === 'second') {
        assert.equal(/\bmy\b/i.test(result.paragraph), false, `First-person leak in second-person ${genre.id}: ${result.paragraph}`);
      }
    }
  }
});

test('generateStoryStarter is deterministic for a given seed', () => {
  const first = generateStoryStarter({
    genreId: 'scifi',
    object1: 'bent tuning fork',
    object2: 'jar of bioluminescent moss',
    hookStyle: 'discovery',
    pov: 'first',
    seed: 777123
  });
  const second = generateStoryStarter({
    genreId: 'scifi',
    object1: 'bent tuning fork',
    object2: 'jar of bioluminescent moss',
    hookStyle: 'discovery',
    pov: 'first',
    seed: 777123
  });

  assert.equal(first.paragraph, second.paragraph);
  assert.deepEqual(first.sparks, second.sparks);
});

test('HTTP server endpoints and static serving work end-to-end', async (t) => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  const homeRes = await fetch(`${baseUrl}/`);
  assert.equal(homeRes.status, 200);
  const homeHtml = await homeRes.text();
  assert.ok(homeHtml.includes('StorySpark'));

  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.ok, true);

  const genresRes = await fetch(`${baseUrl}/api/genres`);
  assert.equal(genresRes.status, 200);
  const genresData = await genresRes.json();
  assert.equal(genresData.genres.length, GENRES.length);

  const rollRes = await fetch(`${baseUrl}/api/roll?keep1=brass-compass`);
  assert.equal(rollRes.status, 200);
  const rollData = await rollRes.json();
  assert.equal(rollData.object1.id, 'brass-compass');
  assert.notEqual(rollData.object2.id, 'brass-compass');

  const genRes = await fetch(`${baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      genreId: 'fantasy',
      object1: 'silver thimble',
      object2: 'two obsidian dice',
      hookStyle: 'in-medias-res',
      pov: 'third',
      seed: 555
    })
  });
  assert.equal(genRes.status, 200);
  const generated = await genRes.json();
  assert.equal(generated.genre.id, 'fantasy');
  assert.ok(generated.paragraph.includes('silver thimble'));
  assert.ok(generated.paragraph.includes('two obsidian dice'));

  const traversalRes = await fetch(`${baseUrl}/../package.json`);
  assert.notEqual(traversalRes.status, 200);
});
