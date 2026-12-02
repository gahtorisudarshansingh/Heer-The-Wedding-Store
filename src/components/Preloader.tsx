import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_CONFIG } from '../config/brand';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadySeen = sessionStorage.getItem('heer_preloader_seen') === '1';

    if (params.get('autostart') === '1' || reduced || alreadySeen) {
      setDone(true);
      onComplete();
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => {
          setSplitting(true);
          sessionStorage.setItem('heer_preloader_seen', '1');
          window.setTimeout(() => {
            setDone(true);
            onComplete();
          }, 820);
        }, 220);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  if (done) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] pointer-events-none flex overflow-hidden"
        aria-label="Loading HEER – The Wedding Store"
        role="status"
      >
        {/* Left Ivory Silk Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: splitting ? '-100%' : '0%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="w-1/2 h-full bg-[#FBF6EE] border-r border-[#C9A24B]/30 relative"
        />
        {/* Right Ivory Silk Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: splitting ? '100%' : '0%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="w-1/2 h-full bg-[#FBF6EE] border-l border-[#C9A24B]/30 relative"
        />

        {/* Center Gold Stroke HEER Wordmark & Counter */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 0.96 : 1 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <p className="label-kicker mb-6 text-[#C9A24B]">Jalandhar · Est. Heritage Atelier</p>
          <svg
            viewBox="0 0 420 110"
            className="w-[260px] sm:w-[340px] h-auto overflow-visible"
            aria-hidden="true"
          >
            <motion.text
              x="50%"
              y="78%"
              textAnchor="middle"
              className="font-display text-[92px] tracking-[0.22em]"
              fill="transparent"
              stroke="#C9A24B"
              strokeWidth="1.2"
              initial={{ strokeDasharray: 500, strokeDashoffset: 500 }}
              animate={{ strokeDashoffset: 0, fill: progress > 75 ? '#5A0F1E' : 'transparent' }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              HEER
            </motion.text>
          </svg>

          <p className="font-display italic text-lg sm:text-xl text-[#5A0F1E]/80 mt-2">
            {BRAND_CONFIG.tagline}
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 w-52">
            <div className="w-full h-[1px] bg-[#C9A24B]/25 relative overflow-hidden">
              <div
                className="h-full bg-[#C9A24B] transition-transform duration-150 origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <span className="font-display text-2xl text-[#C9A24B] tabular-nums tracking-[0.15em]">
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
