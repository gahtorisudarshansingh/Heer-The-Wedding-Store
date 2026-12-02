export type ProductCategory =
  | 'Bridal Lehenga'
  | 'Couture Gown'
  | 'Saree & Suit'
  | 'Groom Wear'
  | 'Jewellery'
  | 'Chooda & Kaleere'
  | 'Trousseau';

export type OccasionTag =
  | 'Phera'
  | 'Anand Karaj'
  | 'Engagement'
  | 'Sangeet'
  | 'Cocktail'
  | 'Haldi & Mehendi'
  | 'Reception'
  | 'Trousseau';

export type AvailabilityType = 'Ready to Ship' | 'Made to Order';

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  collection: string;
  category: ProductCategory;
  occasions: OccasionTag[];
  price: number;
  availability: AvailabilityType;
  leadTimeWeeks: number;
  fabric: string;
  embroidery: string;
  colors: ProductVariant[];
  sizes: string[];
  images: string[];
  alt: string;
  description: string;
  careInstructions: string[];
  deliveryNote: string;
  videoConsultationAvailable: boolean;
  featured?: boolean;
  completeTheLookIds?: string[];
}

export interface ProductFilterState {
  category: string;
  occasion: string;
  color: string;
  fabric: string;
  maxPrice: number;
  size: string;
  readyToShipOnly: boolean;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}

export interface CartItem {
  id: string; // composite productId + size + color
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  customMeasurements?: {
    bust?: string;
    waist?: string;
    hip?: string;
    length?: string;
  };
}

export interface SizeMeasurements {
  bustInches: number;
  waistInches: number;
  hipInches: number;
  heightInches: number;
}

export interface SizeRecommendation {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Bespoke Custom';
  lehengaLengthInches: number;
  fitNotes: string;
  requiresCustomTailoring: boolean;
}

export interface WeddingTimelineMilestone {
  phase: string;
  timing: string;
  status: 'complete' | 'urgent' | 'upcoming';
  recommendation: string;
}

export interface WeddingCountdownResult {
  daysRemaining: number;
  isPast: boolean;
  urgencyLabel: string;
  milestones: WeddingTimelineMilestone[];
}

export interface PincodeDeliveryEstimate {
  valid: boolean;
  regionLabel: string;
  estimatedDispatchDays: number;
  estimatedDeliveryRange: string;
  note: string;
}

/**
 * Format INR currency using the Indian numbering system (e.g. ₹1,45,000)
 */
export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(rounded);
  return `₹${formatted}`;
}

/**
 * Filter and sort products deterministically
 */
