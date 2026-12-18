import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowRight, Download, Eye } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG, AVAILABILITY_CONFIG } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';
import { IndianLocalTime } from './IndianLocalTime';

interface HeroProps {
  onOpenAbilityCard: () => void;
  onStartEnquiry: () => void;
}

const FLIP_ROLES = [
  { index: '01', title: 'Software Developer' },
  { index: '02', title: 'Web Developer' },
  { index: '03', title: 'App Developer' },
  { index: '04', title: 'AI & Automation' },
  { index: '05', title: 'Founder of ORYNEX' },
];

export const Hero: React.FC<HeroProps> = ({ onOpenAbilityCard, onStartEnquiry }) => {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % FLIP_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentRole = FLIP_ROLES[roleIdx];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-5 px-4 sm:px-6 lg:px-14 overflow-hidden hero-surface transition-colors duration-300"
      style={{ color: 'var(--fg)' }}
    >
      <div className="max-w-[88rem] mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-6">
        {/* Left Column: Intro, Ring-Bound Flip Pad & Pills (Col 7) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-5">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--muted)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--fg)' }} />
            <span>{PERSONAL_INFO.education.degree} · {PERSONAL_INFO.education.shortInstitution}</span>
          </div>

          {/* Two-tone Reference Headline */}
          <div className="space-y-0.5">
            <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[0.98] tracking-tight">
              Hi, I&rsquo;m Kavinash.
            </h1>
            <p
              className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[0.98] tracking-tight"
              style={{ color: 'var(--fg-soft)' }}
            >
              I am a
            </p>
          </div>

          {/* Ring-Bound Flip Pad (Reference Signature Element) */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setRoleIdx((prev) => (prev + 1) % FLIP_ROLES.length)}
              title="Click to flip role"
              className="relative group text-left w-full max-w-[440px] pt-3 cursor-pointer focus:outline-none"
            >
              {/* Metallic Twin-Wire Rings */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-5 right-5 flex items-center justify-between z-20 pointer-events-none"
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-1.5 h-5 rounded-full bg-gradient-to-b from-white via-[#C4B0B0] to-[#6B5C5C] border border-black/25 shadow-xs"
                  />
                ))}
              </div>

              {/* Layered Pad Stack with Drop Shadow */}
              <div
                className="relative rounded-2xl border p-6 pt-7 transition-transform duration-300 -rotate-[1.5deg] group-hover:rotate-0"
                style={{
                  backgroundColor: 'var(--panel)',
                  borderColor: 'var(--line)',
                  boxShadow: '0 10px 0 rgba(26, 24, 24, 0.9), 0 18px 34px rgba(0, 0, 0, 0.16)',
                }}
              >
                <div className="flex items-end justify-between gap-4">
                  <span className="text-2xl sm:text-4xl font-semibold tracking-tight leading-none" style={{ color: 'var(--fg)' }}>
                    {currentRole.title}
                  </span>
                  <span className="text-[11px] font-medium shrink-0" style={{ color: 'var(--muted)' }}>
                    {currentRole.index} / 0{FLIP_ROLES.length}
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Concise Positioning */}
          <p className="text-sm sm:text-base leading-relaxed max-w-xl pt-2" style={{ color: 'var(--muted)' }}>
            {PERSONAL_INFO.positioning}
          </p>

          {/* Reference Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStartEnquiry}
              className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-sm font-medium shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
              style={{
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-fg)',
              }}
            >
              <span>Let&rsquo;s Collaborate</span>
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--btn-fg)',
                  color: 'var(--btn-bg)',
                }}
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <a
              href="#disciplines"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border text-sm font-medium transition-colors"
              style={{
                borderColor: 'var(--line)',
                color: 'var(--fg)',
              }}
            >
              See my work
            </a>

            {RESUME_CONFIG.isAvailable && (
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={RESUME_CONFIG.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-medium transition-colors hover:opacity-80"
                  style={{
                    borderColor: 'var(--line)',
                    backgroundColor: 'var(--panel)',
                    color: 'var(--fg)',
                  }}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Resume</span>
                </a>

                <a
                  href={RESUME_CONFIG.path}
                  download={RESUME_CONFIG.fileName}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-medium transition-colors hover:opacity-80"
                  style={{
                    borderColor: 'var(--line)',
                    color: 'var(--muted)',
                  }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Portrait with Overlaid "My ability card" Pill (Col 5) */}
        <div className="lg:col-span-5 flex justify-center">
          <ProfilePhoto onOpenAbilityCard={onOpenAbilityCard} />
        </div>
      </div>

      {/* Bottom 3-Column Strip (Matching Reference) */}
      <div
        className="max-w-[88rem] mx-auto w-full pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em]"
        style={{
          borderColor: 'var(--line)',
          color: 'var(--muted)',
        }}
      >
        <span>{AVAILABILITY_CONFIG.statusLabel}</span>
        <span>
          {AVAILABILITY_CONFIG.location} · <IndianLocalTime compact />
        </span>
        <a
          href="#disciplines"
          className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          style={{ color: 'var(--fg)' }}
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
};
