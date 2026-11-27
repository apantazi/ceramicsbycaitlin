const { test } = require('node:test');
const assert = require('node:assert/strict');
const { normalizeCatalog, storedCatalog, renderIndex, imagePath } = require('./site-data');

const legacy = { categories: ['Mugs'], pieces: [{ id: '1', title: 'Forest mug', category: 'Mugs', purpose: false, published: true,
  images: ['images/front.jpg', 'images/inside.jpg'], alt: 'A forest mug', imageAlts: { 'images/inside.jpg': 'Pink glazed interior' } }] };

test('migration preserves photo order, individual descriptions, and other pot fields', () => {
  const stored = storedCatalog(legacy);
  assert.deepEqual(stored.pieces[0].photos, [
    { src: '/images/front.jpg', alt: 'A forest mug' }, { src: '/images/inside.jpg', alt: 'Pink glazed interior' }
  ]);
  assert.equal(stored.pieces[0].images, undefined);
  assert.deepEqual(normalizeCatalog(stored), normalizeCatalog(legacy));
});

test('a hosted edit replaces a photo and its description together', () => {
  const stored = storedCatalog(legacy);
  stored.pieces[0].photos[1] = { src: '/images/new-interior.webp', alt: 'Blue glazed interior' };
  const result = normalizeCatalog(stored).pieces[0];
  assert.deepEqual(result.images, ['images/front.jpg', 'images/new-interior.webp']);
  assert.equal(result.imageAlts['images/new-interior.webp'], 'Blue glazed interior');
  assert.equal(result.imageAlts['images/inside.jpg'], undefined);
});

test('saving through the local editor preserves hosted photo data', () => {
  const local = normalizeCatalog(storedCatalog(legacy));
  local.pieces[0].imageAlts['images/front.jpg'] = 'Green carved evergreen trees';
  assert.equal(storedCatalog(local).pieces[0].photos[0].alt, 'Green carved evergreen trees');
});

test('invalid or duplicate photo paths and missing descriptions fail before publishing', () => {
  for (const src of ['https://example.com/a.jpg', 'images/../private.jpg', 'images/portrait.heic', '//evil.example/a.jpg']) assert.throws(() => imagePath(src));
  const missing = storedCatalog(legacy); missing.pieces[0].photos[0].alt = '';
  assert.throws(() => normalizeCatalog(missing), /description/);
  const duplicate = structuredClone(legacy); duplicate.pieces[0].images[1] = duplicate.pieces[0].images[0];
  assert.throws(() => normalizeCatalog(duplicate), /unique image/);
});

test('home page settings escape markup and reject non-image URLs or email header injection', () => {
  const template = '<img src="{{MAIN_IMAGE}}" alt="{{MAIN_IMAGE_ALT}}"><a href="mailto:{{CONTACT_EMAIL}}">{{CONTACT_EMAIL}}</a>';
  const settings = { mainImage: '/images/main.jpg', mainImageAlt: 'Carved "trees" & hills', contactEmail: 'pottery@example.com' };
  assert.equal(renderIndex(template, settings), '<img src="images/main.jpg" alt="Carved &quot;trees&quot; &amp; hills"><a href="mailto:pottery@example.com">pottery@example.com</a>');
  assert.throws(() => renderIndex(template, { ...settings, contactEmail: 'pottery@example.com\r\nBcc: other@example.com' }));
  assert.throws(() => renderIndex(template, { ...settings, mainImage: 'javascript:alert(1)' }));
});
