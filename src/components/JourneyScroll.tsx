import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { WEDDING_JOURNEY_CHAPTERS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function JourneyScroll() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  const chapter = WEDDING_JOURNEY_CHAPTERS[activeIdx];
  const isDark =
    chapter.bgColor === '#5A0F1E' ||
    chapter.bgColor === '#3B0A14' ||
    chapter.bgColor === '#23080E';

  const prevChapter = () =>
    setActiveIdx((i) => (i === 0 ? WEDDING_JOURNEY_CHAPTERS.length - 1 : i - 1));
  const nextChapter = () =>
    setActiveIdx((i) => (i === WEDDING_JOURNEY_CHAPTERS.length - 1 ? 0 : i + 1));

  return (
    <section
      aria-labelledby="wedding-journey-heading"
      style={{
        backgroundColor: chapter.bgColor,
        color: chapter.textColor,
      }}
      className="py-24 sm:py-32 transition-colors duration-700 ease-out relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Top Row: Title & Chapter Selector Rail */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-current/15">
          <div>
            <p
              className="label-kicker mb-3"
              style={{ color: chapter.accentColor }}
            >
              Six Chapters of a Royal Punjabi Wedding
            </p>
            <h2
              id="wedding-journey-heading"
              className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02]"
            >
              The Wedding <em className="italic" style={{ color: chapter.accentColor }}>Journey</em>
            </h2>
          </div>

          {/* Interactive Chapter Stepper */}
          <div
            role="tablist"
            aria-label="Wedding Ceremony Chapters"
            className="flex flex-wrap gap-2"
          >
            {WEDDING_JOURNEY_CHAPTERS.map((ch, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors whitespace-nowrap ${
                    selected
                      ? isDark
                        ? 'bg-[#E6C979] text-[#1A0F12] border-[#E6C979] font-medium'
                        : 'bg-[#5A0F1E] text-[#FBF6EE] border-[#5A0F1E] font-medium'
                      : 'border-current/25 opacity-75 hover:opacity-100'
                  }`}
                >
                  <span className="tabular-nums mr-1.5 opacity-70">{ch.numeral}</span>
                  <span>{ch.scriptWord}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Editorial Chapter Stage */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Arch-Masked Editorial Photograph */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5] max-w-xl mx-auto arch-mask border border-[#C9A24B]/40 overflow-hidden shadow-2xl"
                data-cursor="View"
              >
                <img
                  src={chapter.image}
                  alt={`${chapter.scriptWord} — ${chapter.title}`}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A0F12]/40 via-transparent to-transparent"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Poetic Narrative & Chapter Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className="font-display text-[clamp(4.5rem,9vw,8rem)] font-light leading-none tabular-nums opacity-35"
                    aria-hidden="true"
                  >
                    {chapter.numeral}
                  </span>
                  <span
                    className="font-script text-4xl sm:text-5xl"
                    style={{ color: chapter.accentColor }}
                  >
                    {chapter.scriptWord}
                  </span>
                </div>

                <h3 className="font-display text-4xl sm:text-5xl font-light mt-4 leading-[1.08]">
                  {chapter.title}
                </h3>

                <p
                  className="font-display italic text-2xl sm:text-3xl mt-4 leading-snug"
                  style={{ color: chapter.accentColor }}
                >
                  “{chapter.poeticLine}”
                </p>

                <p className="mt-5 text-base leading-relaxed opacity-85 max-w-lg">
                  {chapter.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() =>
                      triggerRouteCurtain(() =>
                        navigate(`/collections?occasion=${encodeURIComponent(chapter.occasionFilter)}`)
                      )
                    }
                    className={`btn-gold-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.22em] transition-colors ${
                      isDark
                        ? 'bg-[#C9A24B] text-[#1A0F12] hover:bg-[#E6C979]'
                        : 'bg-[#5A0F1E] text-[#FBF6EE] hover:bg-[#3B0A14]'
                    }`}
                  >
                    <span>Shop {chapter.scriptWord} Looks</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevChapter}
                      aria-label="Previous wedding chapter"
                      className="w-11 h-11 border border-current/30 flex items-center justify-center hover:border-[#C9A24B] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
                    </button>
                    <button
                      type="button"
                      onClick={nextChapter}
                      aria-label="Next wedding chapter"
                      className="w-11 h-11 border border-current/30 flex items-center justify-center hover:border-[#C9A24B] transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Chapter Progress Line */}
            <div className="mt-12 pt-6 border-t border-current/15 flex items-center justify-between text-xs uppercase tracking-[0.22em] opacity-75">
              <span>
                Chapter {chapter.numeral} of 0{WEDDING_JOURNEY_CHAPTERS.length}
              </span>
              <div className="w-36 h-[2px] bg-current/20 overflow-hidden">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${((activeIdx + 1) / WEDDING_JOURNEY_CHAPTERS.length) * 100}%`,
                    backgroundColor: chapter.accentColor,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
