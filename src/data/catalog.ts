import type { OccasionTag, Product } from '../utils/commerce';

export interface SignatureCollection {
  id: string;
  slug: string;
  index: string;
  name: string;
  scriptWord: string;
  subtitle: string;
  description: string;
  image: string;
  secondaryImage: string;
  categoryFilter: string;
  occasionFilter: string;
  palette: string;
}

export interface OccasionTile {
  id: string;
  title: string;
  occasion: OccasionTag;
  tagline: string;
  image: string;
}

export interface JourneyChapter {
  id: string;
  numeral: string;
  title: string;
  scriptWord: string;
  poeticLine: string;
  description: string;
  image: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  occasionFilter: OccasionTag;
}

export interface CustomiserOption {
  id: string;
  silhouette: 'Bridal Lehenga' | 'Reception Gown' | 'Punjabi Sharara' | 'Sangeet Lehenga' | 'Mehendi Lehenga';
  colorName: string;
  colorHex: string;
  embroidery: 'Royal Zardozi & Dabka' | 'Marodi & Gotapatti' | 'Crystal & Feather Couture' | 'Baraat & Peacock Motif' | 'Floral Resham & Mirror';
  cutoutImage: string;
  editorialImage: string;
  basePrice: number;
  artisanWeeks: number;
  fabricNote: string;
}

