/**
 * Upcoming products (shown as "Coming soon" cards).
 *
 * HOW TO ADD ONE: put the .webp image in public/images/upcoming/ and add an entry below.
 * When a product is launched: delete it from here and add it to src/data/products.js instead.
 * `segments` must be one of: 'orthopaedics' | 'gynaecology' | 'physician' | 'general-practice'.
 */
export const upcomingProducts = [
  {
    name: 'Dygestia 10',
    form: 'Tablet',
    segments: ['gynaecology'],
    composition: 'Dydrogesterone Tablets IP 10 mg',
    pack: '10 x 1 x 10 tablets',
    image: '/images/upcoming/dygestia-10.webp',
    alt: 'Dygestia 10 dydrogesterone tablets pack by Eventia',
  },
  {
    name: 'Verteva-16',
    form: 'Tablet',
    segments: ['physician'],
    composition: 'Betahistine HCl Tablets IP 16 mg',
    pack: '10 x 10 tablets',
    image: '/images/upcoming/verteva-16.webp',
    alt: 'Verteva-16 betahistine tablets carton design',
  },
  {
    name: 'Evita Sachet',
    form: 'Sachet',
    segments: ['general-practice', 'physician'],
    composition: 'Ginseng Extract, Caffeine, Inositol, Lycopene, Zinc, Amino Acids with Multivitamin',
    pack: '10 x 5 g sachets',
    image: '/images/upcoming/evita-sachet.webp',
    alt: 'Evita nutraceutical sachet pack by Eventia',
  },
  {
    name: 'Evaplex-L Syrup (Sugar Free)',
    form: 'Syrup',
    segments: ['physician', 'general-practice'],
    composition: 'Vitamin B-Complex with Choline and Lysine Syrup',
    pack: '200 ml bottle',
    image: '/images/upcoming/evaplex-l-syrup.webp',
    alt: 'Evaplex-L sugar free syrup bottle and carton',
  },
  {
    name: 'Synobone (New Pack)',
    form: 'Tablet',
    segments: ['orthopaedics'],
    composition:
      'Glucosamine Sulphate, Chondroitin Sulphate, Rozella Extract, Casein Extract, Docosahexaenoic Acid, Boswellia Extract, Calcium Hydroxide, Vitamin C, Vitamin K2-7 and Vitamin D3',
    pack: '10 x 1 x 10 tablets',
    image: '/images/upcoming/synobone-new-pack.webp',
    alt: 'Synobone tablets new pack by Eventia',
  },
];