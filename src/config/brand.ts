/**
 * HEER – The Wedding Store
 * Centralized Brand, Theme & Content Configuration
 * Edit store details, copy, colours, WhatsApp number, and social links here.
 */

export const BRAND_CONFIG = {
  name: 'HEER',
  fullName: 'HEER – The Wedding Store',
  punjabiName: 'ਹੀਰ',
  tagline: 'Where Every Vow Finds Its Verse.',
  heroHeadline: {
    line1: 'Your Love Story,',
    line2Italic: 'Dressed in',
    line2Roman: 'Legacy.',
  },
  microcopy: {
    trousseau: 'Your trousseau, thoughtfully curated.',
    entrance: 'Because your story deserves a grand entrance.',
    notFound: "This path has no lehenga. Let's find your way back.",
    announcement:
      'Complimentary Insured Pan-India Shipping above ₹25,000  ·  Live Video Shopping from Jalandhar Atelier  ·  24×7 Bridal Concierge on WhatsApp',
  },
  logo: {
    image: '/assets/aistudio/Request_logo_in_PNG_format_d3fa3f5b__1__be9dd045.png',
    alt: 'HEER – The Wedding Store Official Crest',
  },
  store: {
    city: 'Jalandhar, Punjab',
    flagshipName: 'HEER – The Wedding Store, Jalandhar Flagship',
    addressLine1: 'Shop No. 13, Naaz Shopping Complex, Brandrath Road',
    addressLine2: 'Near Civil Hospital Street, Jyoti Chowk, Ali Mohalla, Jalandhar, Punjab 144001',
    fullAddress:
      'Shop No. 13, Naaz Shopping Complex, Brandrath Road, near Civil Hospital Street, Jyoti Chowk, Ali Mohalla, Jalandhar, Punjab 144001',
    gstin: '03AAQFH0639C1ZQ',
    phoneDisplay: '+91 93761 23023',
    phoneRaw: '919376123023',
    secondaryPhoneDisplay: '+91 90792 90206',
    whatsappNumber: '919376123023',
    email: 'concierge@heertheweddingstore.in',
    instagramHandle: '@heertheweddingstore',
    instagramUrl: 'https://www.instagram.com/heertheweddingstore',
    googleMapsQuery: 'Heer+The+Wedding+Store+Naaz+Shopping+Complex+Jyoti+Chowk+Jalandhar+Punjab',
    hours: [
      { days: 'Tuesday – Sunday', time: '10:15 AM – 8:30 PM' },
      { days: 'Monday', time: '11:00 AM – 6:30 PM' },
    ],
    rating: {
      score: '4.7',
      reviewsCount: '420+',
      caption: 'Trusted by Brides Across Punjab, Delhi, UK, Canada & USA',
    },
  },
  commerce: {
    currencySymbol: '₹',
    currencyCode: 'INR',
    freeShippingThreshold: 25000,
    standardShippingFee: 1500,
    internationalShippingNote: 'Insured DHL Express delivery to UK, Canada, USA, Australia & UAE in 7–10 business days.',
  },
  palette: {
    ivorySilk: '#FBF6EE',
    champagne: '#EADBC0',
    antiqueGold: '#C9A24B',
    softGold: '#E6C979',
    royalMaroon: '#5A0F1E',
    deepBurgundy: '#3B0A14',
    roseBlush: '#E8C9C1',
    inkBlack: '#1A0F12',
  },
  fonts: {
    display: 'Cormorant Garamond',
    script: 'Pinyon Script',
    body: 'Jost',
  },
  trustItems: [
    {
      id: 'brides',
      title: '10,000+ Brides Styled',
      subtitle: 'Across India & the Global Diaspora',
    },
    {
      id: 'video',
      title: 'Live Video Shopping',
      subtitle: 'Private 1-on-1 Jalandhar Atelier Walkthrough',
    },
    {
      id: 'craft',
      title: 'Handcrafted Couture',
      subtitle: 'Heirloom Zardozi, Dabka & Gota Patti',
    },
    {
      id: 'shipping',
      title: 'Free Insured Shipping',
      subtitle: 'Pan-India & Worldwide DHL Express',
    },
    {
      id: 'fitting',
      title: 'Bespoke Tailoring',
      subtitle: 'Custom Measurements & Master Alterations',
    },
  ],
  marqueeItems: [
    'Handcrafted with love in Jalandhar',
    'Made to measure couture',
    'Worldwide diaspora shipping',
    'Private video consultations',
    'Heirloom bridal chooda & kaleere',
    'Royal Punjabi craftsmanship',
  ],
  craftStats: [
    { value: 10000, suffix: '+', label: 'Brides & Families Styled' },
    { value: 25, suffix: '+', label: 'Years of Bridal Heritage' },
    { value: 200, suffix: '+', label: 'Master Karigars & Artisans' },
  ],
} as const;