export function filterAndSortProducts(
  products: Product[],
  filters: Partial<ProductFilterState>
): Product[] {
  const {
    category = 'All',
    occasion = 'All',
    color = 'All',
    fabric = 'All',
    maxPrice = 300000,
    size = 'All',
    readyToShipOnly = false,
    searchQuery = '',
    sortBy = 'featured',
  } = filters;

  const query = searchQuery.trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (occasion !== 'All' && !item.occasions.includes(occasion as OccasionTag)) return false;
    if (
      color !== 'All' &&
      !item.colors.some((c) => c.name.toLowerCase().includes(color.toLowerCase()))
    ) {
      return false;
    }
    if (fabric !== 'All' && !item.fabric.toLowerCase().includes(fabric.toLowerCase())) {
      return false;
    }
    if (item.price > maxPrice) return false;
    if (size !== 'All' && !item.sizes.includes(size)) return false;
    if (readyToShipOnly && item.availability !== 'Ready to Ship') return false;
    if (query) {
      const searchable = [
        item.name,
        item.subtitle,
        item.category,
        item.collection,
        item.fabric,
        item.embroidery,
        ...item.occasions,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'newest') {
    sorted.reverse();
  } else {
    sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  return sorted;
}

/**
 * Interactive Indian Bridal Couture Size & Fit Calculator
 */
export function calculateRecommendedSize(m: SizeMeasurements): SizeRecommendation {
  const { bustInches, waistInches, hipInches, heightInches } = m;

  // Standard Indian Couture chart (inches)
  const sizeChart: Array<{
    size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
    maxBust: number;
    maxWaist: number;
    maxHip: number;
  }> = [
    { size: 'XS', maxBust: 32.5, maxWaist: 26, maxHip: 35.5 },
    { size: 'S', maxBust: 34.5, maxWaist: 28, maxHip: 37.5 },
    { size: 'M', maxBust: 36.5, maxWaist: 30, maxHip: 39.5 },
    { size: 'L', maxBust: 38.5, maxWaist: 32, maxHip: 41.5 },
    { size: 'XL', maxBust: 41, maxWaist: 35, maxHip: 44 },
    { size: 'XXL', maxBust: 44, maxWaist: 38, maxHip: 47 },
  ];

  // Lehenga waist-to-floor length heuristic based on height (including 2.5" bridal heel allowance)
  const lehengaLengthInches = Math.max(38, Math.min(46, Math.round(heightInches * 0.655)));

  // Check if measurements span across more than 1 size bracket -> recommend Bespoke Custom
  const bustIdx = sizeChart.findIndex((s) => bustInches <= s.maxBust);
  const waistIdx = sizeChart.findIndex((s) => waistInches <= s.maxWaist);
  const hipIdx = sizeChart.findIndex((s) => hipInches <= s.maxHip);

  if (bustIdx === -1 || waistIdx === -1 || hipIdx === -1) {
    return {
      size: 'Bespoke Custom',
      lehengaLengthInches,
      fitNotes:
        'Our master tailors in Jalandhar will draft an individual paper pattern to your exact blouse, waist, and flare proportions with complimentary final trial.',
      requiresCustomTailoring: true,
    };
  }

  const maxIdx = Math.max(bustIdx, waistIdx, hipIdx);
  const minIdx = Math.min(bustIdx, waistIdx, hipIdx);
  const matched = sizeChart[maxIdx];

  if (maxIdx - minIdx >= 2) {
    return {
      size: matched.size,
      lehengaLengthInches,
      fitNotes: `Your proportions bridge multiple standard frames. We recommend ordering Size ${matched.size} with complimentary blouse & waist dart tailoring at our atelier.`,
      requiresCustomTailoring: true,
    };
  }

  return {
    size: matched.size,
    lehengaLengthInches,
    fitNotes: `Size ${matched.size} offers an effortless sculpted fit with a ${lehengaLengthInches}" lehenga fall (calibrated for 2.5" bridal heels). Minor hem & sleeve finishing is included.`,
    requiresCustomTailoring: false,
  };
}

/**
 * Compute Wedding Countdown & Personalized Bridal Shopping Timeline
 */
export function calculateWeddingCountdown(
  weddingDateIso: string,
  referenceDate: Date = new Date()
): WeddingCountdownResult {
  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const parsed = new Date(`${weddingDateIso}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return {
      daysRemaining: 0,
      isPast: false,
      urgencyLabel: 'Select your wedding date to reveal your bespoke timeline.',
      milestones: [],
    };
  }

  const diffMs = parsed.getTime() - ref.getTime();
  const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (daysRemaining < 0) {
    return {
      daysRemaining: 0,
      isPast: true,
      urgencyLabel: 'Congratulations on your celebration! Explore our trousseau & anniversary edits.',
      milestones: [
        {
          phase: 'Post-Wedding Trousseau',
          timing: 'Available Now',
          status: 'urgent',
          recommendation: 'Discover handloom silk sarees, reception gowns, and family gifting sets.',
        },
      ],
    };
  }

  let urgencyLabel = 'Ideal Couture Window — Full Bespoke Customisation Open';
  if (daysRemaining <= 30) {
    urgencyLabel = 'Express Bridal Window — Curated Ready-to-Ship & Priority Atelier Fittings';
  } else if (daysRemaining <= 75) {
    urgencyLabel = 'Priority Atelier Window — Book Your Bridal Lehenga & Chooda Fitting This Week';
  } else if (daysRemaining <= 150) {
    urgencyLabel = 'Signature Bridal Window — Perfect for Hand-Embroidered Zardozi Orders';
  }

  const milestones: WeddingTimelineMilestone[] = [
    {
      phase: '01 · Bridal Lehenga & Groom Sherwani',
      timing: '4–6 Months Prior',
      status: daysRemaining > 120 ? 'upcoming' : 'urgent',
      recommendation:
        daysRemaining <= 60
          ? 'Book an express atelier trial or live video walkthrough of Ready-to-Ship heirlooms.'
          : 'Reserve your bespoke colour palette, double dupatta drape, and custom zardozi motifs.',
    },
    {
      phase: '02 · Sangeet, Mehendi & Cocktail Couture',
      timing: '2–3 Months Prior',
      status: daysRemaining > 75 ? 'upcoming' : 'urgent',
      recommendation: 'Coordinate family silhouettes, mother-of-bride sarees, and feather-cape gowns.',
    },
    {
      phase: '03 · Bridal Jewellery, Chooda & Kaleere',
      timing: '4–6 Weeks Prior',
      status: daysRemaining > 42 ? 'upcoming' : 'urgent',
      recommendation: 'Match Polki chokers, custom name chooda sets, and pearl waterfall kaleere to your embroidery tone.',
    },
    {
      phase: '04 · Final Trial & Trousseau Packing',
      timing: '10–14 Days Prior',
      status: daysRemaining > 14 ? 'upcoming' : 'urgent',
      recommendation: 'Master fitting at Naaz Shopping Complex, Jalandhar, with traditional Shagun boxes and Phulkari wraps.',
    },
  ];

  return {
    daysRemaining,
    isPast: false,
    urgencyLabel,
    milestones,
  };
}

/**
 * Estimate Delivery & Atelier Pickup by Indian 6-digit Pincode
 */
export function estimateDeliveryByPincode(
  pincode: string,
  availability: AvailabilityType
): PincodeDeliveryEstimate {
  const clean = pincode.trim();
  if (!/^\d{6}$/.test(clean)) {
    return {
      valid: false,
      regionLabel: 'Invalid Pincode',
      estimatedDispatchDays: 0,
      estimatedDeliveryRange: '',
      note: 'Please enter a valid 6-digit Indian pincode (e.g., 144001 for Jalandhar).',
    };
  }

  const baseDays = availability === 'Ready to Ship' ? 2 : 35;

  if (clean.startsWith('144')) {
    return {
      valid: true,
      regionLabel: 'Jalandhar, Punjab',
      estimatedDispatchDays: baseDays,
      estimatedDeliveryRange:
        availability === 'Ready to Ship'
          ? 'Same-day Jalandhar Atelier pickup or 1–2 days insured courier'
          : '5–6 weeks (with complimentary in-store trial at Jyoti Chowk)',
      note: 'Complimentary bridal steaming, garment bag & in-store fitting included.',
    };
  }

  if (clean.startsWith('14') || clean.startsWith('15') || clean.startsWith('16')) {
    return {
      valid: true,
      regionLabel: 'Punjab & Chandigarh Tricity',
      estimatedDispatchDays: baseDays + 1,
      estimatedDeliveryRange:
        availability === 'Ready to Ship' ? '2–3 business days' : '5–6 weeks bespoke dispatch',
      note: 'Insured white-glove courier across Ludhiana, Amritsar, Chandigarh & Patiala.',
    };
  }

  if (
    clean.startsWith('11') ||
    clean.startsWith('12') ||
    clean.startsWith('40') ||
    clean.startsWith('56')
  ) {
    return {
      valid: true,
      regionLabel: 'Metro India (Delhi NCR / Mumbai / Bengaluru)',
      estimatedDispatchDays: baseDays + 2,
      estimatedDeliveryRange:
        availability === 'Ready to Ship' ? '3–5 business days' : '6–7 weeks bespoke dispatch',
      note: 'Complimentary insured air delivery in signature Heer preservation box.',
    };
  }

  return {
    valid: true,
    regionLabel: 'Pan-India Insured Delivery',
    estimatedDispatchDays: baseDays + 4,
    estimatedDeliveryRange:
      availability === 'Ready to Ship' ? '5–7 business days' : '6–8 weeks bespoke dispatch',
    note: 'Insured door-to-door air courier. Worldwide DHL shipping also available on request.',
  };
}

/**
 * Compute Cart Subtotal, Item Count & Free Shipping Progress
 */
export function calculateCartTotals(
  items: CartItem[],
  freeShippingThreshold: number = 25000
): {
  itemCount: number;
  subtotal: number;
  amountToFreeShipping: number;
  freeShippingProgressPct: number;
  qualifiesForFreeShipping: boolean;
} {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgressPct =
    freeShippingThreshold > 0
      ? Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))
      : 100;

  return {
    itemCount,
    subtotal,
    amountToFreeShipping,
    freeShippingProgressPct,
    qualifiesForFreeShipping: subtotal >= freeShippingThreshold && subtotal > 0,
  };
}

/**
 * Build WhatsApp Concierge URL with clean encoded message
 */
export function buildWhatsAppLink(phoneRaw: string, message: string): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}
