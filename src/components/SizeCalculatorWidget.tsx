import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ruler, ArrowUpRight } from 'lucide-react';
import { calculateRecommendedSize } from '../utils/commerce';
import { useStore } from '../context/StoreContext';

export function SizeCalculatorWidget() {
  const [bust, setBust] = useState(35);
  const [waist, setWaist] = useState(28);
  const [hip, setHip] = useState(38);
  const [height, setHeight] = useState(64);
  const { setAppointmentPrefill, triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  const recommendation = calculateRecommendedSize({
    bustInches: bust,
    waistInches: waist,
    hipInches: hip,
    heightInches: height,
  });

  const handleBookFitting = () => {
    setAppointmentPrefill({
      visitType: 'In-Store (Jalandhar)',
      notes: `Size Guide Calculation: Bust ${bust}", Waist ${waist}", Hip ${hip}", Height ${height}" → Recommended ${recommendation.size} (Lehenga length ~${recommendation.lehengaLengthInches}").`,
    });
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      triggerRouteCurtain(() => navigate('/contact#book-appointment'));
    }
  };

  return (
    <div className="bg-[#FBF6EE] border border-[#C9A24B]/35 p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="label-kicker mb-2">Interactive Couture Fit Helper</p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#5A0F1E]">
              Find Your <em className="italic">Atelier</em> Size
            </h3>
            <p className="text-sm text-[#5C494E] mt-2">
              Slide or adjust your measurements in inches. Every HEER outfit also includes custom
              made-to-measure blouse &amp; skirt finishing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                <label htmlFor="size-bust" className="text-[#5A0F1E]">
                  Bust (inches)
                </label>
                <span className="font-medium tabular-nums text-[#1A0F12]">{bust}"</span>
              </div>
              <input
                id="size-bust"
                type="range"
                min={30}
                max={48}
                step={0.5}
                value={bust}
                onChange={(e) => setBust(Number(e.target.value))}
                className="w-full accent-[#5A0F1E]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                <label htmlFor="size-waist" className="text-[#5A0F1E]">
                  Waist (inches)
                </label>
                <span className="font-medium tabular-nums text-[#1A0F12]">{waist}"</span>
              </div>
              <input
                id="size-waist"
                type="range"
                min={23}
                max={44}
                step={0.5}
                value={waist}
                onChange={(e) => setWaist(Number(e.target.value))}
                className="w-full accent-[#5A0F1E]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                <label htmlFor="size-hip" className="text-[#5A0F1E]">
                  Hip (inches)
                </label>
                <span className="font-medium tabular-nums text-[#1A0F12]">{hip}"</span>
              </div>
              <input
                id="size-hip"
                type="range"
                min={33}
                max={52}
                step={0.5}
                value={hip}
                onChange={(e) => setHip(Number(e.target.value))}
                className="w-full accent-[#5A0F1E]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                <label htmlFor="size-height" className="text-[#5A0F1E]">
                  Height (inches)
                </label>
                <span className="font-medium tabular-nums text-[#1A0F12]">
                  {Math.floor(height / 12)}'{height % 12}" ({height}")
                </span>
              </div>
              <input
                id="size-height"
                type="range"
                min={58}
                max={72}
                step={1}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full accent-[#5A0F1E]"
              />
            </div>
          </div>
        </div>

        {/* Live Recommendation Panel */}
        <div className="lg:col-span-5 bg-[#3B0A14] text-[#FBF6EE] p-6 sm:p-8 border border-[#C9A24B]/40">
          <div className="flex items-center justify-between text-[#E6C979]">
            <span className="label-kicker text-[#E6C979]">Recommended Fit</span>
            <Ruler className="w-4 h-4" strokeWidth={1.25} />
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-5xl text-[#E6C979] leading-none">
              {recommendation.size}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#EADBC0]/80">
              Heer Couture Chart
            </span>
          </div>

          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#EADBC0]">
            Suggested Lehenga Fall:{' '}
            <strong className="text-[#E6C979] tabular-nums">
              {recommendation.lehengaLengthInches} inches
            </strong>
          </p>

          <p className="mt-3 text-sm text-[#EADBC0]/85 leading-relaxed">
            {recommendation.fitNotes}
          </p>

          <button
            type="button"
            onClick={handleBookFitting}
            className="btn-gold-shimmer mt-6 w-full py-3.5 bg-[#C9A24B] text-[#1A0F12] text-xs uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 hover:bg-[#E6C979]"
          >
            <span>Book Master Fitting</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </div>
  );
}
