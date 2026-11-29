import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { slides, sections } from '../src/slides.js';

const root = new URL('../', import.meta.url);
const strip = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ');

test('there are 20 slides in the order of the original deck', () => {
  assert.equal(slides.length, 20);
  assert.deepEqual(
    slides.map((s) => s.id),
    [
      'portada', 'indice', 'intro', 'porter', 'rivalidad', 'entrantes', 'sustitutivos', 'clientes',
      'proveedores', 'pestel', 'politico', 'economico', 'social', 'tecnologico', 'ecologico', 'legal',
      'dafo-intro', 'dafo', 'conclusion', 'gracias',
    ]
  );
});

test('every slide has a known section, a title and unique id', () => {
  const ids = new Set();
  for (const s of slides) {
    assert.ok(sections[s.section], `section of ${s.id}`);
    assert.ok(s.title.length > 2);
    assert.ok(!ids.has(s.id));
    ids.add(s.id);
  }
});

test('the provided photo is on the third-to-last slide, next to a DAFO matrix', () => {
  const s = slides[slides.length - 3];
  assert.equal(s.id, 'dafo');
  assert.match(s.html, /media\/dafo-entrevista\.jpg/);
  for (const q of ['Debilidades', 'Amenazas', 'Fortalezas', 'Oportunidades']) assert.match(s.html, new RegExp(q));
});

test('the reflection is on the conclusion slide', () => {
  const s = slides.find((x) => x.id === 'conclusion');
  assert.match(s.html, /Lo que hemos aprendido/);
  assert.match(s.html, /Julia y Tim/);
});

test('the video is embedded on the final slide', () => {
  const s = slides[slides.length - 1];
  assert.match(s.html, /<video[^>]+media\/video\.mp4/);
  assert.match(s.html, /playsinline/);
});

test('internal jump links point at existing slides', () => {
  for (const s of slides) {
    for (const [, n] of s.html.matchAll(/data-goto="(\d+)"/g)) {
      const i = Number(n);
      assert.ok(i >= 1 && i <= slides.length, `${s.id} jumps to ${i}`);
    }
  }
});

test('referenced media files exist in public/media', () => {
  const all = slides.map((s) => s.html).join('\n');
  const files = new Set([...all.matchAll(/media\/([\w.-]+\.(?:jpg|png|mp4))/g)].map((m) => m[1]));
  assert.ok(files.size >= 4);
  for (const f of files) assert.ok(existsSync(new URL(`public/media/${f}`, root)), f);
});

test('slide text is Spanish (no leftover English headings from the deck)', () => {
  const text = slides.map((s) => strip(s.html)).join(' ');
  assert.doesNotMatch(text, /\bIntroduction\b|\bThank you\b|\bStrengths\b|\bWeaknesses\b/);
  assert.match(text, /Gracias por vuestra atención/);
});

test('index.html is in Spanish and loads the app', () => {
  const html = readFileSync(new URL('index.html', root), 'utf8');
  assert.match(html, /<html lang="es">/);
  assert.match(html, /src="\/src\/main\.js"/);
});
