/**
 * Product data catalog
 * Extracted from component to prevent recreation on every render
 */

import imgIvory from 'figma:asset/083a1c769f8bd49dbc4ce7de839b9fdc4c352a24.png';
import imgSageFront from 'figma:asset/010c2c6356a80e7b2547de356c9c12e80e7e29fd.png';
import imgSageBack from 'figma:asset/7bd5b11e05573a5539b71cfde796b072372e58b2.png';
import imgForestGreen from 'figma:asset/241cc21a0e4ad50387a21d454bef882ea5a27884.png';
import imgVibrantGreen from 'figma:asset/b3e62da76d176ef3e3f67fc23d95faea676962e5.png';
import imgCoralGradient from 'figma:asset/cdb142026825c08c622d5e063317b7026009bb4c.png';
import imgPowderFront from 'figma:asset/11317b372b093b11a2dbaf75e6ca1d7bf1defd96.png';
import imgPowderBack from 'figma:asset/f07d5b4f23b3015c87615f8c892a5a772255c6fd.png';
import imgTeal from 'figma:asset/09fc894c48e7262e8c291e71b500033742d94761.png';
import imgPowderCardigan from 'figma:asset/943ff8c362746bd205ef39ce40cf49738af97591.png';
import imgCameoCardigan from 'figma:asset/fb96870a4716e5ca712eccd6590081b8e07fc355.png';
import imgBlackBase from 'figma:asset/cddaeb6df1b48baed1cbeca00ec8eece4056c759.png';
import imgLeatherCardigan from 'figma:asset/ff4ce9be86c46a8021fb6d00a5b02516cf710ef9.png';
import imgFootballCardigan from 'figma:asset/d40fbda0d6d493a5eee62142d809f4c608c83287.png';
import imgBlackWideLeg from 'figma:asset/d954e07f23b9ce4c44f70e72512dbf3b36b540c8.png';
import imgIvoryWideLeg from 'figma:asset/c1e55831161d93c3a6965b77a6f8a6b1ae6a591b.png';
import imgPowderStraightLeg from 'figma:asset/9ceb49e596ce5b81a00b5ad2ef96c115503ccf60.png';
import imgPantsModel from 'figma:asset/29a1ea0607124b0e3f26274aec4c400659d786fc.png';
import imgPantsModel2 from 'figma:asset/235bec3da5dd3938fafae1f755db59789fd571fd.png';
import imgLadyPortrait from 'figma:asset/8c65ea7910b84d169525ac6fe6722f378315f26a.png';
import imgFloralRelief from 'figma:asset/9852062dc33b199fc5a0419f7179a84765b0571c.png';
import imgClassicalBust from 'figma:asset/5521f773214b720235b99d0b03abee400424862e.png';
import imgChromeFrame from 'figma:asset/af3a57071e3e767a17c2b7b589c1e24c1fb5f1e7.png';
import imgOrnateFloral from 'figma:asset/402f2982c38f9461c0b48a965ed93d73cfff7754.png';
import imgTulipRelief from 'figma:asset/ab64faf48917e403991f79b371f8fd23ee16b1de.png';
import imgGrecianFigure from 'figma:asset/6f947df5feadb735e518329b5a8f5ee96fe73087.png';
import imgDaisyPin from 'figma:asset/4491c8d427268bccbc03250d6ba2ae84c6855a2b.png';

export interface Product {
  id: number;
  sku: string;
  serial: string;
  title: string;
  name: string;
  subtitle: string;
  price: string;
  imageUrl: string;
  category: string;
  badges: string[];
  color: string;
  colorHex: string;
  shippingNote: string;
  alternateImages?: Array<{ url: string; label: string }>;
}

/**
 * Complete product catalog
 * Total: 23 products across Cardigans, Pants, and Cameos
 */
