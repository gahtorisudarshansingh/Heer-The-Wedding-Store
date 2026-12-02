import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || isReduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorZone) {
        setLabel(cursorZone.getAttribute('data-cursor') || '');
        setActive(true);
      } else if (target?.closest('a, button')) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const handleLeave = () => {
      mouseX = -100;
      mouseY = -100;
      setActive(false);
      setLabel('');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Center Gold Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#C9A24B] transition-opacity duration-200 ${
          label ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      {/* Trailing Ring / Label Disc */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          label
            ? '-ml-9 -mt-9 w-[72px] h-[72px] bg-[#5A0F1E]/90 border-[#E6C979] text-[#FBF6EE]'
            : active
              ? '-ml-6 -mt-6 w-12 h-12 border-[#C9A24B] bg-[#C9A24B]/10'
              : '-ml-4 -mt-4 w-8 h-8 border-[#C9A24B]/65 bg-transparent'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        {label && (
          <span className="font-sans-ui text-[10px] uppercase tracking-[0.22em] font-medium">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
