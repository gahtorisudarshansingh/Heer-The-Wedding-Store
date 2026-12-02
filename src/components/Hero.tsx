import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Film } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { HERO_MEDIA } from '../data/catalog';
import { GoldParticlesCanvas } from './GoldParticlesCanvas';
import { useStore } from '../context/StoreContext';

export function Hero() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();
  const [filmIdx, setFilmIdx] = useState(0);
  const magneticBtnRef = useRef<HTMLButtonElement>(null);

  const films = [
    { src: HERO_MEDIA.primaryVideo, label: 'Bridal Campaign' },
    { src: HERO_MEDIA.secondaryVideo, label: 'Atelier Trial Suite' },
  ];

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (magneticBtnRef.current) {
      magneticBtnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const scrollToAppointment = () => {
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      triggerRouteCurtain(() => navigate('/contact#book-appointment'));
    }
  };

  return (
    <section
      aria-label="HEER Bridal Couture Hero"
      className="relative min-h-[100svh] w-full flex items-end pb-24 sm:pb-24 pt-28 overflow-hidden bg-[#2A070F] text-[#FBF6EE] dark-vignette"
    >
      {/* Looping Real Bridal Film Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          key={films[filmIdx].src}
          src={films[filmIdx].src}
          poster={HERO_MEDIA.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center scale-[1.12] transition-transform duration-[4000ms]"
        />
        {/* Royal Maroon & Deep Burgundy Atmospheric Scrim for AA+ Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2B060F]/92 via-[#5A0F1E]/52 to-[#1A0F12]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#26050D]/80 via-[#3B0A14]/35 to-transparent"
        />
      </div>

      {/* Lightweight Floating Gold Dust Canvas */}
      <GoldParticlesCanvas density={40} className="z-10" />

      {/* Hero Editorial Content */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="label-kicker text-[#E6C979] mb-4 sm:mb-6 flex items-center gap-3"
            >
              <span>{BRAND_CONFIG.fullName}</span>
              <span aria-hidden="true" className="w-8 h-[1px] bg-[#E6C979]/60" />
              <span>Jalandhar · Punjab</span>
            </motion.p>

            {/* Giant Editorial Mixed Roman + Italic Headline */}
            <h1 className="font-display font-light text-[#FBF6EE] tracking-[-0.02em] leading-[0.95] text-[clamp(3.25rem,8.4vw,8.5rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  {BRAND_CONFIG.heroHeadline.line1}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  <em className="italic font-light text-[#E6C979] pr-2">
                    {BRAND_CONFIG.heroHeadline.line2Italic}
                  </em>{' '}
                  <span>{BRAND_CONFIG.heroHeadline.line2Roman}</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base sm:text-lg font-light text-[#EADBC0]/95 leading-relaxed"
            >
              {BRAND_CONFIG.tagline} Handcrafted Punjabi bridal lehengas, couture gowns, groom
              sherwanis, heirloom chooda &amp; kaleere—tailored at our Jyoti Chowk flagship and
              shipped worldwide.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                ref={magneticBtnRef}
                type="button"
                onClick={scrollToAppointment}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="btn-gold-shimmer px-7 sm:px-9 py-4 bg-[#C9A24B] text-[#1A0F12] font-medium text-xs uppercase tracking-[0.24em] hover:bg-[#E6C979] transition-transform duration-150 whitespace-nowrap"
              >
                Book Your Appointment
              </button>

              <button
                type="button"
                onClick={() => triggerRouteCurtain(() => navigate('/collections'))}
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#E6C979]/55 text-[#FBF6EE] hover:border-[#E6C979] hover:text-[#E6C979] text-xs uppercase tracking-[0.24em] transition-colors whitespace-nowrap"
              >
                <span>Explore Bridal Couture</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </motion.div>
          </div>

          {/* Right Side Reel Switcher & Scroll Indicator */}
          <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between gap-6">
            <div className="flex items-center gap-2 border border-[#E6C979]/30 bg-[#1A0F12]/45 backdrop-blur-xs p-1">
              {films.map((f, i) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={() => setFilmIdx(i)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${
                    filmIdx === i
                      ? 'bg-[#C9A24B] text-[#1A0F12] font-medium'
                      : 'text-[#EADBC0]/85 hover:text-[#FBF6EE]'
                  }`}
                >
                  <Film className="w-3 h-3" strokeWidth={1.25} />
                  <span>{f.label}</span>
                </button>
              ))}
            </div>

            <a
              href="#trust-bar"
              className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#EADBC0]/85 hover:text-[#E6C979] transition-colors"
            >
              <span>Scroll</span>
              <span className="w-9 h-9 rounded-full border border-[#E6C979]/45 flex items-center justify-center group-hover:border-[#E6C979] transition-colors">
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.25} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
