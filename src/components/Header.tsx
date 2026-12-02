import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Volume2,
  VolumeX,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useStore } from '../context/StoreContext';

const MEGA_MENU_DATA: Record<
  string,
  {
    columns: Array<{ heading: string; links: Array<{ label: string; to: string }> }>;
    featured: { title: string; subtitle: string; image: string; to: string };
  }
> = {
  Bridal: {
    columns: [
      {
        heading: 'By Silhouette',
        links: [
          { label: 'Bridal Lehengas', to: '/collections?category=Bridal+Lehenga' },
          { label: 'Reception Couture Gowns', to: '/collections?category=Couture+Gown' },
          { label: 'Punjabi Bridal Shararas', to: '/collections?category=Saree+%26+Suit' },
          { label: 'Ready-to-Ship Bridal', to: '/collections?ready=true' },
        ],
      },
      {
        heading: 'By Ceremony',
        links: [
          { label: 'Anand Karaj & Pheras', to: '/collections?occasion=Phera' },
          { label: 'Sangeet & Cocktail', to: '/collections?occasion=Sangeet' },
          { label: 'Haldi & Mehendi', to: '/collections?occasion=Haldi+%26+Mehendi' },
          { label: 'Grand Reception', to: '/collections?occasion=Reception' },
        ],
      },
    ],
    featured: {
      title: 'Rooh Bridal Couture',
      subtitle: 'Handcrafted Zardozi · 2026 Edit',
      image: '/assets/aistudio/bride-red-lehenga-with-kaleere-banquet-lawn_0937cffb.webp',
      to: '/collections?category=Bridal+Lehenga',
    },
  },
  Groom: {
    columns: [
      {
        heading: 'Groom & Family',
        links: [
          { label: 'Ivory & Silk Sherwanis', to: '/collections?category=Groom+Wear' },
          { label: 'Coordinated Couple Sets', to: '/wedding-stories' },
          { label: 'Mother of the Bride', to: '/collections?category=Saree+%26+Suit' },
          { label: 'Family Trousseau & Suits', to: '/collections?occasion=Trousseau' },
        ],
      },
      {
        heading: 'Atelier Services',
        links: [
          { label: 'Bespoke Tailoring', to: '/size-guide' },
          { label: 'Book Private Trial', to: '/contact' },
        ],
      },
    ],
    featured: {
      title: 'Royal Groom & Couple Edit',
      subtitle: 'Harmonised Doshala & Turban Styling',
      image: '/assets/aistudio/couple-red-lehenga-white-sherwani-turban_0a5e55b0.webp',
      to: '/collections?category=Groom+Wear',
    },
  },
  Jewellery: {
    columns: [
      {
        heading: 'Bridal Adornments',
        links: [
          { label: 'Kundan & Polki Chokers', to: '/collections?category=Jewellery' },
          { label: 'Bridal Jhumkas & Chandbalis', to: '/collections?category=Jewellery' },
          { label: 'Custom Name Chooda', to: '/collections?category=Chooda+%26+Kaleere' },
          { label: 'Gold & Silver Kaleere', to: '/collections?category=Chooda+%26+Kaleere' },
        ],
      },
      {
        heading: 'Punjabi Trousseau',
        links: [
          { label: 'Phulkari Bagh Dupattas', to: '/collections?category=Saree+%26+Suit' },
          { label: 'Shagun Kalash & Chhajj', to: '/collections?category=Trousseau' },
          { label: 'Handcrafted Gota Pakhis', to: '/collections?category=Trousseau' },
        ],
      },
    ],
    featured: {
      title: 'Jalandhar Chooda & Polki Gallery',
      subtitle: 'Custom-Engraved Bridal Keepsakes',
      image: '/assets/aistudio/bangles-wall-display-counter_e5e46fe5.webp',
      to: '/collections?category=Chooda+%26+Kaleere',
    },
  },
};

