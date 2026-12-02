import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SIGNATURE_COLLECTIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function CollectionSlider() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const total = SIGNATURE_COLLECTIONS.length;

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setActiveIndex(clamped);
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / total;
    const idx = Math.round(el.scrollLeft / Math.max(1, cardWidth));
    setActiveIndex(Math.max(0, Math.min(total - 1, idx)));
  };

  const onMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStart.current = { x: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - dragStart.current.x) * 1.4;
    scrollRef.current.scrollLeft = dragStart.current.scrollLeft - walk;
  };

  const onMouseUpOrLeave = () => setIsDragging(false);

  return (
    <section
      aria-labelledby="signature-collections-heading"
      className="py-24 sm:py-32 bg-[#3B0A14] text-[#FBF6EE] jaali-pattern-dark relative overflow-hidden dark-vignette"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Section Header + Index Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C9A24B]/25">
          <div>
            <p className="label-kicker text-[#E6C979] mb-3">Signature Couture Edits</p>
            <h2
              id="signature-collections-heading"
              className="font-display font-light text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] tracking-[-0.015em]"
            >
              Five <em className="italic text-[#E6C979]">Heirloom</em> Collections
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-display text-3xl text-[#E6C979] tabular-nums tracking-[0.1em]">
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="text-[#EADBC0]/40 text-xl mx-1.5">/</span>
              <span className="text-[#EADBC0]/60 text-xl">{String(total).padStart(2, '0')}</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous collection"
                className="w-11 h-11 border border-[#C9A24B]/45 flex items-center justify-center text-[#FBF6EE] hover:bg-[#C9A24B] hover:text-[#1A0F12] disabled:opacity-30 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === total - 1}
                aria-label="Next collection"
                className="w-11 h-11 border border-[#C9A24B]/45 flex items-center justify-center text-[#FBF6EE] hover:bg-[#C9A24B] hover:text-[#1A0F12] disabled:opacity-30 transition-colors"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Drag-to-Scroll Editorial Cards */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUpOrLeave}
        onMouseLeave={onMouseUpOrLeave}
        data-cursor="Drag"
        className={`mt-12 flex gap-7 overflow-x-auto no-scrollbar px-5 sm:px-10 lg:px-14 pb-4 snap-x snap-mandatory ${
          isDragging ? 'select-none' : ''
        }`}
      >
        {SIGNATURE_COLLECTIONS.map((col) => (
          <article
            key={col.id}
            className="group relative snap-start shrink-0 w-[85vw] sm:w-[64vw] lg:w-[44vw] xl:w-[38vw] flex flex-col border border-[#C9A24B]/25 bg-[#2A060E]"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={col.image}
                alt={`${col.name} — ${col.subtitle}`}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E040A]/92 via-[#3B0A14]/35 to-transparent"
              />

              {/* Top Index & Script Word */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="font-display text-4xl text-[#E6C979]/90 tabular-nums leading-none">
                  {col.index}
                </span>
                <span className="font-script text-3xl text-[#E6C979]/95">{col.scriptWord}</span>
              </div>

              {/* Bottom Editorial Content Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#E6C979]/90">
                  {col.palette}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl text-[#FBF6EE] mt-2 leading-tight">
                  {col.name}
                </h3>
                <p className="text-sm text-[#EADBC0]/85 mt-2.5 leading-relaxed line-clamp-3">
                  {col.description}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    triggerRouteCurtain(() =>
                      navigate(`/collections?occasion=${encodeURIComponent(col.occasionFilter)}`)
                    )
                  }
                  className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E6C979] hover:text-[#FBF6EE] link-editorial pb-0.5"
                >
                  <span>Explore {col.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
