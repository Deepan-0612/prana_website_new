import test from 'node:test';
import assert from 'node:assert/strict';
import { PRIMARY_NAV_ITEMS, normalizePathname, resolveRoute } from './routes';

test('PRIMARY_NAV_ITEMS contains the six navigation destinations in order with Shop between Home and Customize', () => {
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.label),
    ['Home', 'Shop', 'Customize', 'About Us', 'Reviews', 'Contact'],
  );
});

test('/shop and shop.html resolve cleanly to the dedicated Shop page', () => {
  assert.deepEqual(resolveRoute('/shop'), {
    path: '/shop',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/shop.html'), {
    path: '/shop',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/prana-site/shop.html'), {
    path: '/shop',
    scrollTargetId: null,
  });
});

test('resolveRoute handles valid routes, trailing slashes, hashes, and fallbacks', () => {
  assert.equal(normalizePathname('/Customize/'), '/customize');
  assert.deepEqual(resolveRoute('/customize'), {
    path: '/customize',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/', '#collection'), {
    path: '/',
    scrollTargetId: 'collection',
  });
  assert.deepEqual(resolveRoute('/unknown-path'), {
    path: '/',
    scrollTargetId: null,
  });
});

test('resolveRoute handles GitHub Pages project subpaths and hash routes cleanly', () => {
  assert.deepEqual(resolveRoute('/prana-site/', '#/customize'), {
    path: '/customize',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/prana-site/', '#/about'), {
    path: '/about',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/prana-site/', '#collection'), {
    path: '/',
    scrollTargetId: 'collection',
  });
  assert.deepEqual(resolveRoute('/prana-site/reviews'), {
    path: '/reviews',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/prana-site/'), {
    path: '/',
    scrollTargetId: null,
  });
});

test('resolveRoute handles separate static .html pages and getHtmlFilename maps routes cleanly', () => {
  assert.deepEqual(resolveRoute('/customize.html'), {
    path: '/customize',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/prana-site/about.html'), {
    path: '/about',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('C:\\Users\\demo\\prana\\reviews.html'), {
    path: '/reviews',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/contact.html'), {
    path: '/contact',
    scrollTargetId: null,
  });
  assert.deepEqual(resolveRoute('/index.html', '#collection'), {
    path: '/',
    scrollTargetId: 'collection',
  });
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.href),
    ['index.html', 'shop.html', 'customize.html', 'about.html', 'reviews.html', 'contact.html'],
  );
});