export function Header() {
  const {
    cartTotals,
    wishlistIds,
    setIsBagOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    soundEnabled,
    toggleSound,
    triggerRouteCurtain,
  } = useStore();

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveMega(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, currentY / docHeight) : 0);
      setScrolled(currentY > 40);

      if (currentY > 180 && currentY > lastY + 8 && !activeMega && !mobileMenuOpen) {
        setHidden(true);
      } else if (currentY < lastY - 6 || currentY < 100) {
        setHidden(false);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeMega, mobileMenuOpen]);

  const handleLinkClick = (to: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveMega(null);
    setMobileMenuOpen(false);
    if (to === location.pathname + location.search) return;
    triggerRouteCurtain(() => navigate(to));
  };

  const isLightHeader = scrolled || !isHome || Boolean(activeMega);

  return (
    <>
      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-[#5A0F1E] focus:text-[#FBF6EE] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.2em]"
      >
        Skip to content
      </a>

      {/* Top Gold Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[80] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C9A24B] via-[#E6C979] to-[#C9A24B] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`fixed top-0 left-0 right-0 z-[60] transition-transform duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        {/* Slim Announcement Bar (<= 34px) */}
        {showAnnouncement && (
          <div className="bg-[#3B0A14] text-[#FBF6EE] border-b border-[#C9A24B]/25 h-8 px-4 flex items-center justify-between text-[11px] tracking-[0.14em]">
            <span className="hidden md:inline text-[#E6C979]/90 uppercase whitespace-nowrap">
              Jalandhar Flagship · Jyoti Chowk
            </span>
            <p className="mx-auto truncate text-center font-light text-[#FBF6EE]/90">
              {BRAND_CONFIG.microcopy.announcement}
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="ml-3 text-[#EADBC0]/70 hover:text-[#E6C979] transition-colors shrink-0 p-1"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.25} />
            </button>
          </div>
        )}

        {/* Main Navigation Bar */}
        <div
          className={`transition-colors duration-300 border-b ${
            isLightHeader
              ? 'bg-[#FBF6EE]/95 backdrop-blur-md border-[#C9A24B]/25 text-[#1A0F12]'
              : 'bg-gradient-to-b from-[#1A0F12]/70 to-transparent border-white/10 text-[#FBF6EE]'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
            {/* Left Navigation Links (Desktop) / Menu Trigger (Mobile) */}
            <div className="flex items-center gap-6 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 -ml-2 hover:text-[#C9A24B] transition-colors"
              >
                <Menu className="w-5 h-5" strokeWidth={1.25} />
              </button>

              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center gap-6 text-[12px] uppercase tracking-[0.2em] font-normal"
              >
                {(['Bridal', 'Groom', 'Jewellery'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onMouseEnter={() => setActiveMega(key)}
                    onClick={() => setActiveMega((prev) => (prev === key ? null : key))}
                    aria-expanded={activeMega === key}
                    className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 link-editorial transition-colors ${
                      activeMega === key ? 'text-[#C9A24B]' : 'hover:text-[#C9A24B]'
                    }`}
                  >
                    <span>{key}</span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        activeMega === key ? 'rotate-180 text-[#C9A24B]' : 'opacity-65'
                      }`}
                      strokeWidth={1.25}
                    />
                  </button>
                ))}
                <Link
                  to="/collections"
                  onClick={(e) => handleLinkClick('/collections', e)}
                  className="py-2 whitespace-nowrap shrink-0 link-editorial hover:text-[#C9A24B] transition-colors"
                >
                  Collections
                </Link>
                <Link
                  to="/wedding-stories"
                  onClick={(e) => handleLinkClick('/wedding-stories', e)}
                  className="py-2 whitespace-nowrap shrink-0 link-editorial hover:text-[#C9A24B] transition-colors"
                >
                  Stories
                </Link>
                <Link
                  to="/about"
                  onClick={(e) => handleLinkClick('/about', e)}
                  className="py-2 whitespace-nowrap shrink-0 link-editorial hover:text-[#C9A24B] transition-colors"
                >
                  Atelier
                </Link>
              </nav>
            </div>

            {/* Center Brand Wordmark */}
            <Link
              to="/"
              onClick={(e) => handleLinkClick('/', e)}
              aria-label="HEER – The Wedding Store Home"
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <img
                src={BRAND_CONFIG.logo.image}
                alt=""
                aria-hidden="true"
                className={`h-9 sm:h-11 w-auto object-contain transition-all duration-300 ${
                  isLightHeader ? 'brightness-100' : 'brightness-110 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]'
                }`}
              />
              <span
                className={`font-display text-2xl sm:text-[30px] tracking-[0.22em] font-normal whitespace-nowrap leading-none ${
                  isLightHeader ? 'text-[#5A0F1E]' : 'text-[#FBF6EE]'
                }`}
              >
                HEER
              </span>
            </Link>

            {/* Right Utility Actions */}
            <div className="flex items-center justify-end gap-2 sm:gap-4 flex-1">
              <Link
                to="/contact"
                onClick={(e) => handleLinkClick('/contact', e)}
                className={`hidden xl:inline-flex items-center text-[11px] uppercase tracking-[0.22em] px-4 py-2 border transition-colors whitespace-nowrap shrink-0 ${
                  isLightHeader
                    ? 'border-[#5A0F1E]/30 text-[#5A0F1E] hover:bg-[#5A0F1E] hover:text-[#FBF6EE]'
                    : 'border-[#E6C979]/60 text-[#FBF6EE] hover:bg-[#C9A24B] hover:border-[#C9A24B] hover:text-[#1A0F12]'
                }`}
              >
                Book Visit
              </Link>

              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search couture catalog"
                className="p-2 hover:text-[#C9A24B] transition-colors"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.25} />
              </button>

              {/* Ambient Sitar / Tanpura Sound Toggle */}
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? 'Mute ambient sitar sound' : 'Play ambient sitar sound'}
                title={soundEnabled ? 'Mute ambient raag' : 'Play ambient raag'}
                className="hidden sm:inline-flex items-center gap-1.5 p-2 hover:text-[#C9A24B] transition-colors"
              >
                {soundEnabled ? (
                  <span className="flex items-end gap-[2px] h-3.5 w-4 justify-center" aria-hidden="true">
                    <span className="w-[2px] h-full bg-[#C9A24B] eq-bar-1 origin-bottom" />
                    <span className="w-[2px] h-full bg-[#C9A24B] eq-bar-2 origin-bottom" />
                    <span className="w-[2px] h-full bg-[#C9A24B] eq-bar-3 origin-bottom" />
                  </span>
                ) : (
                  <VolumeX className="w-[18px] h-[18px] opacity-75" strokeWidth={1.25} />
                )}
                <span className="sr-only">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                aria-label={`Open wishlist (${wishlistIds.length} saved)`}
                className="relative p-2 hover:text-[#C9A24B] transition-colors"
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.25} />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-1 right-0.5 text-[10px] font-medium tabular-nums text-[#C9A24B]">
                    {wishlistIds.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                aria-label={`Open bridal bag (${cartTotals.itemCount} items)`}
                className="relative p-2 hover:text-[#C9A24B] transition-colors"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.25} />
                {cartTotals.itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 bg-[#5A0F1E] text-[#FBF6EE] text-[10px] flex items-center justify-center tabular-nums">
                    {cartTotals.itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Mega Menu */}
        <AnimatePresence>
          {activeMega && MEGA_MENU_DATA[activeMega] && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block bg-[#FBF6EE] border-b border-[#C9A24B]/30 shadow-[0_24px_60px_rgba(26,15,18,0.12)]"
            >
              <div className="max-w-[1320px] mx-auto px-8 py-10 grid grid-cols-12 gap-10 items-center">
                <div className="col-span-7 grid grid-cols-2 gap-10">
                  {MEGA_MENU_DATA[activeMega].columns.map((col) => (
                    <div key={col.heading}>
                      <p className="label-kicker mb-4">{col.heading}</p>
                      <ul className="space-y-3">
                        {col.links.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.to}
                              onClick={(e) => handleLinkClick(item.to, e)}
                              className="font-display text-xl text-[#1A0F12] hover:text-[#5A0F1E] link-editorial transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="col-span-5">
                  <Link
                    to={MEGA_MENU_DATA[activeMega].featured.to}
                    onClick={(e) => handleLinkClick(MEGA_MENU_DATA[activeMega].featured.to, e)}
                    className="group grid grid-cols-12 gap-5 items-center border border-[#C9A24B]/30 p-4 bg-[#EADBC0]/30 hover:border-[#C9A24B] transition-colors"
                  >
                    <div className="col-span-5 aspect-[3/4] arch-mask bg-[#EADBC0] overflow-hidden">
                      <img
                        src={MEGA_MENU_DATA[activeMega].featured.image}
                        alt={MEGA_MENU_DATA[activeMega].featured.title}
                        className="w-full h-full object-cover editorial-image-zoom"
                      />
                    </div>
                    <div className="col-span-7 pr-2">
                      <p className="label-kicker mb-2">Atelier Highlight</p>
                      <h3 className="font-display text-2xl text-[#5A0F1E] leading-tight">
                        {MEGA_MENU_DATA[activeMega].featured.title}
                      </h3>
                      <p className="text-xs text-[#5C494E] mt-2">
                        {MEGA_MENU_DATA[activeMega].featured.subtitle}
                      </p>
                      <span className="inline-flex items-center gap-1.5 mt-4 text-[11px] uppercase tracking-[0.2em] text-[#5A0F1E] group-hover:text-[#C9A24B] transition-colors">
                        Explore Edit <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Height Couture Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#1A0F12]/65 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile Navigation"
              className="relative w-[86vw] max-w-sm h-full bg-[#FBF6EE] text-[#1A0F12] flex flex-col justify-between p-6 overflow-y-auto border-r border-[#C9A24B]/30"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#C9A24B]/25">
                  <span className="font-display text-2xl tracking-[0.2em] text-[#5A0F1E]">
                    HEER
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-[#5A0F1E]"
                  >
                    <X className="w-5 h-5" strokeWidth={1.25} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {[
                    { label: 'Bridal Lehengas', to: '/collections?category=Bridal+Lehenga' },
                    { label: 'Couture Gowns', to: '/collections?category=Couture+Gown' },
                    { label: 'Sarees & Punjabi Suits', to: '/collections?category=Saree+%26+Suit' },
                    { label: 'Groom Sherwanis', to: '/collections?category=Groom+Wear' },
                    { label: 'Bridal Jewellery', to: '/collections?category=Jewellery' },
                    { label: 'Chooda & Kaleere', to: '/collections?category=Chooda+%26+Kaleere' },
                    { label: 'All Collections', to: '/collections' },
                    { label: 'Wedding Stories', to: '/wedding-stories' },
                    { label: 'Size & Fit Guide', to: '/size-guide' },
                    { label: 'Our Jalandhar Atelier', to: '/about' },
                    { label: 'Book Appointment', to: '/contact' },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={(e) => handleLinkClick(item.to, e)}
                      className="py-2.5 border-b border-[#C9A24B]/15 font-display text-xl text-[#1A0F12] hover:text-[#5A0F1E] flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C9A24B]" strokeWidth={1.25} />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-6 mt-6 border-t border-[#C9A24B]/25 space-y-4">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="w-full flex items-center justify-between py-2.5 px-3 border border-[#C9A24B]/35 text-xs uppercase tracking-[0.2em]"
                >
                  <span>Ambient Atelier Raag</span>
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-[#C9A24B]" strokeWidth={1.25} />
                  ) : (
                    <VolumeX className="w-4 h-4 opacity-60" strokeWidth={1.25} />
                  )}
                </button>
                <p className="text-xs text-[#5C494E] leading-relaxed">
                  {BRAND_CONFIG.store.addressLine1}, {BRAND_CONFIG.store.city}
                  <br />
                  {BRAND_CONFIG.store.phoneDisplay}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