export interface LoveStory {
  id: string;
  brideName: string;
  groomName: string;
  city: string;
  ceremony: string;
  outfitWorn: string;
  quote: string;
  fullStory: string;
  image: string;
  secondaryImage: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ShowroomSpace {
  id: string;
  title: string;
  floor: string;
  caption: string;
  image: string;
}

export const HERO_MEDIA = {
  primaryVideo: '/assets/aistudio/three-brides-bridal-lehenga-shoot_a9615ff7.mp4',
  secondaryVideo: '/assets/aistudio/maroon-bridal-lehenga-dupatta-draping-trial_4816317c.mp4',
  poster: '/assets/aistudio/bride-red-lehenga-with-kaleere-banquet-lawn_0937cffb.webp',
  craftVideos: [
    {
      id: 'trial-drape',
      title: 'The Dupatta Draping Ritual',
      subtitle: 'Private Jharokha Suite · Jalandhar Atelier',
      src: '/assets/aistudio/maroon-bridal-lehenga-dupatta-draping-trial_4816317c.mp4',
      poster: '/assets/aistudio/entrance-lobby-bridal-lehenga-display_e9763fa8.webp',
    },
    {
      id: 'mirror-twirl',
      title: 'Crimson Zardozi Twirl',
      subtitle: 'Hand-Embroidered 16-Kali Heritage Flare',
      src: '/assets/aistudio/bride-trying-red-lehenga-mirror_80a3f37e.mp4',
      poster: '/assets/aistudio/bride-red-lehenga-kaleere-chooda-portrait_5f9bf546.webp',
    },
    {
      id: 'double-dupatta',
      title: 'Royal Velvet & Dabka Trial',
      subtitle: 'Master Tailoring & Veil Balance',
      src: '/assets/aistudio/maroon-bridal-lehenga-trial-lobby_e10f553d.mp4',
      poster: '/assets/aistudio/lehenga-rack-and-trial-area_f24c3a4e.webp',
    },
    {
      id: 'karwa-celebration',
      title: 'Punjabi Festivities & Family Couture',
      subtitle: 'Heer Trousseau Edit · Karwa Chauth & Sangeet',
      src: '/assets/aistudio/karwa-chauth-special-ladies-celebration_882b99fb.mp4',
      poster: '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
    },
    {
      id: 'storefront-tour',
      title: 'Inside Naaz Shopping Complex',
      subtitle: 'Shop No. 13, Jyoti Chowk · Jalandhar',
      src: '/assets/aistudio/store-front-lehenga-mannequin-showcase_e74f80c2.mp4',
      poster: '/assets/aistudio/store-front-neon-signboard_4aae2f92.webp',
    },
  ],
};

export const SIGNATURE_COLLECTIONS: SignatureCollection[] = [
  {
    id: 'rooh-bridal',
    slug: 'rooh-bridal-couture',
    index: '01',
    name: 'Rooh Bridal Couture',
    scriptWord: 'Timeless',
    subtitle: 'Handcrafted Sindoori & Deep Maroon Zardozi',
    description:
      'Born for the sacred pheras and Anand Karaj. Twenty-four kalis of pure raw silk hand-embroidered with antique dabka, marodi, and royal baraat motifs.',
    image: '/assets/aistudio/bride-red-lehenga-with-kaleere-banquet-lawn_0937cffb.webp',
    secondaryImage: '/assets/aistudio/red-lehenga-heritage-motif-embroidery-detail_8feca726.webp',
    categoryFilter: 'Bridal Lehenga',
    occasionFilter: 'Phera',
    palette: 'Sindoori Red · Antique Gold',
  },
  {
    id: 'noor-nights',
    slug: 'noor-nights',
    index: '02',
    name: 'Noor Nights',
    scriptWord: 'Luminous',
    subtitle: 'Champagne Couture Gowns & Cocktail Silhouettes',
    description:
      'Liquid crystal embroidery, ostrich-feather shoulder capes, and fluid tulle trains sculpted for candlelit receptions and champagne toasts.',
    image: '/assets/aistudio/bride-champagne-sequin-gown-feather-cape_71cd0106.webp',
    secondaryImage: '/assets/aistudio/Retouching_fashion_catalogue_image_75b65cc0__1__245d1042.png',
    categoryFilter: 'Couture Gown',
    occasionFilter: 'Reception',
    palette: 'Champagne · Silver Mist',
  },
  {
    id: 'heer-heritage',
    slug: 'heer-heritage',
    index: '03',
    name: 'Heer Heritage',
    scriptWord: 'Regal',
    subtitle: 'Punjabi Shararas, Phulkari Bagh & Heirloom Silks',
    description:
      'A tribute to undivided Punjab—bridal crimson shararas, hand-darned Phulkari odhanis, and velvet marodi borders passed down through generations.',
    image: '/assets/aistudio/bride-red-closeup-chooda-and-maang-tikka_5f14cf52.webp',
    secondaryImage: '/assets/aistudio/Retouching_catalogue_fashion_image_a6aa9cf9__1__4d0dfdb5.png',
    categoryFilter: 'Saree & Suit',
    occasionFilter: 'Anand Karaj',
    palette: 'Royal Crimson · Burnished Brass',
  },
  {
    id: 'love-in-bloom',
    slug: 'love-in-bloom',
    index: '04',
    name: 'Love in Bloom',
    scriptWord: 'Poetic',
    subtitle: 'Rani Pink, Dusty Rose & Garden Mehendi Edit',
    description:
      'Sunlit hues of gulabi pink, terracotta rust, and emerald gota patti designed to twirl beneath marigolds and courtyard arches.',
    image: '/assets/aistudio/bride-pink-lehenga-twirl-with-groom_2a9a76bc.webp',
    secondaryImage: '/assets/aistudio/bride-hot-pink-lehenga-hill-venue_21cd176c.webp',
    categoryFilter: 'Bridal Lehenga',
    occasionFilter: 'Haldi & Mehendi',
    palette: 'Gulabi Rose · Terracotta Rust',
  },
  {
    id: 'midnight-mehfil',
    slug: 'midnight-mehfil',
    index: '05',
    name: 'Midnight Mehfil',
    scriptWord: 'Opulent',
    subtitle: 'Sangeet Statements & Dual-Tone Velvet Couture',
    description:
      'Dramatic obsidian-and-crimson kalidars, mirror-work cholis, and antique pearl jhumkas crafted for music-drenched sangeet nights.',
    image: '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
    secondaryImage: '/assets/aistudio/Fashion_retoucher_editing_catalo__8d8e77b2__1__41ad42ad.png',
    categoryFilter: 'Bridal Lehenga',
    occasionFilter: 'Sangeet',
    palette: 'Obsidian Wine · Antique Bronze',
  },
];

export const OCCASION_TILES: OccasionTile[] = [
  {
    id: 'phera',
    title: 'Phera & Anand Karaj',
    occasion: 'Phera',
    tagline: 'Heirloom crimson & velvet zardozi',
    image: '/assets/aistudio/bride-red-lehenga-kaleere-chooda-portrait_5f9bf546.webp',
  },
  {
    id: 'engagement',
    title: 'Engagement & Roka',
    occasion: 'Engagement',
    tagline: 'Dusty rose & antique champagne',
    image: '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
  },
  {
    id: 'sangeet',
    title: 'Sangeet Night',
    occasion: 'Sangeet',
    tagline: 'Twirl-worthy kalidars & mirror shimmer',
    image: '/assets/aistudio/bride-pink-lehenga-twirl-with-groom_2a9a76bc.webp',
  },
  {
    id: 'cocktail',
    title: 'Cocktail Soirée',
    occasion: 'Cocktail',
    tagline: 'Sculpted crystal & feather capes',
    image: '/assets/aistudio/bride-champagne-sequin-gown-feather-cape_71cd0106.webp',
  },
  {
    id: 'haldi-mehendi',
    title: 'Haldi & Mehendi',
    occasion: 'Haldi & Mehendi',
    tagline: 'Floral gota patti & sunlit rusts',
    image: '/assets/aistudio/bride-rust-orange-lehenga-kaleere-garden_157cad96.webp',
  },
  {
    id: 'reception',
    title: 'Grand Reception',
    occasion: 'Reception',
    tagline: 'Ivory gold & royal wine trains',
    image: '/assets/aistudio/couple-cream-gold-sherwani-lehenga-flower-wall_1936bbcb.webp',
  },
  {
    id: 'trousseau',
    title: 'Bridal Trousseau',
    occasion: 'Trousseau',
    tagline: 'Phulkari, chooda, kaleere & shagun',
    image: '/assets/aistudio/bangles-wall-display-counter_e5e46fe5.webp',
  },
];

export const WEDDING_JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'engagement',
    numeral: '01',
    title: 'The Ring & Promise',
    scriptWord: 'Engagement',
    poeticLine: 'A soft prelude in antique rose and spun silver.',
    description:
      'Begin your festivities in weightless peacock-embroidered lehengas and rose-quartz kundan chokers that glow under chandelier light.',
    image: '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
    bgColor: '#FBF6EE',
    textColor: '#1A0F12',
    accentColor: '#C9A24B',
    occasionFilter: 'Engagement',
  },
  {
    id: 'mehendi',
    numeral: '02',
    title: 'Courtyard Henna',
    scriptWord: 'Mehendi',
    poeticLine: 'Blossom pink silks and hand-stitched gota borders.',
    description:
      'Light enough for afternoon boliyan and courtyard dances—discover floral kalidars paired with emerald fringes and handcrafted pakhi fans.',
    image: '/assets/aistudio/bride-hot-pink-lehenga-hill-venue_21cd176c.webp',
    bgColor: '#EADBC0',
    textColor: '#1A0F12',
    accentColor: '#5A0F1E',
    occasionFilter: 'Haldi & Mehendi',
  },
  {
    id: 'haldi',
    numeral: '03',
    title: 'Turmeric & Gold',
    scriptWord: 'Haldi',
    poeticLine: 'Sun-drenched terracotta, marigolds, and pearl kaleere.',
    description:
      'Celebrate sacred morning blessings in warm rust-orange and saffron weaves complemented by traditional chhajj baskets and Phulkari drapes.',
    image: '/assets/aistudio/bride-rust-orange-lehenga-kaleere-garden_157cad96.webp',
    bgColor: '#F4E5CE',
    textColor: '#1A0F12',
    accentColor: '#9A5B1F',
    occasionFilter: 'Haldi & Mehendi',
  },
  {
    id: 'sangeet',
    numeral: '04',
    title: 'Rhythm of the Night',
    scriptWord: 'Sangeet',
    poeticLine: 'Every twirl catches a thousand hand-set mirrors.',
    description:
      'Command the dance floor in dramatic rani-pink and obsidian-crimson silhouettes crafted for effortless movement and unforgettable stage presence.',
    image: '/assets/aistudio/bride-pink-lehenga-twirl-with-groom_2a9a76bc.webp',
    bgColor: '#5A0F1E',
    textColor: '#FBF6EE',
    accentColor: '#E6C979',
    occasionFilter: 'Sangeet',
  },
  {
    id: 'wedding',
    numeral: '05',
    title: 'Anand Karaj & Pheras',
    scriptWord: 'Wedding',
    poeticLine: 'Where every vow finds its eternal crimson verse.',
    description:
      'Our Jalandhar signature: heirloom double-dupatta bridal lehengas, custom name chooda sets, and cascading gold kaleere blessed for a lifetime.',
    image: '/assets/aistudio/couple-red-lehenga-white-sherwani-turban_0a5e55b0.webp',
    bgColor: '#3B0A14',
    textColor: '#FBF6EE',
    accentColor: '#E6C979',
    occasionFilter: 'Phera',
  },
  {
    id: 'reception',
    numeral: '06',
    title: 'The Grand Finale',
    scriptWord: 'Reception',
    poeticLine: 'Champagne stardust and feather-light regal poise.',
    description:
      'Step into your new beginning in hand-beaded champagne couture gowns and coordinated ivory-gold couple ensembles.',
    image: '/assets/aistudio/bride-champagne-sequin-gown-feather-cape_71cd0106.webp',
    bgColor: '#23080E',
    textColor: '#FBF6EE',
    accentColor: '#E6C979',
    occasionFilter: 'Reception',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'heer-bl-01',
    slug: 'maharani-baraat-sindoori-lehenga',
    name: 'Maharani Baraat Sindoori Lehenga',
    subtitle: 'Hand-Embroidered Palace Dome & Baraat Zardozi',
    collection: 'Rooh Bridal Couture',
    category: 'Bridal Lehenga',
    occasions: ['Phera', 'Anand Karaj'],
    price: 185000,
    availability: 'Made to Order',
    leadTimeWeeks: 6,
    fabric: 'Pure Mulberry Raw Silk',
    embroidery: 'Antique Zardozi, Dabka & Resham Baraat Motif',
    colors: [
      { name: 'Sindoori Red', hex: '#9E1420' },
      { name: 'Royal Maroon', hex: '#5A0F1E' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-red-lehenga-with-kaleere-banquet-lawn_0937cffb.webp',
      '/assets/aistudio/red-lehenga-heritage-motif-embroidery-detail_8feca726.webp',
      '/assets/aistudio/bride-red-lehenga-golden-kaleere-lawn_0dd30cdc.webp',
    ],
    alt: 'Bride wearing Maharani Baraat Sindoori Red Lehenga with palace jharokha zardozi embroidery',
    description:
      'Crafted over 420 artisan hours in our ateliers, the Maharani Baraat Lehenga narrates a royal Punjabi wedding procession across 24 sculpted kalis. Finished with a scalloped silk-net veil and matching shoulder dupatta.',
    careInstructions: [
      'Specialist couture dry clean only.',
      'Store flat inside the complimentary Heer muslin preservation wrap away from direct moisture.',
      'Steam lightly from the reverse side before ceremony draping.',
    ],
    deliveryNote: 'Made to measure in 5–6 weeks with complimentary Jalandhar trial or live video fitting.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-01', 'heer-ck-01', 'heer-gm-01'],
  },
  {
    id: 'heer-bl-02',
    slug: 'rooh-velvet-maroon-heirloom-lehenga',
    name: 'Rooh Royal Maroon Velvet Lehenga',
    subtitle: 'Double-Dupatta Micro-Velvet Bridal Couture',
    collection: 'Rooh Bridal Couture',
    category: 'Bridal Lehenga',
    occasions: ['Phera', 'Anand Karaj', 'Reception'],
    price: 168000,
    availability: 'Made to Order',
    leadTimeWeeks: 5,
    fabric: '9000 Micro-Silk Velvet & Organza',
    embroidery: 'Gold Marodi, Nakshi & Pearl Jaal',
    colors: [
      { name: 'Deep Royal Maroon', hex: '#5A0F1E' },
      { name: 'Burgundy Wine', hex: '#3B0A14' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Size'],
    images: [
      '/assets/aistudio/Model_posing_for_fashion_catalogue_397f6377__1__f6740feb.png',
      '/assets/aistudio/bride-maroon-pink-lehenga-garden_de2eb26c.webp',
      '/assets/aistudio/Model_posing_for_fashion_catalogue_1647bca1__1__cc81e67b.png',
    ],
    alt: 'Royal Maroon Velvet Bridal Lehenga with heavy gold zardozi arch panels',
    description:
      'Sumptuous royal maroon micro-velvet framed with Mughal jharokha medallions in antique gold zardozi. Paired with a velvet shawl dupatta and sheer tulle head veil for winter Punjabi weddings.',
    careInstructions: [
      'Dry clean only; never iron velvet directly.',
      'Brush velvet pile gently with a soft garment brush.',
    ],
    deliveryNote: 'Made to order in 5 weeks. Priority 3-week bridal tailoring available on request.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-01', 'heer-ck-01', 'heer-tr-01'],
  },
  {
    id: 'heer-bl-03',
    slug: 'gulabi-jharokha-rani-pink-lehenga',
    name: 'Gulabi Jharokha Rani Pink Lehenga',
    subtitle: '20-Kali Chanderi & Raw Silk Bridal Ensemble',
    collection: 'Love in Bloom',
    category: 'Bridal Lehenga',
    occasions: ['Anand Karaj', 'Sangeet', 'Phera'],
    price: 135000,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Pure Raw Silk & Net Veil',
    embroidery: 'Gota Patti, Zari Striations & Arch Border',
    colors: [
      { name: 'Rani Pink', hex: '#B92458' },
      { name: 'Rose Blush', hex: '#D47B92' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-pink-lehenga-twirl-with-groom_2a9a76bc.webp',
      '/assets/aistudio/Retouching_fashion_catalogue_image_e7363f0c__1__f221f2b5.png',
    ],
    alt: 'Bride twirling in Gulabi Jharokha Rani Pink Lehenga with arch embroidery border',
    description:
      'Designed for luminous daytime Anand Karaj ceremonies and joyful sangeet twirls. Radiating zari vertical lines elongate the silhouette into a sculpted Mughal-arch hem.',
    careInstructions: ['Dry clean only.', 'Store folded in acid-free tissue inside muslin cover.'],
    deliveryNote: 'Ready to ship in 3–5 business days with complimentary blouse alteration.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-02', 'heer-ck-02', 'heer-jw-03'],
  },
  {
    id: 'heer-cg-01',
    slug: 'noor-champagne-feather-cape-gown',
    name: 'Noor Champagne Feather-Cape Gown',
    subtitle: 'Hand-Beaded Crystal Reception Couture Gown',
    collection: 'Noor Nights',
    category: 'Couture Gown',
    occasions: ['Reception', 'Cocktail', 'Engagement'],
    price: 88000,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'French Tulle & Silk Satin Lining',
    embroidery: 'Cutdana, Micro-Sequins & Detachable Feather Cape',
    colors: [
      { name: 'Champagne Gold', hex: '#CBB696' },
      { name: 'Silver Mist', hex: '#C7C5C2' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-champagne-sequin-gown-feather-cape_71cd0106.webp',
      '/assets/aistudio/Retouching_fashion_catalogue_image_75b65cc0__1__245d1042.png',
    ],
    alt: 'Bride in Noor Champagne Sequin Reception Gown with flowing tulle feather cape',
    description:
      'An ethereal reception showstopper featuring linear starlight beadwork across a sculpted bodice and a floor-sweeping detachable tulle cape trimmed with wispy champagne plumes.',
    careInstructions: ['Professional couture spot & dry clean only.', 'Hang on padded satin hanger.'],
    deliveryNote: 'Ready to ship in 2–4 business days across India & 7 days worldwide.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-02', 'heer-jw-04'],
  },
  {
    id: 'heer-bl-04',
    slug: 'shahi-mor-sindoori-bridal-lehenga',
    name: 'Shahi Mor Peacock & Deer Bridal Lehenga',
    subtitle: 'Silver-Gold Zardozi Fauna Heritage Lehenga',
    collection: 'Rooh Bridal Couture',
    category: 'Bridal Lehenga',
    occasions: ['Phera', 'Anand Karaj'],
    price: 158000,
    availability: 'Made to Order',
    leadTimeWeeks: 5,
    fabric: 'Pure Silk Brocade & Georgette',
    embroidery: 'Silver Tilla, Resham Peacock & Heritage Deer Motifs',
    colors: [{ name: 'Crimson Vermilion', hex: '#C2181E' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-red-embroidered-lehenga-hall-portrait_45912ec8.webp',
      '/assets/aistudio/Fashion_retoucher_editing_catalo__2bc5933d__1__c4fb748e.png',
      '/assets/aistudio/bride-red-lehenga-kaleere-chooda-portrait_5f9bf546.webp',
    ],
    alt: 'Sindoori Red Bridal Lehenga with embroidered peacock and royal deer motifs',
    description:
      'Inspired by royal Pahari miniature paintings, featuring dancing peacocks and heritage deer hand-worked in luminous silver-gold tilla over vibrant sindoori red silk.',
    careInstructions: ['Dry clean only.', 'Avoid direct perfume spray on metallic zari threads.'],
    deliveryNote: 'Crafted to order in 5 weeks with custom waist-to-floor calibration.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-01', 'heer-ck-01', 'heer-ck-03'],
  },
  {
    id: 'heer-ss-01',
    slug: 'heer-punjabi-bridal-sharara-suit',
    name: 'Heer Heritage Punjabi Bridal Sharara',
    subtitle: 'Long Kurti & Flared Zardozi Gharara with Veil',
    collection: 'Heer Heritage',
    category: 'Saree & Suit',
    occasions: ['Anand Karaj', 'Phera', 'Trousseau'],
    price: 92000,
    availability: 'Made to Order',
    leadTimeWeeks: 4,
    fabric: 'Pure Crêpe Silk & Organza Odhani',
    embroidery: 'Traditional Punjabi Tilla, Dabka & Sitara',
    colors: [
      { name: 'Heritage Crimson', hex: '#8F1619' },
      { name: 'Royal Maroon', hex: '#5A0F1E' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-red-closeup-chooda-and-maang-tikka_5f14cf52.webp',
      '/assets/aistudio/Retouching_catalogue_fashion_image_a6aa9cf9__1__4d0dfdb5.png',
    ],
    alt: 'Traditional Punjabi bride in Heritage Crimson Zardozi Bridal Sharara Suit with chooda and pasa',
    description:
      'A deeply soulful Punjabi bridal classic. A jewel-encrusted long silk kurti paired with a generously flared sharara and four-side bordered organza odhani.',
    careInstructions: ['Dry clean only.', 'Store wrapped in pure cotton malmal.'],
    deliveryNote: 'Custom tailored in 4 weeks at our Jalandhar studio.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-01', 'heer-ck-03', 'heer-tr-01'],
  },
  {
    id: 'heer-bl-05',
    slug: 'mehfil-noir-crimson-sangeet-lehenga',
    name: 'Midnight Mehfil Dual-Tone Lehenga',
    subtitle: 'Obsidian & Crimson Sangeet Couture with Twin Clutches',
    collection: 'Midnight Mehfil',
    category: 'Bridal Lehenga',
    occasions: ['Sangeet', 'Cocktail', 'Reception'],
    price: 76000,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Raw Silk & Velvet Appliqué',
    embroidery: 'Antique Gold Zardozi & Pearl Scallop Hem',
    colors: [{ name: 'Obsidian & Crimson', hex: '#281115' }],
    sizes: ['XS', 'S', 'M', 'L', 'Custom Size'],
    images: [
      '/assets/aistudio/Fashion_retoucher_editing_catalo__8d8e77b2__1__41ad42ad.png',
      '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
    ],
    alt: 'Dual-tone crimson and obsidian black embroidered sangeet lehenga with matching clutches',
    description:
      'Bold architectural colour-blocking meets royal heritage embroidery. Half crimson, half midnight obsidian, finished with matching embroidered potli-clutches for an unforgettable Sangeet entrance.',
    careInstructions: ['Dry clean only.'],
    deliveryNote: 'Ready to ship in 3 business days.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-jw-04', 'heer-jw-03'],
  },
  {
    id: 'heer-bl-06',
    slug: 'zarina-dusty-rose-peacock-lehenga',
    name: 'Zarina Dusty Rose Peacock Lehenga',
    subtitle: 'Antique Rose & Teal Border Engagement Couture',
    collection: 'Midnight Mehfil',
    category: 'Bridal Lehenga',
    occasions: ['Engagement', 'Reception', 'Sangeet'],
    price: 142000,
    availability: 'Made to Order',
    leadTimeWeeks: 5,
    fabric: 'Silk Organza & Velvet Contrast Hem',
    embroidery: '3D Resham Peacocks, Antique Sequins & Zari',
    colors: [{ name: 'Dusty Rose & Bronze', hex: '#B48882' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
      '/assets/aistudio/bride-maroon-pink-lehenga-garden_de2eb26c.webp',
    ],
    alt: 'Dusty rose and antique bronze embroidered lehenga with peacock motifs and velvet hem',
    description:
      'Muted rose-taupe panels crowned with sculpted silver-gold peacocks and anchored by a rich emerald-velvet elephant border.',
    careInstructions: ['Specialist couture dry clean only.'],
    deliveryNote: 'Made to order in 5 weeks.',
    videoConsultationAvailable: true,
    featured: false,
    completeTheLookIds: ['heer-jw-02', 'heer-jw-04'],
  },
  {
    id: 'heer-bl-07',
    slug: 'kesaria-rust-terracotta-bridal-lehenga',
    name: 'Kesaria Rust Terracotta Lehenga',
    subtitle: 'Sunlit Garden Bridal & Haldi Couture',
    collection: 'Love in Bloom',
    category: 'Bridal Lehenga',
    occasions: ['Haldi & Mehendi', 'Anand Karaj', 'Phera'],
    price: 118000,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Pure Tusser & Raw Silk',
    embroidery: 'Silver-Gold Floral Booti & Scalloped Border',
    colors: [{ name: 'Terracotta Rust', hex: '#A44A24' }],
    sizes: ['S', 'M', 'L', 'XL', 'Custom Size'],
    images: [
      '/assets/aistudio/bride-rust-orange-lehenga-kaleere-garden_157cad96.webp',
      '/assets/aistudio/bride-red-lehenga-garden-standing_fb1e7275.webp',
    ],
    alt: 'Bride in terracotta rust orange bridal lehenga with pearl waterfall kaleere',
    description:
      'An earthy, sun-warmed terracotta palette woven for outdoor daytime vows and golden-hour portraits, adorned with fine floral booti work.',
    careInstructions: ['Dry clean only.'],
    deliveryNote: 'Ready to ship in 3–5 business days.',
    videoConsultationAvailable: true,
    featured: false,
    completeTheLookIds: ['heer-ck-01', 'heer-jw-04'],
  },
  {
    id: 'heer-bl-08',
    slug: 'bagh-e-gul-blossom-mehendi-lehenga',
    name: 'Bagh-e-Gul Floral Gota Mehendi Lehenga',
    subtitle: 'Hand-Painted Rose Print & Emerald Gota Border',
    collection: 'Love in Bloom',
    category: 'Bridal Lehenga',
    occasions: ['Haldi & Mehendi', 'Sangeet'],
    price: 52000,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Pure Chanderi Silk & Cotton Mul',
    embroidery: 'Emerald Kiran Gota Patti & Mirror Lace',
    colors: [{ name: 'Blossom Pink & Pistachio', hex: '#EC8BA2' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Size'],
    images: [
      '/assets/aistudio/Fashion_retoucher_editing_catalo__fa22abe1__1__103ff539.png',
      '/assets/aistudio/bride-hot-pink-lehenga-hill-venue_21cd176c.webp',
    ],
    alt: 'Blossom pink floral printed mehendi lehenga with emerald green gota patti trim',
    description:
      'Feather-light rose chanderi splashed with miniature garden blooms and crisp pistachio-emerald gota trims—effortless for Mehendi and daytime festivities.',
    careInstructions: ['Dry clean only.'],
    deliveryNote: 'Ready to ship in 2–4 business days.',
    videoConsultationAvailable: true,
    featured: false,
    completeTheLookIds: ['heer-jw-02', 'heer-tr-02'],
  },
  {
    id: 'heer-gm-01',
    slug: 'raja-ivory-zardozi-sherwani-set',
    name: 'Raja Ivory Silk Zardozi Sherwani',
    subtitle: 'Coordinated Groom Sherwani with Crimson Velvet Doshala',
    collection: 'Heer Heritage',
    category: 'Groom Wear',
    occasions: ['Anand Karaj', 'Phera', 'Reception'],
    price: 68000,
    availability: 'Made to Order',
    leadTimeWeeks: 3,
    fabric: 'Pure Banarasi Raw Silk',
    embroidery: 'Tone-on-Tone Ivory Resham, Dabka & Pearl Buttons',
    colors: [
      { name: 'Ivory Cream & Crimson', hex: '#F3EAD8' },
      { name: 'Champagne Gold', hex: '#DFCAA4' },
    ],
    sizes: ['38', '40', '42', '44', 'Custom Size'],
    images: [
      '/assets/aistudio/couple-red-lehenga-white-sherwani-turban_0a5e55b0.webp',
      '/assets/aistudio/couple-cream-gold-sherwani-lehenga-flower-wall_1936bbcb.webp',
      '/assets/aistudio/entrance-lobby-bridal-lehenga-display_e9763fa8.webp',
    ],
    alt: 'Groom wearing Ivory Zardozi Sherwani with Crimson Velvet Doshala alongside bride in red lehenga',
    description:
      'Tailored in crisp ivory silk with delicate tone-on-tone heritage embroidery, paired with a rich royal crimson velvet doshala and matching churidar to harmonise with the bride.',
    careInstructions: ['Dry clean only.', 'Store on wide structured suit hanger.'],
    deliveryNote: 'Tailored to measure in 3 weeks with complimentary turban & stole matching.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-bl-01', 'heer-tr-01'],
  },
  {
    id: 'heer-ss-02',
    slug: 'patiala-phulkari-bagh-heirloom-dupatta',
    name: 'Patiala Heritage Phulkari Bagh Dupatta',
    subtitle: 'Hand-Embroidered Multicolour Punjabi Silk Odhani',
    collection: 'Heer Heritage',
    category: 'Saree & Suit',
    occasions: ['Haldi & Mehendi', 'Trousseau', 'Anand Karaj'],
    price: 18500,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Pure Chinon Silk',
    embroidery: 'Authentic Geometric Phulkari Bagh & Kiran Lace',
    colors: [{ name: 'Festive Vermilion Multi', hex: '#C63628' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Fashion_retoucher_editing_catalo__af4fd8a2__1__0360c8e7.png',
      '/assets/aistudio/Photographing_product_on_green_b__cc0f5cc3__1__3c76d5eb.png',
    ],
    alt: 'Model draping authentic multicolour Punjabi Phulkari Bagh silk dupatta with gold lace',
    description:
      'An heirloom piece of Punjab. Dense geometric silk-thread Phulkari embroidery finished with antique gold gota edging and handcrafted silk tassels.',
    careInstructions: ['Dry clean only.'],
    deliveryNote: 'Ready to ship in 2 days.',
    videoConsultationAvailable: true,
    featured: false,
    completeTheLookIds: ['heer-tr-02', 'heer-tr-03'],
  },
  {
    id: 'heer-jw-01',
    slug: 'maharani-maroon-polki-bridal-choker',
    name: 'Maharani Maroon & Pearl Polki Choker Set',
    subtitle: 'Hand-Set Uncut Kundan Choker with Chandbali Earrings',
    collection: 'Rooh Bridal Couture',
    category: 'Jewellery',
    occasions: ['Phera', 'Anand Karaj', 'Reception'],
    price: 32500,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: '22k Gold-Plated Brass & Hydro Polki',
    embroidery: 'Clustered Crimson Beads & Shell Pearl Drops',
    colors: [{ name: 'Antique Gold & Maroon', hex: '#8B1A26' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Product_photograph_of_clothing_item_4956d6e5__1__7619d7db.png',
      '/assets/aistudio/jewellery-counter-chandelier-view_fa69729c.webp',
    ],
    alt: 'Royal Maroon bead and pearl drop Kundan Polki bridal choker necklace with matching earrings',
    description:
      'A regal bridal choker featuring luminous teardrop kundan stones fringed with crimson ruby beads and frosted shell pearls, complete with matching earrings.',
    careInstructions: ['Wipe gently with soft dry cloth after wear.', 'Store in velvet-lined Heer jewellery case.'],
    deliveryNote: 'Ready to ship in 24–48 hours.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-bl-01', 'heer-ck-01'],
  },
  {
    id: 'heer-jw-02',
    slug: 'gulab-rose-quartz-kundan-necklace',
    name: 'Gulab Rose-Quartz & Pearl Kundan Set',
    subtitle: 'Pastel Mehendi & Engagement Bridal Necklace Set',
    collection: 'Love in Bloom',
    category: 'Jewellery',
    occasions: ['Engagement', 'Haldi & Mehendi', 'Sangeet'],
    price: 26500,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: '22k Gold-Plated Brass & Natural Rose Quartz',
    embroidery: 'Mint Meenakari Beads & Freshwater Pearls',
    colors: [{ name: 'Rose Blush & Mint', hex: '#E3A4AE' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Product_photograph_of_clothing_item_02033ad8__1__db6ebc5c.png',
      '/assets/aistudio/jewellery-counter-green-chairs_0441cee5.webp',
    ],
    alt: 'Rose quartz pink stone and pearl Kundan necklace with long drop earrings',
    description:
      'Delicate geometric kundan motifs softened by blush rose-quartz drops, mint beads, and warm baroque pearls—tailor-made for pastel lehengas and cocktail gowns.',
    careInstructions: ['Keep away from water and perfumes.', 'Store individually in velvet pouch.'],
    deliveryNote: 'Ready to ship in 24–48 hours.',
    videoConsultationAvailable: true,
    featured: false,
    completeTheLookIds: ['heer-bl-03', 'heer-cg-01'],
  },
  {
    id: 'heer-jw-03',
    slug: 'ruby-chand-kundan-bridal-jhumkas',
    name: 'Ruby Chand Kundan Bridal Jhumkas',
    subtitle: 'Carved Dome Jhumkas with Pearl Ghungroo Clusters',
    collection: 'Heer Heritage',
    category: 'Jewellery',
    occasions: ['Sangeet', 'Phera', 'Reception'],
    price: 11800,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Antique Gold-Toned Alloy & Ruby Glass Kundan',
    embroidery: 'Hand-Strung Pearl Clusters',
    colors: [{ name: 'Ruby Pink & Antique Gold', hex: '#C63D67' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Product_photograph_on_green_back__47354519__1__29b251d2.png',
      '/assets/aistudio/jewellery-and-potli-bag-wall_cf2b3f24.webp',
    ],
    alt: 'Ruby pink kundan floral stud bridal jhumkas with gold domes and pearl drops',
    description:
      'Statement floral kundan studs suspending intricately pierced golden domes finished with luminous pearl clusters.',
    careInstructions: ['Store in airtight velvet box.'],
    deliveryNote: 'Ready to ship in 24–48 hours.',
    videoConsultationAvailable: true,
    featured: false,
  },
  {
    id: 'heer-jw-04',
    slug: 'three-tier-shahi-pearl-jhumkas',
    name: 'Shahi Three-Tier Pearl Bridal Jhumkas',
    subtitle: 'Cascading Mughal Dome Earrings',
    collection: 'Noor Nights',
    category: 'Jewellery',
    occasions: ['Sangeet', 'Reception', 'Cocktail'],
    price: 14500,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Antique Gold-Plated Brass & Pearls',
    embroidery: 'Triple-Tier Filigree & Polki Crystals',
    colors: [{ name: 'Antique Gold & Ivory', hex: '#C9A24B' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Ghost_mannequin_product_photography_0ded0863__1__23061d67.png',
      '/assets/aistudio/Ghost_mannequin_product_photography_0ded0863__2__23061d67.png',
    ],
    alt: 'Three-tier cascading antique gold and pearl Mughal bridal jhumkas',
    description:
      'Three tiered filigree domes drenched in delicate pearl drops that dance gracefully with every step.',
    careInstructions: ['Store flat in cushioned jewellery case.'],
    deliveryNote: 'Ready to ship in 24–48 hours.',
    videoConsultationAvailable: true,
    featured: false,
  },
  {
    id: 'heer-ck-01',
    slug: 'gold-pearl-waterfall-bridal-kaleere',
    name: 'Suhag Gold & Pearl Waterfall Kaleere',
    subtitle: 'Hand-Strung Punjabi Bridal Kaleere Pair',
    collection: 'Heer Heritage',
    category: 'Chooda & Kaleere',
    occasions: ['Phera', 'Anand Karaj', 'Trousseau'],
    price: 9800,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: '22k Gold-Plated Filigree & Ivory Pearls',
    embroidery: 'Triple-Umbrella Cascading Leaf Charms',
    colors: [{ name: 'Antique Gold & Pearl', hex: '#D4AC4E' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Product_photograph_on_green_back__45e828cb__1__366bd811.png',
      '/assets/aistudio/bangles-wall-display-counter_e5e46fe5.webp',
    ],
    alt: 'Handcrafted Punjabi bridal gold and pearl cascading waterfall kaleere',
    description:
      'A signature Jalandhar bridal favourite: tiered golden umbrellas dripping with fine pearl strands and embossed gold peepal leaves.',
    careInstructions: ['Hang gently or store flat in custom bubble wrap after ceremony.'],
    deliveryNote: 'Ready to ship in 24 hours. Complimentary red dori tying included.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-ck-03', 'heer-bl-01'],
  },
  {
    id: 'heer-ck-02',
    slug: 'chandni-silver-sheesha-bridal-kaleere',
    name: 'Chandni Silver Mirror-Leaf Kaleere',
    subtitle: 'Heirloom Silver-Toned Bridal Kaleere for Pastel & Silver Brides',
    collection: 'Noor Nights',
    category: 'Chooda & Kaleere',
    occasions: ['Anand Karaj', 'Phera', 'Trousseau'],
    price: 11200,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Rhodium-Plated Brass & Mirror Crystals',
    embroidery: 'Multi-Dome Silver Leaf & Sheesha Drops',
    colors: [{ name: 'Moonlit Silver', hex: '#D6D7DB' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Photographing_product_against_gr__d4a67cbc__1__39c54333.png',
      '/assets/aistudio/E-commerce_product_photograph_of__97730b1b__1__f3405425.png',
    ],
    alt: 'Silver mirror-leaf heirloom Punjabi bridal kaleere with crystal dome detail',
    description:
      'Crafted for modern pastel, pink, and silver-tilla brides—luminous silver filigree umbrellas shimmering with delicate mirror leaves.',
    careInstructions: ['Store in dry velvet pouch.'],
    deliveryNote: 'Ready to ship in 24–48 hours.',
    videoConsultationAvailable: true,
    featured: false,
  },
  {
    id: 'heer-ck-03',
    slug: 'bespoke-name-bridal-chooda-kangan',
    name: 'Bespoke Couple-Name Bridal Chooda Set',
    subtitle: 'Customisable Crystal-Studded Punjabi Chooda & Kada',
    collection: 'Heer Heritage',
    category: 'Chooda & Kaleere',
    occasions: ['Phera', 'Anand Karaj', 'Trousseau'],
    price: 12500,
    availability: 'Made to Order',
    leadTimeWeeks: 2,
    fabric: 'Fine Seep & Austrian Crystal Setting',
    embroidery: 'Custom Ruby-Crystal Couple Name Engraving',
    colors: [
      { name: 'Bridal Red & Gold', hex: '#9E1420' },
      { name: 'Maroon & Champagne', hex: '#5A0F1E' },
    ],
    sizes: ['2.2', '2.4', '2.6', '2.8', 'Custom Size'],
    images: [
      '/assets/aistudio/E-commerce_product_photograph_of__8bbf1be0__1__768293b0.png',
      '/assets/aistudio/bangles-and-jewellery-aisle_0f41ee19.webp',
    ],
    alt: 'Custom name crystal-studded gold bridal chooda kada bangle crafted at Heer Jalandhar',
    description:
      'Personalise your bridal chooda with your partner’s name hand-set in ruby and white Austrian crystals. Crafted to your exact bangle size at our famous Jalandhar Chooda Gallery.',
    careInstructions: ['Avoid soaps and harsh chemicals for lasting sparkle.'],
    deliveryNote: 'Custom name setting takes 7–10 business days.',
    videoConsultationAvailable: true,
    featured: true,
    completeTheLookIds: ['heer-ck-01', 'heer-bl-04'],
  },
  {
    id: 'heer-tr-01',
    slug: 'shagun-zardozi-velvet-trousseau-kalash',
    name: 'Shagun Velvet & Zardozi Bridal Kalash',
    subtitle: 'Handcrafted Punjabi Wedding Trousseau & Ritual Vessel',
    collection: 'Heer Heritage',
    category: 'Trousseau',
    occasions: ['Trousseau', 'Haldi & Mehendi'],
    price: 6800,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Brocade Velvet & Cowrie Shell Detailing',
    embroidery: 'Gota Fringe, Pearl Lace & Gold Zari',
    colors: [{ name: 'Crimson & Antique Gold', hex: '#8F131F' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Product_photography_on_green_bac__081ba148__1__9578f3ff.png',
      '/assets/aistudio/accessories-gift-box-shelves_67b0a353.webp',
    ],
    alt: 'Crimson velvet and gold zardozi Punjabi bridal shagun kalash decorated with pearls and shells',
    description:
      'Traditional Punjabi shagun kalash wrapped in brocade crimson velvet, finished with pearl torans, cowrie flowers, and gold gota lace for wedding gifting and rituals.',
    careInstructions: ['Dust gently with a dry cloth.'],
    deliveryNote: 'Ready to ship in 2 days; bulk wedding gifting sets available.',
    videoConsultationAvailable: true,
    featured: false,
  },
  {
    id: 'heer-tr-02',
    slug: 'punjabi-gota-patti-bridal-pakhi',
    name: 'Artisanal Punjabi Gota Patti Wedding Pakhi',
    subtitle: 'Handwoven Ritual Fan for Jaggo, Mehendi & Maiyan',
    collection: 'Heer Heritage',
    category: 'Trousseau',
    occasions: ['Haldi & Mehendi', 'Trousseau'],
    price: 3800,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Silk Ribbon & Hand-Braided Cane',
    embroidery: 'Multicolour Gota Patti, Sequins & Resham Fringe',
    colors: [{ name: 'Festive Multi & Gold', hex: '#D49A2A' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/Product_photography_on_green_screen_ea8960fa__1__af5ac987.png',
      '/assets/aistudio/accessories-gift-box-shelves_67b0a353.webp',
    ],
    alt: 'Handcrafted colourful Punjabi wedding pakhi fan embellished with gold sequins and gota patti',
    description:
      'A joyful heirloom keepsake for Jaggo nights, Maiyan rituals, and bridal portraits—hand-embellished with rani pink, marigold, and emerald gota ribbons.',
    careInstructions: ['Store flat in dry box.'],
    deliveryNote: 'Ready to ship in 24 hours.',
    videoConsultationAvailable: false,
    featured: false,
  },
  {
    id: 'heer-tr-03',
    slug: 'traditional-punjabi-chhajj-ritual-tray',
    name: 'Traditional Punjabi Chhajj Ritual Basket',
    subtitle: 'Gota-Trimmed Reed Chhajj for Jaggo & Shagun Packing',
    collection: 'Heer Heritage',
    category: 'Trousseau',
    occasions: ['Haldi & Mehendi', 'Trousseau'],
    price: 4200,
    availability: 'Ready to Ship',
    leadTimeWeeks: 1,
    fabric: 'Natural Woven Reed & Phulkari Medallion',
    embroidery: 'Gold Sequin Kiran & Rani Silk Tassels',
    colors: [{ name: 'Natural Reed & Festive Pink', hex: '#D1AA68' }],
    sizes: ['Free Size'],
    images: [
      '/assets/aistudio/E-commerce_product_ghost_mannequ__9b72906f__1__8348c5ac.png',
      '/assets/aistudio/accessories-gift-box-shelves_67b0a353.webp',
    ],
    alt: 'Traditional Punjabi woven reed Chhajj adorned with Phulkari embroidery and gold gota',
    description:
      'Essential for Punjabi wedding rituals—handwoven reed chhajj accented with a central Phulkari diamond medallion and shimmering gold sequin borders.',
    careInstructions: ['Keep dry.'],
    deliveryNote: 'Ready to ship in 24 hours.',
    videoConsultationAvailable: false,
    featured: false,
  },
];

export const CUSTOMISER_OPTIONS: CustomiserOption[] = [
  {
    id: 'cust-maroon-velvet',
    silhouette: 'Bridal Lehenga',
    colorName: 'Royal Maroon Velvet',
    colorHex: '#5A0F1E',
    embroidery: 'Royal Zardozi & Dabka',
    cutoutImage: '/assets/aistudio/Model_posing_for_fashion_catalogue_397f6377__1__f6740feb.png',
    editorialImage: '/assets/aistudio/bride-maroon-pink-lehenga-garden_de2eb26c.webp',
    basePrice: 168000,
    artisanWeeks: 6,
    fabricNote: '9000 Micro-Silk Velvet with Double Veil',
  },
  {
    id: 'cust-sindoori-red',
    silhouette: 'Bridal Lehenga',
    colorName: 'Sindoori Crimson',
    colorHex: '#A61720',
    embroidery: 'Baraat & Peacock Motif',
    cutoutImage: '/assets/aistudio/Fashion_retoucher_editing_catalo__2bc5933d__1__c4fb748e.png',
    editorialImage: '/assets/aistudio/bride-red-embroidered-lehenga-hall-portrait_45912ec8.webp',
    basePrice: 175000,
    artisanWeeks: 6,
    fabricNote: 'Pure Mulberry Raw Silk · 24-Kali Flare',
  },
  {
    id: 'cust-rani-pink',
    silhouette: 'Bridal Lehenga',
    colorName: 'Gulabi Rani Pink',
    colorHex: '#C2275C',
    embroidery: 'Marodi & Gotapatti',
    cutoutImage: '/assets/aistudio/Retouching_fashion_catalogue_image_e7363f0c__1__f221f2b5.png',
    editorialImage: '/assets/aistudio/bride-pink-lehenga-twirl-with-groom_2a9a76bc.webp',
    basePrice: 135000,
    artisanWeeks: 5,
    fabricNote: 'Pure Raw Silk & Sheer Organza Odhani',
  },
  {
    id: 'cust-deep-wine',
    silhouette: 'Bridal Lehenga',
    colorName: 'Deep Wine Double-Skirt',
    colorHex: '#4C0D1A',
    embroidery: 'Royal Zardozi & Dabka',
    cutoutImage: '/assets/aistudio/Model_posing_for_fashion_catalogue_1647bca1__1__cc81e67b.png',
    editorialImage: '/assets/aistudio/bride-red-lehenga-garden-standing_fb1e7275.webp',
    basePrice: 192000,
    artisanWeeks: 7,
    fabricNote: 'Layered Anarkali-Over-Lehenga Silk Velvet',
  },
  {
    id: 'cust-champagne-gown',
    silhouette: 'Reception Gown',
    colorName: 'Champagne Stardust',
    colorHex: '#C8B494',
    embroidery: 'Crystal & Feather Couture',
    cutoutImage: '/assets/aistudio/Retouching_fashion_catalogue_image_75b65cc0__1__245d1042.png',
    editorialImage: '/assets/aistudio/bride-champagne-sequin-gown-feather-cape_71cd0106.webp',
    basePrice: 88000,
    artisanWeeks: 4,
    fabricNote: 'French Tulle & Detachable Feather Cape',
  },
  {
    id: 'cust-punjabi-sharara',
    silhouette: 'Punjabi Sharara',
    colorName: 'Heritage Crimson Silk',
    colorHex: '#8E1719',
    embroidery: 'Royal Zardozi & Dabka',
    cutoutImage: '/assets/aistudio/Retouching_catalogue_fashion_image_a6aa9cf9__1__4d0dfdb5.png',
    editorialImage: '/assets/aistudio/bride-red-closeup-chooda-and-maang-tikka_5f14cf52.webp',
    basePrice: 92000,
    artisanWeeks: 4,
    fabricNote: 'Pure Crêpe Silk Kurti & Flared Sharara',
  },
  {
    id: 'cust-noir-sangeet',
    silhouette: 'Sangeet Lehenga',
    colorName: 'Obsidian & Crimson Split',
    colorHex: '#251014',
    embroidery: 'Marodi & Gotapatti',
    cutoutImage: '/assets/aistudio/Fashion_retoucher_editing_catalo__8d8e77b2__1__41ad42ad.png',
    editorialImage: '/assets/aistudio/bride-dusty-pink-embroidered-lehenga-banquet_9ee736c8.webp',
    basePrice: 76000,
    artisanWeeks: 4,
    fabricNote: 'Raw Silk Dual-Tone with Matching Clutches',
  },
  {
    id: 'cust-mehendi-floral',
    silhouette: 'Mehendi Lehenga',
    colorName: 'Blossom Rose & Emerald',
    colorHex: '#E88DA4',
    embroidery: 'Floral Resham & Mirror',
    cutoutImage: '/assets/aistudio/Fashion_retoucher_editing_catalo__fa22abe1__1__103ff539.png',
    editorialImage: '/assets/aistudio/bride-hot-pink-lehenga-hill-venue_21cd176c.webp',
    basePrice: 52000,
    artisanWeeks: 3,
    fabricNote: 'Pure Chanderi Silk with Emerald Kiran Lace',
  },
];

export const GROOM_FAMILY_SPLITS = [
  {
    id: 'sherwani',
    title: 'Groom Sherwanis',
    subtitle: 'Ivory raw silk, velvet doshalas & coordinated turbans',
    image: '/assets/aistudio/couple-red-lehenga-white-sherwani-turban_0a5e55b0.webp',
    link: '/collections?category=Groom+Wear',
  },
  {
    id: 'bridesmaids',
    title: 'Bridesmaids & Sisters',
    subtitle: 'Twirl-ready floral lehengas, pastel shararas & mirror cholis',
    image: '/assets/aistudio/bride-hot-pink-lehenga-hill-venue_21cd176c.webp',
    link: '/collections?occasion=Sangeet',
  },
  {
    id: 'mother-of-bride',
    title: 'Mother of the Bride',
    subtitle: 'Handloom Banarasi sarees, heirloom suits & antique kundan',
    image: '/assets/aistudio/saree-and-suit-section_f88dbaaa.webp',
    link: '/collections?category=Saree+%26+Suit',
  },
  {
    id: 'family-guests',
    title: 'Wedding Guests & Trousseau',
    subtitle: 'Coordinated couple looks, Phulkari odhanis & shagun gifting',
    image: '/assets/aistudio/couple-cream-gold-sherwani-lehenga-flower-wall_1936bbcb.webp',
    link: '/collections?occasion=Trousseau',
  },
];

export const LOVE_STORIES: LoveStory[] = [
  {
    id: 'story-harleen',
    brideName: 'Harleen Kaur',
    groomName: 'Gurpreet Singh',
    city: 'Jalandhar & Toronto',
    ceremony: 'Anand Karaj · Winter 2025',
    outfitWorn: 'Maharani Baraat Sindoori Lehenga & Ivory Sherwani',
    quote:
      'From our very first video call from Toronto to stepping into the Mughal-arch trial room in Jalandhar, Heer made every single fitting feel like poetry.',
    fullStory:
      'Harleen discovered HEER – The Wedding Store over a live WhatsApp video appointment four months before her wedding. When she flew into Punjab, her custom 24-kali sindoori lehenga, Gurpreet’s coordinated ivory sherwani, her custom-name chooda, and her pearl kaleere were waiting in the private bridal suite.',
    image: '/assets/aistudio/couple-red-lehenga-white-sherwani-turban_0a5e55b0.webp',
    secondaryImage: '/assets/aistudio/bride-red-lehenga-with-kaleere-banquet-lawn_0937cffb.webp',
  },
  {
    id: 'story-simran',
    brideName: 'Simranjeet Gill',
    groomName: 'Aarav Khanna',
    city: 'Chandigarh & London',
    ceremony: 'Sangeet & Day Anand Karaj',
    outfitWorn: 'Gulabi Jharokha Rani Pink Lehenga',
    quote:
      'I wanted a lehenga I could dance in without feeling weighed down. The moment I twirled in that rani pink flare, my mother had tears in her eyes.',
    fullStory:
      'Styled across two floors of our Naaz Shopping Complex atelier, Simranjeet paired her Gulabi Jharokha lehenga with handcrafted golden kaleere and rose-quartz kundan jewellery—bringing effortless joy to her sunlit courtyard celebration.',
    image: '/assets/aistudio/bride-pink-lehenga-twirl-with-groom_2a9a76bc.webp',
    secondaryImage: '/assets/aistudio/bride-red-lehenga-kaleere-chooda-portrait_5f9bf546.webp',
  },
  {
    id: 'story-meher',
    brideName: 'Meher Bains',
    groomName: 'Kabir Ahluwalia',
    city: 'Amritsar & Vancouver',
    ceremony: 'Grand Reception & Cocktail',
    outfitWorn: 'Noor Champagne Feather-Cape Gown & Heritage Sharara',
    quote:
      'We dressed both families—seventeen outfits from bridal couture to shagun kalash—all under one warm roof at Heer Jalandhar.',
    fullStory:
      'Meher chose an heirloom Punjabi crimson sharara for her morning rituals and switched into the luminous Noor Champagne Feather-Cape Gown for her evening reception, complete with bespoke alterations finished 48 hours after landing in Punjab.',
    image: '/assets/aistudio/bride-champagne-sequin-gown-feather-cape_71cd0106.webp',
    secondaryImage: '/assets/aistudio/bride-red-closeup-chooda-and-maang-tikka_5f14cf52.webp',
  },
  {
    id: 'story-navneet',
    brideName: 'Navneet Sandhu',
    groomName: 'Rohan Malhotra',
    city: 'Ludhiana',
    ceremony: 'Royal Palace Pheras',
    outfitWorn: 'Kesaria Rust Terracotta Lehenga',
    quote:
      'Every artisan detail on my rust lehenga and custom kaleere looked even richer under natural garden light. Truly Punjab’s finest bridal house.',
    fullStory:
      'Seeking an unconventional warm bridal palette for her afternoon garden pheras, Navneet worked directly with our senior bridal stylists to pair rust silk embroidery with cascading ivory pearl kaleere.',
    image: '/assets/aistudio/bride-rust-orange-lehenga-kaleere-garden_157cad96.webp',
    secondaryImage: '/assets/aistudio/couple-pink-lehenga-grey-suit-stage_fd5f987d.webp',
  },
];

export const UGC_HEER_BRIDES = [
  {
    id: 'ugc-1',
    handle: '@harleen.weddings',
    caption: 'Baraat motifs & golden kaleere',
    image: '/assets/aistudio/bride-red-lehenga-golden-kaleere-lawn_0dd30cdc.webp',
  },
  {
    id: 'ugc-2',
    handle: '@simran.diaries',
    caption: 'Chooda, nath & heirloom crimson',
    image: '/assets/aistudio/bride-red-closeup-chooda-and-maang-tikka_5f14cf52.webp',
  },
  {
    id: 'ugc-3',
    handle: '@meher.couture',
    caption: 'Grand hall sindoori portrait',
    image: '/assets/aistudio/bride-red-embroidered-lehenga-hall-portrait_45912ec8.webp',
  },
  {
    id: 'ugc-4',
    handle: '@ananya.hills',
    caption: 'Destination wedding in rani brocade',
    image: '/assets/aistudio/bride-hot-pink-lehenga-hill-venue_21cd176c.webp',
  },
  {
    id: 'ugc-5',
    handle: '@jaspreet.k',
    caption: 'Wine-maroon velvet in the gardens',
    image: '/assets/aistudio/bride-maroon-pink-lehenga-garden_de2eb26c.webp',
  },
  {
    id: 'ugc-6',
    handle: '@rohan.navneet',
    caption: 'Ivory gold floral-wall reception',
    image: '/assets/aistudio/couple-cream-gold-sherwani-lehenga-flower-wall_1936bbcb.webp',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    slug: 'how-to-choose-your-bridal-lehenga',
    category: 'Bridal Atelier Guide',
    readTime: '5 min read',
    date: 'November 2026',
    title: 'How to Choose a Bridal Lehenga That Photographs Like an Heirloom',
    excerpt:
      'From balancing double-dupatta weight for a morning Anand Karaj to choosing between matte antique dabka and luminous silver tilla under banquet lights.',
    image: '/assets/aistudio/red-lehenga-heritage-motif-embroidery-detail_8feca726.webp',
    body: [
      'A truly great bridal lehenga is judged not just by how it shimmers on a mannequin, but by how effortlessly it moves when you take seven vows around the sacred fire or walk down the aisle of a sunlit gurdwara.',
      'Begin with your ceremony hour. Daytime Anand Karaj ceremonies reward pure raw silk, gulabi pink, terracotta rust, and fine silver-gold tilla that catch natural daylight without harsh glare. Evening pheras and chandelier-lit banquets come alive in 9000 micro-velvet, deep royal maroon, and sculpted antique zardozi.',
      'Always test your double-dupatta balance during your trial. At our Jalandhar atelier, our master drapers pin both the structured shoulder pleats and the feather-light head veil so you feel regal, poised, and completely at ease for eight hours straight.',
    ],
  },
  {
    id: 'art-2',
    slug: 'punjabi-bridal-trousseau-checklist',
    category: 'Heritage & Rituals',
    readTime: '4 min read',
    date: 'October 2026',
    title: 'The Modern Punjabi Bride’s Complete Trousseau, Chooda & Kaleera Edit',
    excerpt:
      'Curating custom-name choodas, pearl waterfall kaleere, authentic Patiala Phulkari baghs, and ceremonial shagun packing without last-minute rush.',
    image: '/assets/aistudio/bangles-wall-display-counter_e5e46fe5.webp',
    body: [
      'Long before the wedding week begins, the joy of a Punjabi home lives in the trousseau room—unfolding hand-darned Phulkari odhanis, selecting the bride’s red-and-ivory seep chooda, and tying delicate gold kaleere.',
      'Book your custom couple-name chooda at least three weeks prior to the wedding so each Austrian crystal can be hand-set to your exact wrist gauge (2.2 to 2.8). Pair warm gold kaleere with sindoori and maroon silks, or choose silver mirror-leaf kaleere for pastel and champagne silhouettes.',
      'Do not overlook the ritual accents: a zardozi velvet kalash, woven reed chhajj for Jaggo, and handcrafted gota pakhi fans turn candid family photographs into treasured keepsakes.',
    ],
  },
  {
    id: 'art-3',
    slug: 'nri-diaspora-video-shopping-guide',
    category: 'Diaspora Concierge',
    readTime: '3 min read',
    date: 'September 2026',
    title: 'Shopping Your Indian Wedding from London, Toronto or New York via Live Video',
    excerpt:
      'How our brides across the UK, Canada, USA and Australia book private Jalandhar atelier video sessions and receive custom-fitted couture right to their doorstep.',
    image: '/assets/aistudio/entrance-lobby-bridal-lehenga-display_e9763fa8.webp',
    body: [
      'Distance should never stand between a bride and authentic Punjabi craftsmanship. Every week, our Jalandhar stylists host private one-on-one WhatsApp and Zoom video appointments directly from our Naaz Shopping Complex showroom.',
      'During your 45-minute session, stylists drape shortlisted lehengas, sarees, and sherwanis in natural and warm chandelier light, show macro embroidery close-ups, and match your jewellery and chooda simultaneously.',
      'Once finalised, we guide you through a live 10-minute measurement session, share progress photos straight from our embroidery karigars, and ship worldwide via insured DHL Express in heirloom garment boxes.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Customisation',
    question: 'Can I customise the colour, neckline, sleeve length, or dupatta of any lehenga?',
    answer:
      'Yes. Every Made-to-Order couture ensemble at HEER – The Wedding Store can be personalised in colour shade, blouse neckline, sleeve length, skirt flare (kali count), and double-dupatta weight. You may even weave your initials or wedding date subtly into the bridal veil border.',
  },
  {
    id: 'faq-2',
    category: 'Video Shopping',
    question: 'How does Live Video Shopping from your Jalandhar flagship work?',
    answer:
      'Reserve a complimentary 45-minute private slot via WhatsApp or Zoom. A dedicated senior bridal stylist walks you through our showroom live—draping shortlisted outfits, zooming into zardozi and fabric textures, and coordinating groom wear, chooda, kaleere, and jewellery in one seamless session.',
  },
  {
    id: 'faq-3',
    category: 'Delivery & Timelines',
    question: 'How far in advance should I order my bridal lehenga, and do you ship internationally?',
    answer:
      'For bespoke Made-to-Order bridal lehengas, we recommend 6 to 8 weeks. We also maintain an extensive Ready-to-Ship edit that dispatches within 2–5 business days with custom alterations. We offer complimentary insured shipping across India above ₹25,000 and insured DHL Express shipping to the UK, Canada, USA, Australia, and UAE.',
  },
  {
    id: 'faq-4',
    category: 'Fittings & Alterations',
    question: 'What if I am flying into Punjab shortly before my wedding for trials?',
    answer:
      'We welcome hundreds of NRI and outstation brides each season. Your ensemble is hand-crafted ahead of your arrival using guided virtual measurements, and our master tailors at Naaz Shopping Complex complete your final in-person trial and steaming within 24–48 hours of landing.',
  },
  {
    id: 'faq-5',
    category: 'Fabrics & Authenticity',
    question: 'What fabrics and embroidery techniques are used in HEER couture?',
    answer:
      'We work with pure mulberry raw silk, 9000 micro-silk velvet, pure Banarasi brocade, French tulle, chanderi, and pure crêpe silk. Our pieces feature hand-worked antique zardozi, dabka, marodi, gota patti, silver tilla, resham, and authentic Patiala Phulkari.',
  },
  {
    id: 'faq-6',
    category: 'Returns & Exchanges',
    question: 'What is your alteration and exchange policy?',
    answer:
      'Complimentary master alterations are included on all bridal and groom outfits. Ready-to-Ship accessories and unstitched ensembles may be exchanged within 7 days in unworn condition with tags intact. Bespoke Made-to-Order couture is tailored exclusively to your measurements and includes complimentary fit perfection.',
  },
];

export const ATELIER_SPACES: ShowroomSpace[] = [
  {
    id: 'space-lobby',
    title: 'The Mughal Arch Bridal Sanctuary',
    floor: 'Flagship Entrance · Shop No. 13',
    caption: 'Scalloped jharokha arches, warm chandeliers, and curated bridal-groom couple showcases.',
    image: '/assets/aistudio/entrance-lobby-bridal-lehenga-display_e9763fa8.webp',
  },
  {
    id: 'space-bridal-salon',
    title: 'The Couture Lehenga Salon',
    floor: 'Bridal Couture Wing',
    caption: 'Private consultation tables framed by handcrafted brass jaali screens and trial suites.',
    image: '/assets/aistudio/bridal-lehenga-section-orange-chairs_67310e7c.webp',
  },
  {
    id: 'space-chooda',
    title: 'The Chooda & Kaleera Gallery',
    floor: 'Jewellery & Bridal Adornment Wing',
    caption: 'Jalandhar’s most loved wall of bespoke bridal choodas, kundan polki sets, and waterfall kaleere.',
    image: '/assets/aistudio/bangles-wall-display-counter_e5e46fe5.webp',
  },
  {
    id: 'space-jewellery',
    title: 'The Chandelier Jewellery Salon',
    floor: 'Fine Adornment Counter',
    caption: 'Emerald velvet seating for unhurried matching of Polki chokers, matha pattis, and jhumkas.',
    image: '/assets/aistudio/jewellery-counter-chandelier-view_fa69729c.webp',
  },
  {
    id: 'space-gaddi',
    title: 'The Traditional Punjabi Gaddi Suite',
    floor: 'Family Trousseau & Silk Wing',
    caption: 'Plush royal maroon velvet gaddi seating for entire families to explore sarees, suits, and bridal silks together.',
    image: '/assets/aistudio/fabric-section-maroon-seating_1fe7f69b.webp',
  },
  {
    id: 'space-trousseau',
    title: 'Sarees, Suits & Shagun Packing',
    floor: 'Trousseau & Gifting Gallery',
    caption: 'Everything from mother-of-the-bride sarees to velvet shagun trunks, pakhi fans, and ritual baskets.',
    image: '/assets/aistudio/saree-and-suit-section_f88dbaaa.webp',
  },
];
