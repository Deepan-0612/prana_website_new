import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_ORDER_EMAIL,
  DEFAULT_WHATSAPP_NUMBER,
  buildEmailOrderHref,
  buildOrderEmailSubject,
  buildWhatsAppEnquiryMessage,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatDisplayWhatsAppPhone,
  getConfiguredOrderEmail,
  getConfiguredWhatsAppNumber,
  sanitizeWhatsAppPhone,
  type OrderItem,
} from './whatsappOrder.ts';

test('getConfiguredWhatsAppNumber defaults to temporary number 917339112959', () => {
  assert.equal(getConfiguredWhatsAppNumber(), DEFAULT_WHATSAPP_NUMBER);
  assert.equal(DEFAULT_WHATSAPP_NUMBER, '917339112959');
  assert.equal(formatDisplayWhatsAppPhone(), '+91 73391 12959');
});

test('sanitizeWhatsAppPhone strips non-digit characters cleanly', () => {
  assert.equal(sanitizeWhatsAppPhone('+91 73391-12959'), '917339112959');
  assert.equal(sanitizeWhatsAppPhone('(555) 123-4567'), '5551234567');
  assert.equal(sanitizeWhatsAppPhone(''), '');
  assert.equal(sanitizeWhatsAppPhone(undefined), '');
});

test('buildWhatsAppOrderMessage includes item name, specs, quantity, and customer details without raw photo URLs', () => {
  const items: OrderItem[] = [
    {
      key: 'bracelets-1::17cm',
      id: 'bracelets-1',
      name: 'Amethyst Stillness Bracelet',
      category: 'Bracelets',
      variantSummary: 'Fit: 17 cm · Medium',
      imageSrc: '/assets/images/amethyst-bracelet.jpg',
      quantity: 2,
    },
    {
      key: 'custom::ocean-jasper',
      id: 'custom-bracelet',
      name: 'Clarity Custom Bracelet',
      category: 'Custom Studio',
      variantSummary: 'Ocean Jasper + Amethyst · 8 mm · 17 cm · Brushed Sterling',
      imageSrc: '/assets/aistudio/prana_background_57270187.jpeg',
      quantity: 1,
    },
  ];

  const message = buildWhatsAppOrderMessage(items, {
    fullName: 'Ananya Sharma',
    phone: '+91 98111 22334',
    deliveryAddress: 'Jaipur, Rajasthan',
    note: 'Gift wrapping requested',
  });

  assert.match(message, /1\. Amethyst Stillness Bracelet \(Bracelets\)/);
  assert.match(message, /Fit: 17 cm · Medium \| Qty: 2/);
  assert.match(message, /2\. Clarity Custom Bracelet \(Custom Studio\)/);
  assert.doesNotMatch(message, /Photo:/);
  assert.doesNotMatch(message, /http/);
  assert.match(message, /Total Pieces: 3/);
  assert.match(message, /- Name: Ananya Sharma/);
  assert.match(message, /- Delivery City \/ Address: Jaipur, Rajasthan/);
});

test('buildWhatsAppUrl routes to 917339112959 by default and respects explicit phone numbers', () => {
  const defaultHref = buildWhatsAppUrl('Hello PRANA');
  assert.equal(defaultHref, 'https://wa.me/917339112959?text=Hello%20PRANA');

  const withPhone = buildWhatsAppUrl('Hello PRANA', '+91 98765 43210');
  assert.equal(withPhone, 'https://wa.me/919876543210?text=Hello%20PRANA');

  const emptyPhoneFallback = buildWhatsAppUrl('Hello PRANA', '');
  assert.equal(
    emptyPhoneFallback,
    'https://wa.me/917339112959?text=Hello%20PRANA',
  );
});

test('buildWhatsAppEnquiryMessage includes topic and message when provided', () => {
  const msg = buildWhatsAppEnquiryMessage(
    'Custom Bracelet Commission',
    'Looking for 8mm Ocean Jasper',
  );
  assert.match(msg, /Topic: Custom Bracelet Commission/);
  assert.match(msg, /Message: Looking for 8mm Ocean Jasper/);
});

test('getConfiguredOrderEmail defaults cleanly and buildEmailOrderHref encodes order details', () => {
  assert.equal(getConfiguredOrderEmail(), DEFAULT_ORDER_EMAIL);
  assert.equal(DEFAULT_ORDER_EMAIL, 'deepanmarimuthu061208@gmail.com');

  const items: OrderItem[] = [
    {
      key: 'bracelets-1::17cm',
      id: 'bracelets-1',
      name: 'Amethyst Stillness Bracelet',
      category: 'Bracelets',
      variantSummary: 'Fit: 17 cm · Medium',
      quantity: 1,
    },
  ];

  assert.equal(
    buildOrderEmailSubject(items),
    'PRANA Order — Amethyst Stillness Bracelet',
  );
  assert.equal(
    buildOrderEmailSubject([
      ...items,
      {
        key: 'rings-1::7',
        id: 'rings-1',
        name: 'Onyx Grounding Ring',
        category: 'Rings',
        variantSummary: 'Ring Size: 7',
        quantity: 2,
      },
    ]),
    'PRANA Order — Amethyst Stillness Bracelet (+1 more)',
  );

  const href = buildEmailOrderHref(items, { fullName: 'Ananya' });
  assert.ok(href.startsWith('mailto:deepanmarimuthu061208@gmail.com?subject='));
  const decoded = decodeURIComponent(href);
  assert.match(decoded, /PRANA Order — Amethyst Stillness Bracelet/);
  assert.match(decoded, /1\. Amethyst Stillness Bracelet \(Bracelets\)/);
  assert.match(decoded, /- Name: Ananya/);
});
