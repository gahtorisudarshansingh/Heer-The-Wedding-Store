import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { filterAndSortProducts, formatINR } from '../utils/commerce';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES = [
  'All',
  'Bridal Lehenga',
  'Couture Gown',
  'Saree & Suit',
  'Groom Wear',
  'Jewellery',
  'Chooda & Kaleere',
  'Trousseau',
];

const OCCASIONS = [
  'All',
  'Phera',
  'Anand Karaj',
  'Engagement',
  'Sangeet',
  'Cocktail',
  'Haldi & Mehendi',
  'Reception',
  'Trousseau',
];

const COLOR_SWATCHES = [
  { label: 'All', hex: '' },
  { label: 'Red', hex: '#9E1420' },
  { label: 'Maroon', hex: '#5A0F1E' },
  { label: 'Pink', hex: '#C2275C' },
  { label: 'Champagne', hex: '#CBB696' },
  { label: 'Ivory', hex: '#F3EAD8' },
  { label: 'Gold', hex: '#C9A24B' },
];

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [occasion, setOccasion] = useState(searchParams.get('occasion') || 'All');
  const [color, setColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(250000);
  const [readyToShipOnly, setReadyToShipOnly] = useState(searchParams.get('ready') === 'true');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>(
    'featured'
  );
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'All');
    setOccasion(searchParams.get('occasion') || 'All');
    setReadyToShipOnly(searchParams.get('ready') === 'true');
    setVisibleCount(12);
  }, [searchParams]);

  const filtered = filterAndSortProducts(PRODUCTS, {
    category,
    occasion,
    color,
    maxPrice,
    readyToShipOnly,
    sortBy,
  });

  const resetFilters = () => {
    setCategory('All');
    setOccasion('All');
    setColor('All');
    setMaxPrice(250000);
    setReadyToShipOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilters =
    category !== 'All' ||
    occasion !== 'All' ||
    color !== 'All' ||
    maxPrice < 250000 ||
    readyToShipOnly;

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#FBF6EE] min-h-screen">
      {/* Collection Banner */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pb-12 border-b border-[#C9A24B]/30">
        <p className="label-kicker mb-3">HEER – The Wedding Store · Jalandhar</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display font-light text-[clamp(2.8rem,6vw,5.2rem)] text-[#5A0F1E] leading-[0.98]">
              {category !== 'All'
                ? category
                : occasion !== 'All'
                  ? `${occasion} Edit`
                  : 'All Couture Collections'}
            </h1>
            <p className="text-sm sm:text-base text-[#5C494E] mt-3 max-w-xl">
              Handcrafted bridal lehengas, reception gowns, groom sherwanis, and authentic Punjabi
              adornments—made to measure or ready to ship worldwide.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#8C6D32] tabular-nums">
            Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} Creations
          </p>
        </div>
      </section>

      {/* Sticky Editorial Filter Bar */}
      <section
        aria-label="Filter bridal catalog"
        className="sticky top-16 sm:top-[74px] z-30 bg-[#FBF6EE]/95 backdrop-blur-md border-b border-[#C9A24B]/25 py-4"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 space-y-4">
          {/* Category Row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setVisibleCount(12);
                }}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#5A0F1E] text-[#FBF6EE] border-[#5A0F1E]'
                    : 'bg-white/70 border-[#C9A24B]/35 text-[#1A0F12] hover:border-[#5A0F1E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              {/* Occasion Select */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9A24B]" strokeWidth={1.25} />
                <label htmlFor="filter-occasion" className="text-[11px] uppercase tracking-[0.16em] text-[#5C494E]">
                  Occasion:
                </label>
                <select
                  id="filter-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="bg-white border border-[#C9A24B]/40 px-2.5 py-1.5 text-xs text-[#1A0F12]"
                >
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              {/* Colour Swatches */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#5C494E]">
                  Shade:
                </span>
                <div className="flex items-center gap-1.5">
                  {COLOR_SWATCHES.map((sw) => (
                    <button
                      key={sw.label}
                      type="button"
                      onClick={() => setColor(sw.label)}
                      title={sw.label}
                      aria-label={`Filter by colour ${sw.label}`}
                      className={`h-6 px-2 border text-[10px] uppercase tracking-[0.14em] flex items-center gap-1.5 transition-colors ${
                        color === sw.label
                          ? 'border-[#5A0F1E] bg-[#5A0F1E] text-[#FBF6EE]'
                          : 'border-[#C9A24B]/35 bg-white text-[#1A0F12]'
                      }`}
                    >
                      {sw.hex && (
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                      )}
                      <span>{sw.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Ceiling */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor="filter-price"
                  className="text-[11px] uppercase tracking-[0.16em] text-[#5C494E] whitespace-nowrap"
                >
                  Up to <strong className="text-[#5A0F1E] tabular-nums">{formatINR(maxPrice)}</strong>
                </label>
                <input
                  id="filter-price"
                  type="range"
                  min={10000}
                  max={250000}
                  step={10000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-28 accent-[#5A0F1E]"
                />
              </div>

              {/* Ready to Ship Toggle */}
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={readyToShipOnly}
                  onChange={(e) => setReadyToShipOnly(e.target.checked)}
                  className="accent-[#5A0F1E] w-3.5 h-3.5"
                />
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#5A0F1E]">
                  Ready to Ship
                </span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#5A0F1E] hover:text-[#C9A24B]"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={1.25} />
                  <span>Reset</span>
                </button>
              )}

              <label htmlFor="sort-by" className="sr-only">
                Sort creations
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'newest')
                }
                className="bg-white border border-[#C9A24B]/40 px-3 py-1.5 text-xs text-[#1A0F12]"
              >
                <option value="featured">Sort: Editorial Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-12">
        {filtered.length === 0 ? (
          <div className="py-24 text-center border border-[#C9A24B]/30 bg-white/60 px-6">
            <p className="font-display text-3xl text-[#5A0F1E]">
              No creations match this exact combination.
            </p>
            <p className="text-sm text-[#5C494E] mt-2">
              Try widening your price ceiling or clearing a filter to explore our full Jalandhar
              atelier edit.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-7 py-3 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em]"
            >
              Show All Creations
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filtered.slice(0, visibleCount).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 8)}
                  className="btn-gold-shimmer px-9 py-4 border border-[#5A0F1E] text-[#5A0F1E] hover:bg-[#5A0F1E] hover:text-[#FBF6EE] text-xs uppercase tracking-[0.24em]"
                >
                  Load More Creations ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
