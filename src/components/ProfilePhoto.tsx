import React, { useState } from 'react';

const PRIMARY_PORTRAIT_URL =
  '/assets/aistudio/WhatsApp_Image_2026-10-15_at_11.02.24_AM_a52289c7.jpeg';
const SECONDARY_PORTRAIT_URL = '/kavinash-portrait.jpeg';

export const ProfilePhoto: React.FC = () => {
  const [imgSrc, setImgSrc] = useState<string>(PRIMARY_PORTRAIT_URL);

  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[390px] mx-auto select-none portrait-reveal is-revealed">
      {/* Subtle Offset Champagne Hairline Frame */}
      <div
        aria-hidden="true"
        className="absolute top-3 left-3 -right-3 -bottom-3 border border-[#E0C68F]/40 rounded-sm pointer-events-none"
      />

      {/* Editorial Portrait Container */}
      <div className="relative rounded-sm overflow-hidden border border-[#E0C68F]/55 bg-[#112250] shadow-2xl">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#112250]">
          <img
            src={imgSrc}
            alt="Kavinash K — Computer Science and Engineering Student"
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
            className="w-full h-full object-cover object-top block transition-transform duration-700 ease-out hover:scale-[1.02]"
          />

          {/* Subtle Bottom Vignette */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#112250]/95 via-[#112250]/45 to-transparent pointer-events-none" />

          {/* Clean Editorial Caption */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
            <div className="px-3 py-1.5 rounded-sm bg-[#112250]/90 border border-[#E0C68F]/40">
              <span className="text-xs font-serif font-semibold tracking-wide text-[#F5F0E9]">
                Kavinash K
              </span>
            </div>
            <span className="text-[11px] font-label font-medium uppercase tracking-widest text-[#E0C68F] bg-[#112250]/90 px-2.5 py-1.5 rounded-sm border border-[#E0C68F]/30">
              B.E. CSE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