export const PRODUCTS: Product[] = [
  {
    id: 1,
    sku: 'LOC-001',
    serial: '001',
    title: 'Ivory Crewneck',
    name: 'Warm ivory, classic fit',
    subtitle: 'Soft handle, double-needle hem, timeless essential. Made in small batches.',
    price: '$119',
    imageUrl: imgIvory,
    category: 'Cardigans',
    badges: ['NEW', 'Bestseller'],
    color: 'Ivory',
    colorHex: '#f4f1e8',
    shippingNote: 'Free shipping over $75'
  },
  {
    id: 2,
    sku: 'LOC-002',
    serial: '002',
    title: 'Sage Crewneck',
    name: 'Soft sage, relaxed fit',
    subtitle: 'Midweight cotton blend, reinforced placket, matte hardware.',
    price: '$139',
    imageUrl: imgSageFront,
    category: 'Cardigans',
    badges: ['Restock'],
    color: 'Sage',
    colorHex: '#8fa888',
    shippingNote: 'Carbon-neutral delivery',
    alternateImages: [
      { url: imgSageBack, label: 'Back' }
    ]
  },
  {
    id: 3,
    sku: 'LOC-003',
    serial: '003',
    title: 'Forest Green Sweater',
    name: 'Deep forest, structured',
    subtitle: 'Merino blend, rib cuffs, reinforced elbows, archival fit.',
    price: '$149',
    imageUrl: imgForestGreen,
    category: 'Cardigans',
    badges: ['Limited'],
    color: 'Forest',
    colorHex: '#2d5a3d',
    shippingNote: 'Free returns within 30 days'
  },
  {
    id: 4,
    sku: 'LOC-004',
    serial: '004',
    title: 'Vibrant Green Crewneck',
    name: 'Bright green, modern fit',
    subtitle: 'Fine gauge knit, contemporary styling, bold color.',
    price: '$149',
    imageUrl: imgVibrantGreen,
    category: 'Cardigans',
    badges: ['NEW'],
    color: 'Vibrant Green',
    colorHex: '#4CAF50',
    shippingNote: 'Express shipping available'
  },
  {
    id: 5,
    sku: 'LOC-005',
    serial: '005',
    title: 'Coral Gradient Sweater',
    name: 'Gradient coral, unique dye',
    subtitle: 'Premium merino, artisan dyed, designed for layering.',
    price: '$169',
    imageUrl: imgCoralGradient,
    category: 'Cardigans',
    badges: ['Premium'],
    color: 'Coral',
    colorHex: '#FF7F50',
    shippingNote: 'Gift wrapping included'
  },
  {
    id: 6,
    sku: 'LOC-006',
    serial: '006',
    title: 'Powder Blue Crewneck',
    name: 'Light powder blue, oversized',
    subtitle: 'Heavy gauge cotton, dropped shoulders, roomy pockets.',
    price: '$149',
    imageUrl: imgPowderFront,
    category: 'Cardigans',
    badges: ['Bestseller'],
    color: 'Powder Blue',
    colorHex: '#ADC7EA',
    shippingNote: 'Limited stock remaining',
    alternateImages: [
      { url: imgPowderBack, label: 'Back' }
    ]
  },
  {
    id: 7,
    sku: 'LOC-007',
    serial: '007',
    title: 'Teal Crewneck',
    name: 'Rich teal, slim fit',
    subtitle: 'Superfine merino, seamless construction, modern color.',
    price: '$159',
    imageUrl: imgTeal,
    category: 'Cardigans',
    badges: ['NEW', 'Premium'],
    color: 'Teal',
    colorHex: '#008080',
    shippingNote: 'Made to order'
  },
  {
    id: 8,
    sku: 'LOC-008',
    serial: '008',
    title: 'Powder Blue Cardigan',
    name: 'Sky blue, button-front cardigan',
    subtitle: 'Heirloom quality, hand-finished, classic cardigan style.',
    price: '$179',
    imageUrl: imgPowderCardigan,
    category: 'Cardigans',
    badges: ['Limited', 'Heritage'],
    color: 'Sky Blue',
    colorHex: '#87CEEB',
    shippingNote: 'Artisan crafted'
  },
  {
    id: 9,
    sku: 'LOC-009',
    serial: '009',
    title: 'Cameo Cardigan',
    name: 'Slate blue, cameo detail',
    subtitle: 'Organic cotton, enzyme washed, vintage-inspired cameo.',
    price: '$189',
    imageUrl: imgCameoCardigan,
    category: 'Cardigans',
    badges: ['Sustainable'],
    color: 'Slate',
    colorHex: '#6B7B8C',
    shippingNote: 'Eco-friendly packaging'
  },
  {
    id: 10,
    sku: 'LOC-010',
    serial: '010',
    title: 'Black Base Cardigan',
    name: 'Midnight black, textured knit',
    subtitle: 'Alpaca blend, ribbed collar, contemporary silhouette.',
    price: '$199',
    imageUrl: imgBlackBase,
    category: 'Cardigans',
    badges: ['Premium', 'NEW'],
    color: 'Black',
    colorHex: '#1a1a1a',
    shippingNote: 'Luxury packaging'
  },
  {
    id: 11,
    sku: 'LOC-011',
    serial: '011',
    title: 'Leather "C" Cardigan',
    name: 'Black with leather patch, varsity',
    subtitle: 'Wool blend, genuine leather C patch, athletic heritage.',
    price: '$249',
    imageUrl: imgLeatherCardigan,
    category: 'Cardigans',
    badges: ['Bestseller', 'Heritage'],
    color: 'Black',
    colorHex: '#1a1a1a',
    shippingNote: 'Handcrafted details'
  },
  {
    id: 12,
    sku: 'LOC-012',
    serial: '012',
    title: 'Football Patch Cardigan',
    name: 'Tan with textured C patch',
    subtitle: 'Football-textured leather patch, vintage-inspired design.',
    price: '$259',
    imageUrl: imgFootballCardigan,
    category: 'Cardigans',
    badges: ['Limited', 'Bestseller'],
    color: 'Tan',
    colorHex: '#d2b48c',
    shippingNote: 'Collector\'s edition'
  },
  {
    id: 13,
    sku: 'LOC-013',
    serial: '013',
    title: 'Black Wide Leg',
    name: 'Deep black, relaxed fit',
    subtitle: 'High waist, flowing silhouette, premium wool blend. Perfect drape.',
    price: '$159',
    imageUrl: imgBlackWideLeg,
    category: 'Pants',
    badges: ['NEW', 'Essential'],
    color: 'Black',
    colorHex: '#0f0f10',
    shippingNote: 'Ready to ship',
    alternateImages: [
      { url: imgPantsModel, label: 'Styled' }
    ]
  },
  {
    id: 14,
    sku: 'LOC-014',
    serial: '014',
    title: 'Ivory Wide Leg',
    name: 'Warm ivory, wide silhouette',
    subtitle: 'Elegant wide leg, clean lines, structured yet comfortable.',
    price: '$159',
    imageUrl: imgIvoryWideLeg,
    category: 'Pants',
    badges: ['Bestseller', 'Essential'],
    color: 'Ivory',
    colorHex: '#f5f0e8',
    shippingNote: 'Fast shipping',
    alternateImages: [
      { url: imgPantsModel2, label: 'Styled' }
    ]
  },
  {
    id: 15,
    sku: 'LOC-015',
    serial: '015',
    title: 'Powder Straight Leg',
    name: 'Soft powder blue, tailored',
    subtitle: 'Classic straight cut, refined details, versatile everyday piece.',
    price: '$149',
    imageUrl: imgPowderStraightLeg,
    category: 'Pants',
    badges: ['NEW', 'Limited'],
    color: 'Powder Blue',
    colorHex: '#ADC7EA',
    shippingNote: 'Ships in 2-3 days'
  },
  {
    id: 16,
    sku: 'LOC-016',
    serial: '016',
    title: 'Lady Portrait No.001',
    name: 'Ivory cameo, classic portrait',
    subtitle: 'Handcrafted excellence since 1975. Each piece meticulously crafted with timeless elegance.',
    price: '$245',
    imageUrl: imgLadyPortrait,
    category: 'Cameos',
    badges: ['Bestseller', 'Heritage'],
    color: 'Ivory',
    colorHex: '#f4f1e8',
    shippingNote: 'Artisan crafted'
  },
  {
    id: 17,
    sku: 'LOC-017',
    serial: '017',
    title: 'Floral Relief No.002',
    name: 'Classic ivory, botanical relief',
    subtitle: 'Delicate floral detailing, raised relief technique, vintage-inspired artistry.',
    price: '$195',
    imageUrl: imgFloralRelief,
    category: 'Cameos',
    badges: ['NEW'],
    color: 'Classic Ivory',
    colorHex: '#faf9f6',
    shippingNote: 'Ships in 3-5 days'
  },
  {
    id: 18,
    sku: 'LOC-018',
    serial: '018',
    title: 'Classical Bust No.004',
    name: 'Aged ivory, Greco-Roman bust',
    subtitle: 'Museum-quality reproduction, classical proportions, heirloom-grade craftsmanship.',
    price: '$325',
    imageUrl: imgClassicalBust,
    category: 'Cameos',
    badges: ['Premium', 'Limited'],
    color: 'Aged Ivory',
    colorHex: '#e8e4d8',
    shippingNote: 'Luxury packaging'
  },
  {
    id: 19,
    sku: 'LOC-019',
    serial: '019',
    title: 'Chrome Frame No.005',
    name: 'Polished chrome, modern frame',
    subtitle: 'Contemporary metalwork meets classic cameo art. Bold statement piece.',
    price: '$345',
    imageUrl: imgChromeFrame,
    category: 'Cameos',
    badges: ['Premium', 'NEW'],
    color: 'Polished Chrome',
    colorHex: '#c0c0c0',
    shippingNote: 'Free shipping'
  },
  {
    id: 20,
    sku: 'LOC-020',
    serial: '020',
    title: 'Ornate Floral No.006',
    name: 'Antique white, baroque floral',
    subtitle: 'Intricate baroque-inspired florals, ornamental detailing, museum archival.',
    price: '$215',
    imageUrl: imgOrnateFloral,
    category: 'Cameos',
    badges: ['Bestseller'],
    color: 'Antique White',
    colorHex: '#faebd7',
    shippingNote: 'Gift wrapping included'
  },
  {
    id: 21,
    sku: 'LOC-021',
    serial: '021',
    title: 'Tulip Relief No.007',
    name: 'Classic ivory, Dutch tulip motif',
    subtitle: 'Dutch-inspired tulip design, subtle relief work, elegant simplicity.',
    price: '$185',
    imageUrl: imgTulipRelief,
    category: 'Cameos',
    badges: ['NEW', 'Essential'],
    color: 'Classic Ivory',
    colorHex: '#faf9f6',
    shippingNote: 'Ready to ship'
  },
  {
    id: 22,
    sku: 'LOC-022',
    serial: '022',
    title: 'Grecian Figure No.008',
    name: 'Vintage white, neoclassical figure',
    subtitle: 'Neoclassical sculpture motif, vintage patina, collector\'s piece.',
    price: '$295',
    imageUrl: imgGrecianFigure,
    category: 'Cameos',
    badges: ['Premium', 'Heritage'],
    color: 'Vintage White',
    colorHex: '#f5f5dc',
    shippingNote: 'Collector\'s edition'
  },
  {
    id: 23,
    sku: 'LOC-023',
    serial: '023',
    title: 'Daisy Pin No.009',
    name: 'Gold plated, daisy brooch',
    subtitle: 'Delicate daisy design, 18k gold plating, wearable art piece.',
    price: '$165',
    imageUrl: imgDaisyPin,
    category: 'Cameos',
    badges: ['NEW', 'Bestseller'],
    color: 'Gold Plated',
    colorHex: '#ffd700',
    shippingNote: 'Fast shipping'
  }
];
