import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  Video,
  MessageCircle,
  Truck,
  Check,
  ChevronDown,
  Ruler,
  ArrowLeft,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { BRAND_CONFIG } from '../config/brand';
import {
  buildWhatsAppLink,
  estimateDeliveryByPincode,
  formatINR,
} from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    recentlyViewedIds,
    setAppointmentPrefill,
    triggerRouteCurtain,
  } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [customBust, setCustomBust] = useState('');
  const [customWaist, setCustomWaist] = useState('');
  const [customLength, setCustomLength] = useState('');
  const [pincode, setPincode] = useState('144001');
  const [pincodeResult, setPincodeResult] = useState<ReturnType<
    typeof estimateDeliveryByPincode
  > | null>(null);
  const [openAccordion, setOpenAccordion] = useState<'craft' | 'care' | 'delivery'>('craft');
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    if (!product) return;
    setSelectedImageIdx(0);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0].name);
    setPincodeResult(estimateDeliveryByPincode('144001', product.availability));
    recordRecentlyViewed(product.id);
  }, [product, recordRecentlyViewed]);

  if (!product) {
    return (
      <div className="pt-40 pb-28 text-center px-6 max-w-xl mx-auto">
        <p className="label-kicker mb-3">Creation Unavailable</p>
        <h1 className="font-display text-4xl text-[#5A0F1E]">
          This heirloom piece has moved to our private archive.
        </h1>
        <button
          type="button"
          onClick={() => triggerRouteCurtain(() => navigate('/collections'))}
          className="mt-8 px-8 py-4 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em]"
        >
          Return to Collections
        </button>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const currentImg = product.images[selectedImageIdx] ?? product.images[0];

  const completeLookProducts = (product.completeTheLookIds ?? [])
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const recentlyViewed = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const handleAddToBag = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize || product.sizes[0],
      color: selectedColor || product.colors[0].name,
      customMeasurements:
        selectedSize === 'Custom Size'
          ? { bust: customBust, waist: customWaist, length: customLength }
          : undefined,
    });
  };

  const handleBookVideo = () => {
    setAppointmentPrefill({
      outfitName: product.name,
      visitType: 'Live Video Call',
      occasion: product.occasions[0] || 'Phera',
      notes: `Live video trial request for ${product.name} (${formatINR(product.price)}), Size: ${selectedSize}, Shade: ${selectedColor}.`,
    });
    triggerRouteCurtain(() => navigate('/contact#book-appointment'));
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeResult(estimateDeliveryByPincode(pincode, product.availability));
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images[0],
    brand: { '@type': 'Brand', name: BRAND_CONFIG.fullName },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: String(product.price),
      availability:
        product.availability === 'Ready to Ship'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/MadeToOrder',
    },
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#FBF6EE] min-h-screen">
      {/* Product JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#5C494E]">
          <button
            type="button"
            onClick={() => triggerRouteCurtain(() => navigate('/collections'))}
            className="inline-flex items-center gap-1.5 hover:text-[#5A0F1E]"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.25} />
            <span>Collections</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{product.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#5A0F1E] truncate">{product.name}</span>
        </nav>

        {/* Main Sticky PDP Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery with Hover Zoom */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomOrigin({ x, y, active: true });
              }}
              onMouseLeave={() => setZoomOrigin((z) => ({ ...z, active: false }))}
              className="relative aspect-[3/4] overflow-hidden border border-[#C9A24B]/35 bg-[#F2E7D5]"
            >
              <img
                src={currentImg}
                alt={product.alt}
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: zoomOrigin.active ? 'scale(1.45)' : 'scale(1)',
                }}
                className={`w-full h-full transition-transform duration-300 ease-out ${
                  currentImg.endsWith('.png')
                    ? product.category === 'Jewellery'
                      ? 'object-contain p-6 scale-110'
                      : 'object-cover object-center'
                    : 'object-cover object-top'
                }`}
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImageIdx(i)}
                    aria-label={`View image ${i + 1} of ${product.name}`}
                    className={`w-20 h-24 sm:w-24 sm:h-30 shrink-0 border overflow-hidden bg-[#F2E7D5] transition-colors ${
                      selectedImageIdx === i
                        ? 'border-[#5A0F1E] ring-1 ring-[#5A0F1E]'
                        : 'border-[#C9A24B]/30 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className={`w-full h-full ${
                        img.endsWith('.png')
                          ? product.category === 'Jewellery'
                            ? 'object-contain p-1.5'
                            : 'object-cover object-center'
                          : 'object-cover object-top'
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sticky Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="label-kicker">
                {product.collection} · {product.availability}
              </p>
              <h1 className="font-display font-light text-4xl sm:text-5xl text-[#5A0F1E] mt-2 leading-[1.05]">
                {product.name}
              </h1>
              <p className="text-sm text-[#5C494E] mt-2">{product.subtitle}</p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl text-[#1A0F12] tabular-nums">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs text-[#5C494E]">Inclusive of all taxes &amp; master fitting</span>
              </div>
            </div>

            <p className="text-sm text-[#5C494E] leading-relaxed border-t border-[#C9A24B]/25 pt-5">
              {product.description}
            </p>

            {/* Colour Variants */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C494E] mb-2.5">
                Shade: <strong className="text-[#1A0F12]">{selectedColor}</strong>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 border text-xs transition-colors ${
                      selectedColor === c.name
                        ? 'border-[#5A0F1E] bg-[#5A0F1E]/5 text-[#5A0F1E] font-medium'
                        : 'border-[#C9A24B]/35 bg-white text-[#1A0F12]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector + Custom Size Measurements */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C494E]">
                  Select Size
                </p>
                <Link
                  to="/size-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    triggerRouteCurtain(() => navigate('/size-guide'));
                  }}
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#5A0F1E] underline"
                >
                  <Ruler className="w-3 h-3" strokeWidth={1.25} />
                  <span>Size Guide</span>
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-3.5 py-2.5 text-xs border transition-colors ${
                      selectedSize === size
                        ? 'bg-[#5A0F1E] text-[#FBF6EE] border-[#5A0F1E]'
                        : 'bg-white border-[#C9A24B]/40 text-[#1A0F12] hover:border-[#5A0F1E]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {selectedSize === 'Custom Size' && (
                <div className="mt-4 p-4 bg-[#EADBC0]/40 border border-[#C9A24B]/40 space-y-3">
                  <p className="text-xs text-[#5A0F1E] font-medium">
                    Share approximate inches (our master tailor will confirm on call):
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={customBust}
                      onChange={(e) => setCustomBust(e.target.value)}
                      placeholder='Bust (e.g. 35")'
                      aria-label="Custom bust measurement"
                      className="px-2.5 py-2 bg-white border border-[#C9A24B]/40 text-xs"
                    />
                    <input
                      type="text"
                      value={customWaist}
                      onChange={(e) => setCustomWaist(e.target.value)}
                      placeholder='Waist (e.g. 28")'
                      aria-label="Custom waist measurement"
                      className="px-2.5 py-2 bg-white border border-[#C9A24B]/40 text-xs"
                    />
                    <input
                      type="text"
                      value={customLength}
                      onChange={(e) => setCustomLength(e.target.value)}
                      placeholder='Length (e.g. 42")'
                      aria-label="Custom length measurement"
                      className="px-2.5 py-2 bg-white border border-[#C9A24B]/40 text-xs"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Primary Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="btn-gold-shimmer flex-1 py-4 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.24em] hover:bg-[#3B0A14]"
                >
                  Add to Bag · {formatINR(product.price)}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`w-14 border flex items-center justify-center transition-colors ${
                    saved
                      ? 'bg-[#5A0F1E] border-[#5A0F1E] text-[#E6C979]'
                      : 'border-[#C9A24B]/50 text-[#5A0F1E] hover:border-[#5A0F1E]'
                  }`}
                >
                  <Heart className="w-5 h-5" strokeWidth={1.25} fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleBookVideo}
                  className="py-3.5 px-4 border border-[#5A0F1E]/40 text-[#5A0F1E] hover:bg-[#5A0F1E] hover:text-[#FBF6EE] transition-colors text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2"
                >
                  <Video className="w-4 h-4" strokeWidth={1.25} />
                  <span>Book Video Trial</span>
                </button>

                <a
                  href={buildWhatsAppLink(
                    BRAND_CONFIG.store.whatsappNumber,
                    `Sat Sri Akal HEER Atelier! I am interested in "${product.name}" (${formatINR(product.price)}), Size: ${selectedSize}, Shade: ${selectedColor}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-4 border border-[#C9A24B] bg-[#C9A24B]/15 text-[#5A0F1E] hover:bg-[#C9A24B] hover:text-[#1A0F12] transition-colors text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Pincode Delivery Estimator */}
            <div className="p-4 bg-white/80 border border-[#C9A24B]/30 space-y-3">
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <label htmlFor="pdp-pincode" className="sr-only">
                  Enter 6-digit Indian pincode
                </label>
                <input
                  id="pdp-pincode"
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode (e.g. 144001)"
                  className="flex-1 px-3 py-2 border border-[#C9A24B]/40 bg-[#FBF6EE] text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#5A0F1E] text-[#FBF6EE] text-[11px] uppercase tracking-[0.18em]"
                >
                  Check Delivery
                </button>
              </form>
              {pincodeResult && (
                <div className="text-xs space-y-1">
                  <p className="flex items-center gap-1.5 font-medium text-[#5A0F1E]">
                    {pincodeResult.valid ? (
                      <Truck className="w-3.5 h-3.5 text-[#C9A24B]" strokeWidth={1.25} />
                    ) : null}
                    <span>
                      {pincodeResult.regionLabel}
                      {pincodeResult.estimatedDeliveryRange
                        ? ` · ${pincodeResult.estimatedDeliveryRange}`
                        : ''}
                    </span>
                  </p>
                  <p className="text-[#5C494E]">{pincodeResult.note}</p>
                </div>
              )}
            </div>

            {/* Fabric, Care & Delivery Accordions */}
            <div className="divide-y divide-[#C9A24B]/25 border-y border-[#C9A24B]/25">
              {[
                {
                  id: 'craft' as const,
                  title: 'Fabric & Karigar Craftsmanship',
                  content: (
                    <ul className="space-y-1.5 text-xs text-[#5C494E]">
                      <li>
                        <strong className="text-[#1A0F12]">Base Textile:</strong> {product.fabric}
                      </li>
                      <li>
                        <strong className="text-[#1A0F12]">Embroidery:</strong> {product.embroidery}
                      </li>
                      <li>
                        <strong className="text-[#1A0F12]">Ceremonies:</strong>{' '}
                        {product.occasions.join(', ')}
                      </li>
                    </ul>
                  ),
                },
                {
                  id: 'care' as const,
                  title: 'Heirloom Garment Care',
                  content: (
                    <ul className="space-y-1.5 text-xs text-[#5C494E]">
                      {product.careInstructions.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#C9A24B] shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: 'delivery' as const,
                  title: 'Delivery & Worldwide Shipping',
                  content: (
                    <p className="text-xs text-[#5C494E] leading-relaxed">
                      {product.deliveryNote} {BRAND_CONFIG.commerce.internationalShippingNote}
                    </p>
                  ),
                },
              ].map((acc) => (
                <div key={acc.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(acc.id)}
                    aria-expanded={openAccordion === acc.id}
                    className="w-full flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#5A0F1E]"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openAccordion === acc.id ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.25}
                    />
                  </button>
                  {openAccordion === acc.id && <div className="pt-3">{acc.content}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Complete the Look */}
        {completeLookProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-[#C9A24B]/30">
            <p className="label-kicker mb-2">Stylist Pairing</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#5A0F1E] mb-10">
              Complete the <em className="italic">Bridal</em> Look
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {completeLookProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#C9A24B]/25">
            <p className="label-kicker mb-2">Your Atelier Trail</p>
            <h2 className="font-display text-3xl text-[#5A0F1E] mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
