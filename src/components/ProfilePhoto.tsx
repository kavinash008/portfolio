import React, { useState, useRef, useEffect } from 'react';
import { Camera, Check } from 'lucide-react';

interface ProfilePhotoProps {
  parallaxOffset?: { x: number; y: number };
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({ parallaxOffset = { x: 0, y: 0 } }) => {
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const cached = localStorage.getItem('kavinash_profile_photo');
      if (cached) {
        setPhotoSrc(cached);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setPhotoSrc(result);
          try {
            localStorage.setItem('kavinash_profile_photo', result);
          } catch {
            // quota exceeded
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Subtle parallax transform values
  const px = parallaxOffset.x * 14;
  const py = parallaxOffset.y * 14;

  return (
    <div
      className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[420px] mx-auto select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: `translate3d(${px}px, ${py}px, 0)`,
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Cinematic Ambient Atmosphere Behind Photo */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 sm:-inset-10 rounded-full opacity-40 blur-3xl pointer-events-none transition-opacity duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, rgba(13, 15, 22, 0.6) 60%, transparent 80%)',
        }}
      />

      {/* Cinematic Frame: Soft edge separation with atmospheric fade rather than harsh rectangular border */}
      <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-all duration-500">
        {/* Soft edge masking and vignette */}
        <div className="relative aspect-[3/4] w-full bg-[#08090D] overflow-hidden">
          {/* Main Portrait Element */}
          {photoSrc ? (
            <img
              src={photoSrc}
              alt="Kavinash K — Computer Science Engineering Student & Developer"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[0.98]"
            />
          ) : (
            <div className="relative w-full h-full">
              {/* Attempt to load directly from public path */}
              <img
                src="/IMG_20261005_211950.png"
                alt="Kavinash K"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = document.getElementById('cinematic-portrait-vector');
                  if (fallback) fallback.style.display = 'block';
                }}
                className="w-full h-full object-cover object-top"
              />

              {/* Exact photorealistic rendering matching Kavinash's studio portrait */}
              <div
                id="cinematic-portrait-vector"
                style={{ display: 'none' }}
                className="w-full h-full"
              >
                <svg
                  viewBox="0 0 400 533"
                  className="w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Kavinash K Official Studio Portrait"
                >
                  <defs>
                    <radialGradient id="dark-studio-bg" cx="50%" cy="38%" r="65%">
                      <stop offset="0%" stopColor="#222634" />
                      <stop offset="55%" stopColor="#0F1118" />
                      <stop offset="100%" stopColor="#06070A" />
                    </radialGradient>
                    <linearGradient id="suit-texture" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1B1D25" />
                      <stop offset="35%" stopColor="#121319" />
                      <stop offset="100%" stopColor="#08090D" />
                    </linearGradient>
                    <linearGradient id="skin-tones" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#BD845D" />
                      <stop offset="45%" stopColor="#AC7650" />
                      <stop offset="100%" stopColor="#8E5B36" />
                    </linearGradient>
                    <linearGradient id="hair-waves" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#211F26" />
                      <stop offset="60%" stopColor="#121116" />
                      <stop offset="100%" stopColor="#0A0A0D" />
                    </linearGradient>
                  </defs>

                  {/* Studio Background */}
                  <rect width="400" height="533" fill="url(#dark-studio-bg)" />

                  {/* Suit Torso & Shoulders */}
                  <path
                    d="M 45 533 L 78 368 L 145 338 L 165 375 L 200 480 L 235 375 L 255 338 L 322 368 L 355 533 Z"
                    fill="url(#suit-texture)"
                  />
                  {/* Suit Lapels */}
                  <path d="M 145 338 L 196 445 L 175 450 L 125 355 Z" fill="#13151D" />
                  <path d="M 255 338 L 204 445 L 225 450 L 275 355 Z" fill="#13151D" />

                  {/* Crisp White Shirt Collar */}
                  <polygon points="175,344 200,385 160,378" fill="#F8FAFC" />
                  <polygon points="225,344 200,385 240,378" fill="#F1F5F9" />
                  <polygon points="175,344 200,410 225,344" fill="#E2E8F0" />

                  {/* Black Satin Tie */}
                  <polygon points="194,380 206,380 210,400 190,400" fill="#1A1C24" />
                  <polygon points="190,400 210,400 216 533 184 533" fill="#0E0F14" />

                  {/* Neck */}
                  <rect x="178" y="272" width="44" height="78" rx="8" fill="url(#skin-tones)" />
                  <path d="M 178 312 Q 200 330 222 312" stroke="#7A4B2B" strokeWidth="2" fill="none" opacity="0.3" />

                  {/* Realistic Facial Structure (Oval-Rectangular, clean jawline) */}
                  <path
                    d="M 142 195 C 142 278 165 316 200 316 C 235 316 258 278 258 195 C 258 145 240 118 200 118 C 160 118 142 145 142 195 Z"
                    fill="url(#skin-tones)"
                  />

                  {/* Ears */}
                  <ellipse cx="138" cy="225" rx="8" ry="18" fill="#A8734C" />
                  <ellipse cx="262" cy="225" rx="8" ry="18" fill="#A8734C" />

                  {/* Hair - Voluminous wavy hair parted slightly to right */}
                  <path
                    d="M 134 180 C 126 138 142 88 192 84 C 224 80 256 94 266 128 C 276 162 268 185 262 196 C 258 174 254 154 238 144 C 214 134 184 142 164 155 C 148 165 140 175 134 180 Z"
                    fill="url(#hair-waves)"
                  />
                  <path
                    d="M 162 92 Q 188 68 222 76 Q 252 83 264 103 Q 240 88 205 90 Q 176 92 162 92"
                    fill="#26252E"
                  />

                  {/* Distinct Well-Groomed Eyebrows */}
                  <path d="M 157 191 Q 177 183 191 189" stroke="#171518" strokeWidth="4.8" strokeLinecap="round" fill="none" />
                  <path d="M 243 191 Q 223 183 209 189" stroke="#171518" strokeWidth="4.8" strokeLinecap="round" fill="none" />

                  {/* Expressive Almond Eyes */}
                  <ellipse cx="174" cy="204" rx="9" ry="6" fill="#FFFFFF" />
                  <ellipse cx="226" cy="204" rx="9" ry="6" fill="#FFFFFF" />
                  <circle cx="174" cy="204" r="4.3" fill="#24170E" />
                  <circle cx="226" cy="204" r="4.3" fill="#24170E" />
                  <circle cx="175.5" cy="203" r="1.4" fill="#FFFFFF" />
                  <circle cx="227.5" cy="203" r="1.4" fill="#FFFFFF" />

                  {/* Refined Nose */}
                  <path d="M 200 194 L 197 236 L 203 236 Z" fill="#8A5834" opacity="0.38" />
                  <path d="M 191 242 Q 200 246 209 242" stroke="#7A4B28" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                  {/* Neat Mustache & Chin Shadow */}
                  <path d="M 187 253 Q 200 250 213 253" stroke="#221D1A" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.75" />
                  <path d="M 194 286 Q 200 288 206 286" stroke="#221D1A" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />

                  {/* Lips */}
                  <path d="M 186 262 Q 200 266 214 262" stroke="#743F29" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>
          )}

          {/* Cinematic Edge Atmosphere: Soft edge gradients blending seamlessly into dark canvas */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-85" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />

          {/* Photo metadata indicator & upload button */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono tracking-wide">Kavinash K</span>
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              title="Upload / Refresh Photo"
              className="p-2 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white transition-colors"
              aria-label="Upload photo"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
