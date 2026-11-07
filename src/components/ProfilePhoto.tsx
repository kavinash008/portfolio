import React, { useState } from 'react';

interface ProfilePhotoProps {
  parallaxOffset?: { x: number; y: number };
}

const PRIMARY_PORTRAIT_URL =
  '/assets/aistudio/WhatsApp_Image_2026-10-15_at_11.02.24_AM_a52289c7.jpeg';
const SECONDARY_PORTRAIT_URL = '/kavinash-portrait.jpeg';

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  parallaxOffset = { x: 0, y: 0 },
}) => {
  const [imgSrc, setImgSrc] = useState<string>(PRIMARY_PORTRAIT_URL);

  // Subtle parallax transform values (0.15x factor)
  const px = parallaxOffset.x * 12;
  const py = parallaxOffset.y * 12;

  return (
    <div
      className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[410px] mx-auto select-none"
      style={{
        transform: `translate3d(${px}px, ${py}px, 0)`,
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Subtle Ambient Atmosphere Behind Portrait */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 sm:-inset-10 rounded-full opacity-35 blur-3xl pointer-events-none transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, rgba(13, 15, 22, 0.55) 60%, transparent 80%)',
        }}
      />

      {/* Cinematic Portrait Frame */}
      <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] bg-[#08090D]">
        <div className="relative aspect-[3/4] w-full bg-[#08090D] overflow-hidden">
          <img
            src={imgSrc}
            alt="Kavinash K — Computer Science Engineering Student and Developer"
            width={800}
            height={1066}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            onError={() => {
              if (imgSrc !== SECONDARY_PORTRAIT_URL) {
                setImgSrc(SECONDARY_PORTRAIT_URL);
              }
            }}
            className="w-full h-full object-cover object-top block"
          />

          {/* Subtle Bottom Edge Blending into Dark Canvas */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505]/90 via-[#050505]/30 to-transparent pointer-events-none" />

          {/* Clean Identity Caption */}
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium tracking-wide">Kavinash K</span>
            </div>
            <span className="text-[11px] font-mono text-slate-300 bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/[0.06]">
              B.E. CSE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
