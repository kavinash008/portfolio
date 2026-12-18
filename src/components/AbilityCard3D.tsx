import React, { useState, useRef, useEffect } from 'react';
import { RotateCw, X, Sparkles, GraduationCap, Briefcase } from 'lucide-react';
import { PERSONAL_INFO, AVAILABILITY_CONFIG } from '../data/portfolioData';

interface AbilityCard3DProps {
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const AbilityCard3D: React.FC<AbilityCard3DProps> = ({
  isOpen = true,
  onClose,
  embedded = false,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen && !embedded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
      if (e.key.toLowerCase() === 'f') setIsFlipped((prev) => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, embedded, onClose]);

  useEffect(() => {
    if (embedded || !isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, embedded]);

  if (!embedded && !isOpen) return null;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 16;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100 });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const cardInner = (
    <div className="flex flex-col items-center gap-4 w-full">
      <div
        ref={cardRef}
        className="perspective-1200 w-full max-w-[350px] h-[460px] cursor-pointer select-none"
        onPointerMove={(e) => {
          if (e.pointerType !== 'touch') updateTiltFromClient(e.clientX, e.clientY);
        }}
        onPointerLeave={resetTilt}
        onTouchMove={(e) => {
          if (e.touches[0]) updateTiltFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchEnd={resetTilt}
        onClick={() => setIsFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        aria-label="Interactive 3D Ability Card. Click or press F to flip."
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
      >
        <div
          className="relative w-full h-full preserve-3d transition-transform duration-500 ease-out"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (isFlipped ? 180 : 0)}deg)`,
          }}
        >
          {/* FRONT SIDE */}
          <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border border-[#C6A15B]/60 bg-gradient-to-br from-[#232020] via-[#1A1818] to-[#2C2626] p-6 flex flex-col justify-between shadow-2xl text-[#E8E4E0]">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-45 transition-opacity duration-200"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229,204,138,0.28) 0%, rgba(232,228,224,0.10) 35%, transparent 65%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5CC8A]">
                Ability Card
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#C4B0B0]">
                {AVAILABILITY_CONFIG.location} · 2029
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center my-auto py-2">
              <div className="w-28 h-32 rounded-xl overflow-hidden border border-[#C6A15B]/60 bg-[#141212] mb-4 shadow-lg">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-10-15_at_11.02.24_AM_a52289c7.jpeg"
                  alt="Kavinash K"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-semibold text-[#E8E4E0] tracking-tight">
                {PERSONAL_INFO.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.14em] text-[#E5CC8A] mt-1">
                {PERSONAL_INFO.roleTitle} · Founder of ORYNEX
              </p>
              <p className="text-xs text-[#C4B0B0] mt-3 leading-relaxed max-w-[260px]">
                {PERSONAL_INFO.education.degree}
                <br />
                <span className="opacity-75">{PERSONAL_INFO.education.shortInstitution} · Class of 2029</span>
              </p>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between text-[10px] text-[#C4B0B0]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7A8670]" />
                {AVAILABILITY_CONFIG.statusLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-[#E5CC8A]">
                <RotateCw className="w-3 h-3" />
                Flip Card
              </span>
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden border border-[#C6A15B]/60 bg-gradient-to-bl from-[#1A1818] via-[#252121] to-[#1A1818] p-6 flex flex-col justify-between shadow-2xl text-left text-[#E8E4E0]">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-35"
              style={{
                background: `radial-gradient(circle at ${100 - tilt.gx}% ${tilt.gy}%, rgba(229,204,138,0.22) 0%, transparent 60%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5CC8A]">
                Skills &amp; Direction
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#E5CC8A]" />
            </div>

            <div className="relative z-10 space-y-4 my-auto">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#C4B0B0] mb-1.5">
                  Core Stack &amp; Tools
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['React', 'JavaScript', 'C / C++', 'Python', 'Firebase', 'MongoDB', 'Capacitor'].map(
                    (item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-[#E8E4E0]"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#C4B0B0] mb-1.5 flex items-center gap-1.5">
                  <Briefcase className="w-3 h-3 text-[#E5CC8A]" />
                  Career Direction
                </p>
                <p className="text-xs text-[#C4B0B0] leading-relaxed">
                  {PERSONAL_INFO.careerDirection.slice(0, 5).join(' · ')}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#E5CC8A] flex items-center gap-1.5 mb-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Venture &amp; Education
                </p>
                <p className="text-xs text-[#E8E4E0] leading-relaxed">
                  Founder of ORYNEX (with co-founder Shivaguru) · B.E. CSE at KVCET (2029).
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between text-[10px] text-[#C4B0B0]">
              <span>kavinashk008@gmail.com</span>
              <span className="inline-flex items-center gap-1 text-[#E5CC8A]">
                <RotateCw className="w-3 h-3" />
                Front
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
        Hover to tilt · Click or tap to flip
      </p>
    </div>
  );

  if (embedded) return cardInner;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0E0E]/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="3D Ability Card"
    >
      <div className="relative max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D Ability Card"
            className="absolute -top-12 right-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        )}
        {cardInner}
      </div>
    </div>
  );
};
