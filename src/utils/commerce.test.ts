import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatINR,
  filterAndSortProducts,
  calculateRecommendedSize,
  calculateWeddingCountdown,
  estimateDeliveryByPincode,
  calculateCartTotals,
  buildWhatsAppLink,
  type Product,
} from './commerce';

const sampleProducts: Product[] = [
  {
    id: 'p1',
    slug: 'sindoori-lehenga',
    name: 'Sindoori Royal Baraat Lehenga',
    subtitle: 'Handcrafted Zardozi Bridal Lehenga',
    collection: 'Rooh Bridal Couture',
    category: 'Bridal Lehenga',
    occasions: ['Phera', 'Anand Karaj'],
    price: 165000,
    availability: 'Made to Order',
    leadTimeWeeks: 6,
    fabric: 'Pure Raw Silk',
    embroidery: 'Zardozi & Dabka',
    colors: [{ name: 'Sindoori Red', hex: '#8F131F' }],
    sizes: ['XS', 'S', 'M', 'L', 'Custom Size'],
    images: ['/img1.webp'],
    alt: 'Red lehenga',
    description: 'Heirloom bridal lehenga.',
    careInstructions: ['Dry clean only'],
    deliveryNote: '6 weeks',
    videoConsultationAvailable: true,
    featured: true,
  },
  {
    id: 'p2',
    slug: 'champagne-gown',
    name: 'Noor Champagne Feather-Cape Gown',
    subtitle: 'Reception Couture Gown',
    collection: 'Noor Nights',
    category: 'Couture Gown',
    occasions: ['Reception', 'Cocktail'],
    price: 78000,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'French Tulle & Silk Organza',
    embroidery: 'Crystal & Sequin Handwork',
    colors: [{ name: 'Champagne Gold', hex: '#D8C29D' }],
    sizes: ['S', 'M', 'L', 'Custom Size'],
    images: ['/img2.webp'],
    alt: 'Champagne gown',
    description: 'Shimmering reception gown.',
    careInstructions: ['Dry clean only'],
    deliveryNote: '3 days',
    videoConsultationAvailable: true,
    featured: false,
  },
];

test('formatINR formats Indian lakh and thousand separators accurately', () => {
  assert.equal(formatINR(165000), '₹1,65,000');
  assert.equal(formatINR(45000), '₹45,000');
  assert.equal(formatINR(250000), '₹2,50,000');
  assert.equal(formatINR(0), '₹0');
});

test('filterAndSortProducts filters by category, availability, price, and sorts', () => {
  const ready = filterAndSortProducts(sampleProducts, { readyToShipOnly: true });
  assert.equal(ready.length, 1);
  assert.equal(ready[0].id, 'p2');

  const sortedAsc = filterAndSortProducts(sampleProducts, { sortBy: 'price-asc' });
  assert.equal(sortedAsc[0].id, 'p2');
  assert.equal(sortedAsc[1].id, 'p1');

  const searchRes = filterAndSortProducts(sampleProducts, { searchQuery: 'zardozi' });
  assert.equal(searchRes.length, 1);
  assert.equal(searchRes[0].id, 'p1');
});

test('calculateRecommendedSize returns standard and bespoke recommendations', () => {
  const standard = calculateRecommendedSize({
    bustInches: 34,
    waistInches: 27.5,
    hipInches: 37,
    heightInches: 64,
  });
  assert.equal(standard.size, 'S');
  assert.equal(standard.requiresCustomTailoring, false);
  assert.equal(standard.lehengaLengthInches, 42);

  const bespoke = calculateRecommendedSize({
    bustInches: 46,
    waistInches: 40,
    hipInches: 49,
    heightInches: 66,
  });
  assert.equal(bespoke.size, 'Bespoke Custom');
  assert.equal(bespoke.requiresCustomTailoring, true);
});

test('calculateWeddingCountdown computes days remaining and timeline phases', () => {
  const ref = new Date(2026, 11, 2); // Dec 2, 2026
  const res = calculateWeddingCountdown('2027-03-02', ref);
  assert.equal(res.daysRemaining, 90);
  assert.equal(res.isPast, false);
  assert.equal(res.milestones.length, 4);

  const past = calculateWeddingCountdown('2026-01-01', ref);
  assert.equal(past.isPast, true);
});

test('estimateDeliveryByPincode recognizes Jalandhar, Punjab, Metro, and invalid codes', () => {
  const jalandhar = estimateDeliveryByPincode('144001', 'Ready to Ship');
  assert.equal(jalandhar.valid, true);
  assert.equal(jalandhar.regionLabel, 'Jalandhar, Punjab');

  const delhi = estimateDeliveryByPincode('110001', 'Made to Order');
  assert.equal(delhi.valid, true);
  assert.ok(delhi.regionLabel.includes('Metro India'));

  const invalid = estimateDeliveryByPincode('1440', 'Ready to Ship');
  assert.equal(invalid.valid, false);
});

test('calculateCartTotals computes subtotal and free shipping threshold', () => {
  const totals = calculateCartTotals(
    [
      {
        id: 'p1-M-Red',
        productId: 'p1',
        slug: 'sindoori-lehenga',
        name: 'Sindoori Lehenga',
        price: 12000,
        image: '/img1.webp',
        size: 'M',
        color: 'Red',
        quantity: 2,
      },
    ],
    25000
  );
  assert.equal(totals.itemCount, 2);
  assert.equal(totals.subtotal, 24000);
  assert.equal(totals.amountToFreeShipping, 1000);
  assert.equal(totals.qualifiesForFreeShipping, false);
});

test('buildWhatsAppLink encodes concierge message properly', () => {
  const link = buildWhatsAppLink('919376123023', 'Hello Heer Atelier');
  assert.equal(link, 'https://wa.me/919376123023?text=Hello%20Heer%20Atelier');
});
