import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ProfilePhotoProps {
  onOpenAbilityCard?: () => void;
}

const PRIMARY_PORTRAIT_URL =
  '/assets/aistudio/WhatsApp_Image_2026-10-15_at_11.02.24_AM_a52289c7.jpeg';
const SECONDARY_PORTRAIT_URL = '/kavinash-portrait.jpeg';

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({ onOpenAbilityCard }) => {
  const [imgSrc, setImgSrc] = useState<string>(PRIMARY_PORTRAIT_URL);

  return (
    <div className="relative w-full max-w-[310px] sm:max-w-[360px] lg:max-w-[400px] mx-auto select-none">
      {/* Editorial Portrait Container */}
      <div
        className="relative rounded-2xl overflow-hidden border shadow-2xl"
        style={{
          borderColor: 'var(--line)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden">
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
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A1818]/80 via-[#1A1818]/25 to-transparent pointer-events-none" />

          {/* Overlaid "My ability card" Pill (Reference /home placement) */}
          {onOpenAbilityCard && (
            <button
              type="button"
              onClick={onOpenAbilityCard}
              className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1818]/85 hover:bg-[#1A1818] text-[#E8E4E0] text-xs font-medium ring-1 ring-white/25 ring-offset-2 ring-offset-black/20 shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E5CC8A]" />
              <span>My ability card</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
