import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowUpRight, Clock, Layers } from 'lucide-react';
import { CUSTOMISER_OPTIONS, type CustomiserOption } from '../data/catalog';
import { formatINR } from '../utils/commerce';
import { useStore } from '../context/StoreContext';

const SILHOUETTES: Array<CustomiserOption['silhouette']> = [
  'Bridal Lehenga',
  'Reception Gown',
  'Punjabi Sharara',
  'Sangeet Lehenga',
  'Mehendi Lehenga',
];

export function OutfitCustomiser() {
  const [selectedId, setSelectedId] = useState(CUSTOMISER_OPTIONS[0].id);
  const [viewMode, setViewMode] = useState<'studio' | 'editorial'>('studio');
  const { setAppointmentPrefill, triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  const current =
    CUSTOMISER_OPTIONS.find((opt) => opt.id === selectedId) ?? CUSTOMISER_OPTIONS[0];

  const handleSelectSilhouette = (sil: CustomiserOption['silhouette']) => {
    const firstMatch = CUSTOMISER_OPTIONS.find((o) => o.silhouette === sil);
    if (firstMatch) setSelectedId(firstMatch.id);
  };

  const handleStartCustomOrder = () => {
    setAppointmentPrefill({
      outfitName: `Custom ${current.silhouette} — ${current.colorName} (${current.embroidery})`,
      visitType: 'In-Store (Jalandhar)',
      occasion:
        current.silhouette === 'Reception Gown'
          ? 'Reception'
          : current.silhouette === 'Mehendi Lehenga'
            ? 'Haldi & Mehendi'
            : current.silhouette === 'Sangeet Lehenga'
              ? 'Sangeet'
              : 'Phera',
      notes: `Customiser brief: ${current.silhouette}, Shade: ${current.colorName}, Craft: ${current.embroidery}, Fabric: ${current.fabricNote}.`,
    });
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      triggerRouteCurtain(() => navigate('/contact#book-appointment'));
    }
  };

  return (
    <section
      aria-labelledby="customiser-heading"
      className="py-24 sm:py-32 bg-[#EADBC0]/45 border-y border-[#C9A24B]/30 jaali-pattern"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Mughal Arch Interactive Preview Stage */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative max-w-lg mx-auto">
              {/* Architectural Gold Frame */}
              <div className="relative aspect-[3/4] arch-mask bg-gradient-to-b from-[#FBF6EE] via-[#F5EAD7] to-[#E6D5B8] border border-[#C9A24B]/50 overflow-hidden shadow-[0_30px_70px_rgba(90,15,30,0.12)]">
                {/* Subtle Backdrop Hue Wash matching Selected Swatch */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-15 transition-colors duration-700"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${current.colorHex}, transparent 72%)`,
                  }}
                />

                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${current.id}-${viewMode}`}
                    src={viewMode === 'studio' ? current.cutoutImage : current.editorialImage}
                    alt={`${current.colorName} ${current.silhouette} with ${current.embroidery}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative z-10 w-full h-full ${
                      viewMode === 'studio'
                        ? 'object-cover object-center pt-5 pb-12 drop-shadow-[0_18px_28px_rgba(26,15,18,0.18)]'
                        : 'object-cover object-top'
                    }`}
                  />
                </AnimatePresence>

                {/* Studio vs Real Bride Toggle */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex bg-[#FBF6EE]/95 border border-[#C9A24B]/40 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('studio')}
                    className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${
                      viewMode === 'studio'
                        ? 'bg-[#5A0F1E] text-[#FBF6EE]'
                        : 'text-[#5A0F1E] hover:text-[#C9A24B]'
                    }`}
                  >
                    Atelier Cutout
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('editorial')}
                    className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${
                      viewMode === 'editorial'
                        ? 'bg-[#5A0F1E] text-[#FBF6EE]'
                        : 'text-[#5A0F1E] hover:text-[#C9A24B]'
                    }`}
                  >
                    Worn Portrait
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Bespoke Customiser Controls */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="label-kicker mb-3">Bespoke Atelier Studio</p>
            <h2
              id="customiser-heading"
              className="font-display font-light text-[clamp(2.4rem,4.8vw,4.2rem)] text-[#5A0F1E] leading-[1.04]"
            >
              Design Your <em className="italic">Dream</em> Outfit
            </h2>
            <p className="mt-4 text-base text-[#5C494E] max-w-xl leading-relaxed">
              Select your silhouette, palette, and hand-embroidery craft to preview your bespoke
              couture ensemble—tailored to your measurements by our master karigars in Jalandhar.
            </p>

            {/* Step 1: Silhouette */}
            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#5A0F1E] mb-3 font-medium">
                01. Choose Silhouette
              </p>
              <div className="flex flex-wrap gap-2">
                {SILHOUETTES.map((sil) => {
                  const active = current.silhouette === sil;
                  return (
                    <button
                      key={sil}
                      type="button"
                      onClick={() => handleSelectSilhouette(sil)}
                      className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#5A0F1E] text-[#FBF6EE] border-[#5A0F1E]'
                          : 'bg-[#FBF6EE] text-[#1A0F12] border-[#C9A24B]/40 hover:border-[#5A0F1E]'
                      }`}
                    >
                      {sil}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Colour Swatch & Craft Palette */}
            <div className="mt-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#5A0F1E] mb-3 font-medium">
                02. Shade &amp; Embroidery Direction
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CUSTOMISER_OPTIONS.map((opt) => {
                  const active = opt.id === current.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedId(opt.id)}
                      className={`flex items-center gap-3 p-3 border text-left transition-colors ${
                        active
                          ? 'bg-[#FBF6EE] border-[#5A0F1E] shadow-xs'
                          : 'bg-[#FBF6EE]/65 border-[#C9A24B]/30 hover:border-[#C9A24B]'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full shrink-0 border border-[#C9A24B]/60"
                        style={{ backgroundColor: opt.colorHex }}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-lg text-[#1A0F12] leading-tight truncate">
                          {opt.colorName}
                        </p>
                        <p className="text-[11px] text-[#5C494E] truncate">{opt.embroidery}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Estimate Summary */}
            <div className="mt-8 p-5 bg-[#FBF6EE] border border-[#C9A24B]/35 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D32]">
                  Estimated Couture
                </p>
                <p className="font-display text-2xl text-[#5A0F1E] tabular-nums mt-0.5">
                  {formatINR(current.basePrice)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D32] flex items-center gap-1">
                  <Clock className="w-3 h-3" strokeWidth={1.25} /> Artisan Time
                </p>
                <p className="font-display text-2xl text-[#1A0F12] tabular-nums mt-0.5">
                  {current.artisanWeeks} Weeks
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D32] flex items-center gap-1">
                  <Layers className="w-3 h-3" strokeWidth={1.25} /> Base Textile
                </p>
                <p className="text-xs text-[#1A0F12] mt-1 leading-snug">{current.fabricNote}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleStartCustomOrder}
                className="btn-gold-shimmer inline-flex items-center gap-2.5 px-8 py-4 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.24em] hover:bg-[#3B0A14]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E6C979]" strokeWidth={1.25} />
                <span>Start Custom Order</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
              <span className="text-xs text-[#5C494E]">
                Complimentary fabric swatches &amp; video consultation included.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
