import React, { useEffect, useState } from 'react';

export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'loading';
  });

  useEffect(() => {
    if (phase !== 'loading') return;

    let rafId: number;
    const duration = 600;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        setPhase('exiting');
        setTimeout(() => setPhase('done'), 300);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  if (phase === 'done') return null;

  const formatted = String(progress).padStart(3, '0');

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] bg-[#1A1818] text-[#E8E4E0] flex flex-col justify-between p-6 sm:p-10 transition-opacity duration-300 pointer-events-none ${
        phase === 'exiting' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle at 80% 15%, rgba(164, 85, 44, 0.22) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(34, 48, 74, 0.35) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-xs">
        <div>
          <span className="font-semibold text-[#E8E4E0]">Kavinash K</span>
          <span className="text-[#A89B9B]"> · Portfolio</span>
        </div>
        <span className="text-[#A89B9B] hidden sm:inline">
          Web · App · AI · UI/UX · Graphic Design
        </span>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A89B9B] mb-1">
            Opening Up The Work
          </p>
          <p className="text-5xl sm:text-7xl font-semibold tracking-tight text-[#E8E4E0] leading-none">
            {formatted}
          </p>
        </div>

        <div className="w-full sm:w-56 h-[2px] bg-[#302A2A] overflow-hidden">
          <div
            className="h-full bg-[#E8E4E0] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
