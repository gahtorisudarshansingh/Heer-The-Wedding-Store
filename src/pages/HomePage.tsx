import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Play,
  MapPin,
  Clock,
  Phone,
  Sparkles,
  BookOpen,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import {
  ATELIER_SPACES,
  GROOM_FAMILY_SPLITS,
  HERO_MEDIA,
  JOURNAL_ARTICLES,
  OCCASION_TILES,
  PRODUCTS,
  type JournalArticle,
} from '../data/catalog';
import { Hero } from '../components/Hero';
import { CollectionSlider } from '../components/CollectionSlider';
import { JourneyScroll } from '../components/JourneyScroll';
import { ProductCard } from '../components/ProductCard';
import { OutfitCustomiser } from '../components/OutfitCustomiser';
import { AppointmentSection } from '../components/AppointmentSection';
import { TestimonialsAndUGC } from '../components/TestimonialsAndUGC';
import { SizeCalculatorWidget } from '../components/SizeCalculatorWidget';
import { FaqAccordion } from '../components/FaqAccordion';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../utils/commerce';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 1200;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

const CURATED_TABS = ['All', 'Bridal Lehenga', 'Couture Gown', 'Saree & Suit', 'Jewellery'] as const;

export function HomePage() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();
  const [activeGridTab, setActiveGridTab] = useState<(typeof CURATED_TABS)[number]>('All');
  const [activeFilmId, setActiveFilmId] = useState(HERO_MEDIA.craftVideos[0].id);
  const [readingArticle, setReadingArticle] = useState<JournalArticle | null>(null);

  const curatedProducts =
    activeGridTab === 'All'
      ? PRODUCTS.filter((p) =>
          ['Bridal Lehenga', 'Couture Gown', 'Saree & Suit'].includes(p.category)
        ).slice(0, 8)
      : PRODUCTS.filter((p) => p.category === activeGridTab).slice(0, 8);

  const jewelleryAndAccessories = PRODUCTS.filter(
    (p) =>
      p.category === 'Jewellery' ||
      p.category === 'Chooda & Kaleere' ||
      p.category === 'Trousseau'
  );

  const activeFilm =
    HERO_MEDIA.craftVideos.find((v) => v.id === activeFilmId) ?? HERO_MEDIA.craftVideos[0];

  const goTo = (path: string) => triggerRouteCurtain(() => navigate(path));

  return (
    <div>
      {/* 1. CINEMATIC HERO */}
      <Hero />

      {/* 2. TRUST BAR */}
      <section
        id="trust-bar"
        aria-label="HEER Atelier Promises"
        className="bg-[#FBF6EE] border-b border-[#C9A24B]/30 py-8 sm:py-10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
            {BRAND_CONFIG.trustItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1 border-r last:border-r-0 border-[#C9A24B]/20 pr-4"
              >
                <p className="font-display text-xl sm:text-2xl text-[#5A0F1E] leading-tight">
                  {item.title}
                </p>
                <p className="text-xs text-[#5C494E] leading-snug">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INFINITE EDITORIAL MARQUEE */}
      <div
        aria-hidden="true"
        className="bg-[#5A0F1E] text-[#E6C979] py-4 overflow-hidden border-b border-[#C9A24B]/30"
      >
        <div className="animate-marquee items-center">
          {[...BRAND_CONFIG.marqueeItems, ...BRAND_CONFIG.marqueeItems].map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="inline-flex items-center font-display italic text-xl sm:text-2xl tracking-[0.04em] px-7 whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span className="ml-7 text-[#C9A24B] not-italic text-sm">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4. BRAND STORY / INTRO */}
      <section
        aria-labelledby="brand-story-heading"
        className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12] jaali-pattern"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="label-kicker mb-4">
              {BRAND_CONFIG.punjabiName} · The Soul of Punjabi Bridal Couture
            </p>
            <h2
              id="brand-story-heading"
              className="font-display font-light text-[clamp(2.5rem,5vw,4.6rem)] text-[#5A0F1E] leading-[1.04]"
            >
              Crafted for the <em className="italic">Sacred</em> Moment She Steps Forward
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#5C494E] leading-relaxed max-w-xl">
              Nestled inside Naaz Shopping Complex at Jyoti Chowk, Jalandhar,{' '}
              <strong className="font-medium text-[#1A0F12]">HEER – The Wedding Store</strong> is
              where generations of Punjabi brides, grooms, and global diaspora families come to
              compose their wedding trousseau under one grand roof.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#5C494E] leading-relaxed max-w-xl">
              From 24-kali sindoori zardozi lehengas and couture reception gowns to hand-set kundan
              polki, custom couple-name choodas, cascading kaleere, and traditional velvet shagun
              trunks—every stitch carries an heirloom blessing.
            </p>

            {/* Editorial Rating & Proof */}
            <div className="mt-8 pt-7 border-t border-[#C9A24B]/30 flex flex-wrap items-center gap-8">
              <div>
                <p className="font-display text-4xl text-[#5A0F1E] tabular-nums leading-none">
                  {BRAND_CONFIG.store.rating.score}
                  <span className="text-xl text-[#C9A24B]"> / 5</span>
                </p>
                <p className="text-xs text-[#5C494E] mt-1">
                  {BRAND_CONFIG.store.rating.reviewsCount} Verified Bridal Reviews
                </p>
              </div>
              <button
                type="button"
                onClick={() => goTo('/about')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A0F1E] hover:text-[#C9A24B] link-editorial"
              >
                <span>Discover Our Jalandhar Heritage</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-5 items-end">
              <div className="col-span-7 arch-mask border border-[#C9A24B]/45 overflow-hidden aspect-[3/4] bg-[#EADBC0]/40 shadow-xl">
                <img
                  src="/assets/aistudio/entrance-lobby-bridal-lehenga-display_e9763fa8.webp"
                  alt="Mughal scalloped arch bridal entrance lobby at HEER The Wedding Store Jalandhar"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 space-y-5">
                <div className="aspect-[4/5] border border-[#C9A24B]/40 overflow-hidden bg-[#EADBC0]/35">
                  <img
                    src="/assets/aistudio/bride-red-closeup-chooda-and-maang-tikka_5f14cf52.webp"
                    alt="Punjabi bride portrait showcasing crimson zardozi, chooda, passa, and nath"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="font-script text-4xl text-[#C9A24B] text-right pr-2">
                  Heer Heritage
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE COLLECTIONS SLIDER */}
      <CollectionSlider />

      {/* 6. SHOP BY OCCASION */}
      <section
        aria-labelledby="occasion-heading"
        className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C9A24B]/30">
            <div>
              <p className="label-kicker mb-3">Ceremony-by-Ceremony Curation</p>
              <h2
                id="occasion-heading"
                className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] text-[#5A0F1E] leading-[1.03]"
              >
                Shop by <em className="italic">Occasion</em>
              </h2>
            </div>
            <p className="text-sm text-[#5C494E] max-w-sm">
              Every ritual has its own light, tempo, and textile poetry. Select a ceremony to
              explore silhouettes tailored for that hour.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OCCASION_TILES.map((tile, i) => (
              <button
                key={tile.id}
                type="button"
                onClick={() =>
                  goTo(`/collections?occasion=${encodeURIComponent(tile.occasion)}`)
                }
                data-cursor="View"
                className={`group relative overflow-hidden border border-[#C9A24B]/30 text-left bg-[#2A060E] ${
                  i === 0 ? 'sm:col-span-2 aspect-[16/11] sm:aspect-auto sm:min-h-[380px]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top editorial-image-zoom"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#24050C]/90 via-[#3B0A14]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#E6C979]">
                      {tile.tagline}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#FBF6EE] mt-1">
                      {tile.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 border border-[#E6C979]/50 flex items-center justify-center text-[#E6C979] group-hover:bg-[#E6C979] group-hover:text-[#1A0F12] transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE WEDDING JOURNEY (6-CHAPTER STORYTELLING) */}
      <JourneyScroll />

      {/* 8. CURATED BRIDAL GRID (WITH FILTER TABS) */}
      <section
        aria-labelledby="curated-grid-heading"
        className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#C9A24B]/30">
            <div>
              <p className="label-kicker mb-3">Atelier Editions</p>
              <h2
                id="curated-grid-heading"
                className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] text-[#5A0F1E] leading-[1.03]"
              >
                Curated <em className="italic">Bridal</em> Creations
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter bridal creations">
              {CURATED_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeGridTab === tab}
                  onClick={() => setActiveGridTab(tab)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors whitespace-nowrap ${
                    activeGridTab === tab
                      ? 'bg-[#5A0F1E] text-[#FBF6EE] border-[#5A0F1E]'
                      : 'border-[#C9A24B]/40 text-[#1A0F12] hover:border-[#5A0F1E]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {curatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => goTo('/collections')}
              className="btn-gold-shimmer inline-flex items-center gap-3 px-9 py-4 border border-[#5A0F1E] text-[#5A0F1E] hover:bg-[#5A0F1E] hover:text-[#FBF6EE] text-xs uppercase tracking-[0.24em]"
            >
              <span>View Complete Collection ({PRODUCTS.length} Pieces)</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </section>

      {/* 9. CRAFTSMANSHIP & ATELIER FILM SHOWCASE (USING REAL HEER VIDEOS + MACRO EMBROIDERY) */}
      <section
        aria-labelledby="craftsmanship-heading"
        className="py-24 sm:py-32 bg-[#3B0A14] text-[#FBF6EE] jaali-pattern-dark dark-vignette"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Real Atelier Video Stage */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] max-w-lg mx-auto arch-mask border border-[#C9A24B]/50 overflow-hidden bg-[#1A0F12] shadow-2xl">
                <video
                  key={activeFilm.src}
                  src={activeFilm.src}
                  poster={activeFilm.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Reel Selector Pills (Clean Architectural Buttons) */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {HERO_MEDIA.craftVideos.map((reel, i) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setActiveFilmId(reel.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors ${
                      activeFilmId === reel.id
                        ? 'bg-[#C9A24B] text-[#1A0F12] border-[#C9A24B] font-medium'
                        : 'border-[#C9A24B]/35 text-[#EADBC0] hover:border-[#E6C979]'
                    }`}
                  >
                    <Play className="w-3 h-3" strokeWidth={1.5} />
                    <span>0{i + 1} · {reel.title.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Karigar Philosophy, Macro Embroidery & Animated Stats */}
            <div className="lg:col-span-6">
              <p className="label-kicker text-[#E6C979] mb-3">Inside the Karigar Atelier</p>
              <h2
                id="craftsmanship-heading"
                className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04]"
              >
                Four Hundred Hours of <em className="italic text-[#E6C979]">Hand-Set</em> Devotion
              </h2>
              <p className="mt-5 text-base text-[#EADBC0]/85 leading-relaxed">
                Every royal baraat dome, dancing peacock, and scalloped jharokha border is drawn by
                hand onto pure mulberry silk and micro-velvet before master karigars weave antique
                dabka, silver tilla, and silk resham stitch by stitch.
              </p>

              {/* Macro Embroidery Card */}
              <div className="mt-7 grid grid-cols-12 gap-4 items-center p-4 border border-[#C9A24B]/30 bg-[#2A060E]/80">
                <div className="col-span-4 aspect-square overflow-hidden border border-[#C9A24B]/35">
                  <img
                    src="/assets/aistudio/red-lehenga-heritage-motif-embroidery-detail_8feca726.webp"
                    alt="Macro close-up of zardozi palace domes, elephants, and royal procession motifs"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-8">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#E6C979]">
                    Now Playing · {activeFilm.subtitle}
                  </p>
                  <p className="font-display text-2xl text-[#FBF6EE] mt-1">{activeFilm.title}</p>
                  <p className="text-xs text-[#EADBC0]/75 mt-1">
                    Authentic unretouched bridal fittings &amp; trials filmed at Shop No. 13, Naaz
                    Shopping Complex, Jalandhar.
                  </p>
                </div>
              </div>

              {/* Animated Count-Up Stats */}
              <div className="mt-9 pt-8 border-t border-[#C9A24B]/25 grid grid-cols-3 gap-6">
                {BRAND_CONFIG.craftStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-4xl sm:text-5xl text-[#E6C979] leading-none">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs text-[#EADBC0]/80 mt-2 leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. GROOM & FAMILY SECTION (4-WAY SPLIT) */}
      <section
        aria-labelledby="groom-family-heading"
        className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C9A24B]/30">
            <div>
              <p className="label-kicker mb-3">Complete Wedding Wardrobe</p>
              <h2
                id="groom-family-heading"
                className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] text-[#5A0F1E] leading-[1.03]"
              >
                Groom, Bridesmaids &amp; <em className="italic">Family</em>
              </h2>
            </div>
            <p className="text-sm text-[#5C494E] max-w-md">
              Harmonise the entire wedding party—from ivory raw-silk sherwanis with matching
              crimson doshalas to heirloom sarees for the Mother of the Bride.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GROOM_FAMILY_SPLITS.map((split) => (
              <button
                key={split.id}
                type="button"
                onClick={() => goTo(split.link)}
                data-cursor="View"
                className="group text-left flex flex-col border border-[#C9A24B]/30 bg-white/70 hover:border-[#5A0F1E] transition-colors"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#EADBC0]/35">
                  <img
                    src={split.image}
                    alt={split.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top editorial-image-zoom"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-[#5A0F1E] group-hover:text-[#C9A24B] transition-colors">
                      {split.title}
                    </h3>
                    <p className="text-xs text-[#5C494E] mt-2 leading-relaxed">{split.subtitle}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#5A0F1E]">
                    <span>Explore Edit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 11. JEWELLERY, CHOODA, KALEERE & TROUSSEAU CAROUSEL */}
      <section
        aria-labelledby="jewellery-heading"
        className="py-24 sm:py-32 bg-[#EADBC0]/35 border-t border-[#C9A24B]/30"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C9A24B]/30">
            <div>
              <p className="label-kicker mb-3">The Famous Jalandhar Adornment Gallery</p>
              <h2
                id="jewellery-heading"
                className="font-display font-light text-[clamp(2.4rem,5vw,4.4rem)] text-[#5A0F1E] leading-[1.03]"
              >
                Jewellery, <em className="italic">Chooda</em> &amp; Kaleere
              </h2>
            </div>
            <button
              type="button"
              onClick={() => goTo('/collections?category=Jewellery')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A0F1E] hover:text-[#C9A24B] link-editorial self-start md:self-auto"
            >
              <span>Shop All Adornments &amp; Trousseau</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {jewelleryAndAccessories.slice(0, 8).map((item) => (
              <ProductCard key={item.id} product={item} aspectClass="aspect-[4/5]" />
            ))}
          </div>
        </div>
      </section>

      {/* 12. INTERACTIVE "DESIGN YOUR DREAM OUTFIT" CUSTOMISER */}
      <OutfitCustomiser />

      {/* 13 & 14. BOOK AN APPOINTMENT + LIVE WEDDING COUNTDOWN PLANNER */}
      <AppointmentSection />

      {/* 15. LOVE STORIES & #HEERBRIDES UGC */}
      <TestimonialsAndUGC />

      {/* 16. FLAGSHIP JALANDHAR STORE EXPERIENCE */}
      <section
        aria-labelledby="flagship-heading"
        className="py-24 sm:py-32 bg-[#EADBC0]/40 border-y border-[#C9A24B]/30"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="label-kicker mb-3">Visit the Flagship Atelier</p>
              <h2
                id="flagship-heading"
                className="font-display font-light text-[clamp(2.4rem,4.8vw,4.2rem)] text-[#5A0F1E] leading-[1.04]"
              >
                Welcome to <em className="italic">Jyoti Chowk</em>, Jalandhar
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5C494E] leading-relaxed">
                Step across our scalloped Mughal arches into private velvet bridal salons, our
                traditional Punjabi family gaddi lounge, and Jalandhar’s most celebrated Chooda
                &amp; Kaleera wall.
              </p>

              <div className="mt-7 space-y-4 text-sm text-[#1A0F12] border-t border-[#C9A24B]/30 pt-6">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5A0F1E] shrink-0 mt-1" strokeWidth={1.25} />
                  <span>{BRAND_CONFIG.store.fullAddress}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#5A0F1E] shrink-0 mt-1" strokeWidth={1.25} />
                  <span>
                    Tue–Sun: 10:15 AM – 8:30 PM · Monday: 11:00 AM – 6:30 PM
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#5A0F1E] shrink-0" strokeWidth={1.25} />
                  <span>
                    {BRAND_CONFIG.store.phoneDisplay} · {BRAND_CONFIG.store.secondaryPhoneDisplay}
                  </span>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${BRAND_CONFIG.store.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shimmer px-7 py-3.5 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em] inline-flex items-center gap-2"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                </a>
                <a
                  href={buildWhatsAppLink(
                    BRAND_CONFIG.store.whatsappNumber,
                    'Hello HEER Jalandhar! Please share location pin & parking details for Shop No. 13, Naaz Shopping Complex.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 border border-[#5A0F1E]/40 text-[#5A0F1E] text-xs uppercase tracking-[0.22em] hover:border-[#5A0F1E]"
                >
                  WhatsApp Store Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {ATELIER_SPACES.slice(0, 4).map((space) => (
                <div
                  key={space.id}
                  className="group relative aspect-[4/3] overflow-hidden border border-[#C9A24B]/35 bg-[#2A060E]"
                >
                  <img
                    src={space.image}
                    alt={space.title}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-image-zoom"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A0F12]/85 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-[#FBF6EE]">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6C979]">
                      {space.floor}
                    </p>
                    <p className="font-display text-lg sm:text-xl leading-snug mt-0.5">
                      {space.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 17. BRIDAL JOURNAL / MAGAZINE */}
      <section
        aria-labelledby="journal-heading"
        className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C9A24B]/30">
            <div>
              <p className="label-kicker mb-3">The Heer Bridal Journal</p>
              <h2
                id="journal-heading"
                className="font-display font-light text-[clamp(2.4rem,5vw,4.4rem)] text-[#5A0F1E] leading-[1.03]"
              >
                Notes on <em className="italic">Couture</em> &amp; Ritual
              </h2>
            </div>
            <p className="text-sm text-[#5C494E] max-w-sm">
              Editorial advice from our senior Jalandhar bridal stylists, drapers, and karigars.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.map((art) => (
              <article
                key={art.id}
                className="group flex flex-col border border-[#C9A24B]/30 bg-white/75"
              >
                <div className="aspect-[16/11] overflow-hidden bg-[#EADBC0]/40">
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-image-zoom"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D32]">
                      {art.category} · {art.readTime}
                    </p>
                    <h3 className="font-display text-2xl text-[#5A0F1E] mt-2 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-sm text-[#5C494E] mt-3 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReadingArticle(art)}
                    className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5A0F1E] hover:text-[#C9A24B] self-start"
                  >
                    <BookOpen className="w-3.5 h-3.5" strokeWidth={1.25} />
                    <span>Read Editorial</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 18. INTERACTIVE SIZE & FIT GUIDE PREVIEW */}
      <section
        aria-labelledby="size-preview-heading"
        className="py-20 sm:py-24 bg-[#EADBC0]/30 border-t border-[#C9A24B]/25"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="label-kicker mb-2">Precision Tailoring</p>
              <h2
                id="size-preview-heading"
                className="font-display text-3xl sm:text-5xl text-[#5A0F1E]"
              >
                Size &amp; <em className="italic">Fit</em> Calculator
              </h2>
            </div>
            <button
              type="button"
              onClick={() => goTo('/size-guide')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A0F1E] hover:text-[#C9A24B] link-editorial"
            >
              <span>Full Measurement Chart</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
            </button>
          </div>
          <SizeCalculatorWidget />
        </div>
      </section>

      {/* 19. FAQ ACCORDION */}
      <section
        aria-labelledby="faq-heading"
        className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12]"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-10">
          <div className="text-center mb-14">
            <p className="label-kicker mb-3 flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.25} />
              <span>Atelier Answers</span>
            </p>
            <h2
              id="faq-heading"
              className="font-display font-light text-[clamp(2.4rem,5vw,4.2rem)] text-[#5A0F1E]"
            >
              Frequently Asked <em className="italic">Questions</em>
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* Journal Article Reader Modal */}
      <AnimatePresence>
        {readingArticle && (
          <div
            className="fixed inset-0 z-[88] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={readingArticle.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingArticle(null)}
              className="absolute inset-0 bg-[#1A0F12]/70 backdrop-blur-xs"
            />
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="relative w-full max-w-2xl bg-[#FBF6EE] border border-[#C9A24B]/45 max-h-[86vh] overflow-y-auto shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setReadingArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#FBF6EE]/95 border border-[#C9A24B]/40 flex items-center justify-center text-[#5A0F1E]"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
              <div className="aspect-[16/9] overflow-hidden bg-[#EADBC0]/40">
                <img
                  src={readingArticle.image}
                  alt={readingArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 sm:p-10">
                <p className="label-kicker">
                  {readingArticle.category} · {readingArticle.date} · {readingArticle.readTime}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl text-[#5A0F1E] mt-2 leading-tight">
                  {readingArticle.title}
                </h3>
                <div className="mt-6 space-y-4 text-sm sm:text-base text-[#5C494E] leading-relaxed">
                  {readingArticle.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
