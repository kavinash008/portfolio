import React, { useState } from 'react';

const PRIMARY_PORTRAIT_URL =
  '/assets/aistudio/WhatsApp_Image_2026-10-15_at_11.02.24_AM_a52289c7.jpeg';
const SECONDARY_PORTRAIT_URL = '/kavinash-portrait.jpeg';

export const ProfilePhoto: React.FC = () => {
  const [imgSrc, setImgSrc] = useState<string>(PRIMARY_PORTRAIT_URL);

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[370px] lg:max-w-[400px] mx-auto select-none">
      {/* Subtle Architectural Backing Layer - Champagne Gold & Forest Green Accents */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 sm:-inset-4 rounded-3xl bg-gradient-to-br from-[#C6A15B]/30 via-[#123B2F]/15 to-transparent blur-md opacity-60 pointer-events-none"
      />

      {/* Editorial Portrait Frame */}
      <div className="relative rounded-2xl overflow-hidden border-2 border-[#123B2F] bg-[#F0EEE6] shadow-xl">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FAF9F5]">
          <img
            src={imgSrc}
            alt="Kavinash K — Computer Science Engineering Student & Developer"
            width={800}
            height={1066}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() => {
              if (imgSrc !== SECONDARY_PORTRAIT_URL) {
                setImgSrc(SECONDARY_PORTRAIT_URL);
              }
            }}
            className="w-full h-full object-cover object-top block transition-transform duration-500 hover:scale-[1.02]"
          />

          {/* Subtle Bottom Vignette Blend into Brand Forest Green */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#123B2F]/90 via-[#123B2F]/40 to-transparent pointer-events-none" />

          {/* Editorial Identity Caption */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF9F5]/90 backdrop-blur-xs border border-[#C6A15B]/50 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#175C46] animate-pulse" />
              <span className="text-xs font-bold tracking-wide text-[#123B2F]">
                Kavinash K
              </span>
            </div>
            <span className="text-[11px] font-mono font-semibold text-[#FAF9F5] bg-[#123B2F]/85 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-[#C6A15B]/30">
              B.E. CSE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
