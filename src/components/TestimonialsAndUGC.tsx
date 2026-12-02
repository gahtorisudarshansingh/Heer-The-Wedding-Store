import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { LOVE_STORIES, UGC_HEER_BRIDES } from '../data/catalog';
import { BRAND_CONFIG } from '../config/brand';
import { useStore } from '../context/StoreContext';

export function TestimonialsAndUGC() {
  const [idx, setIdx] = useState(0);
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  const story = LOVE_STORIES[idx];

  const prev = () => setIdx((i) => (i === 0 ? LOVE_STORIES.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === LOVE_STORIES.length - 1 ? 0 : i + 1));

  return (
    <section
      aria-labelledby="love-stories-heading"
      className="py-24 sm:py-32 bg-[#FBF6EE] text-[#1A0F12]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C9A24B]/30">
          <div>
            <p className="label-kicker mb-3">Real Brides · Global Diaspora</p>
            <h2
              id="love-stories-heading"
              className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] text-[#5A0F1E] leading-[1.03]"
            >
              Love <em className="italic">Stories</em> in HEER
            </h2>
          </div>

          <button
            type="button"
            onClick={() => triggerRouteCurtain(() => navigate('/wedding-stories'))}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A0F1E] hover:text-[#C9A24B] link-editorial self-start md:self-auto"
          >
            <span>Read All Bridal Chronicles</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
          </button>
        </div>

        {/* Main Arch-Framed Bride Story Carousel */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={story.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[3/4] max-w-md mx-auto arch-mask border border-[#C9A24B]/45 overflow-hidden bg-[#EADBC0]/40"
              >
                <img
                  src={story.image}
                  alt={`${story.brideName} and ${story.groomName} wearing HEER bridal couture`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <p className="label-kicker mb-4">
                  {story.ceremony} · {story.city}
                </p>
                <blockquote className="font-display italic font-light text-[clamp(1.75rem,3.3vw,2.85rem)] text-[#1A0F12] leading-[1.25]">
                  “{story.quote}”
                </blockquote>

                <div className="mt-7 pt-6 border-t border-[#C9A24B]/25 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-2xl text-[#5A0F1E]">
                      {story.brideName} &amp; {story.groomName}
                    </p>
                    <p className="text-xs text-[#5C494E] mt-0.5">Wore: {story.outfitWorn}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg text-[#C9A24B] tabular-nums mr-2">
                      0{idx + 1} / 0{LOVE_STORIES.length}
                    </span>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous bride testimonial"
                      className="w-11 h-11 border border-[#C9A24B]/45 flex items-center justify-center text-[#5A0F1E] hover:bg-[#5A0F1E] hover:text-[#FBF6EE] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next bride testimonial"
                      className="w-11 h-11 border border-[#C9A24B]/45 flex items-center justify-center text-[#5A0F1E] hover:bg-[#5A0F1E] hover:text-[#FBF6EE] transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* #HeerBrides Instagram Editorial UGC Grid */}
        <div className="mt-20 pt-14 border-t border-[#C9A24B]/25">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="label-kicker mb-1.5">Community Lookbook</p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#5A0F1E]">
                Spotted in <em className="italic">#HeerBrides</em>
              </h3>
            </div>
            <a
              href={BRAND_CONFIG.store.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A0F1E] hover:text-[#C9A24B]"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.25} />
              <span>Follow {BRAND_CONFIG.store.instagramHandle}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {UGC_HEER_BRIDES.map((item) => (
              <a
                key={item.id}
                href={BRAND_CONFIG.store.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[3/4] overflow-hidden border border-[#C9A24B]/25 bg-[#EADBC0]/35"
                data-cursor="View"
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-full object-cover object-top editorial-image-zoom"
                />
                <div className="absolute inset-0 bg-[#3B0A14]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 text-[#FBF6EE]">
                  <p className="text-[11px] text-[#E6C979] font-medium">{item.handle}</p>
                  <p className="text-xs text-[#EADBC0]/90 mt-0.5 leading-snug">{item.caption}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
