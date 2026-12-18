import React from 'react';
import { Compass } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AbilityCard3D } from './AbilityCard3D';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 reveal">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] mb-2">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)] max-w-2xl">
            {PERSONAL_INFO.aboutHeading}
          </h2>
        </div>

        {/* Two-Column Story + Interactive 3D Identity Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Authentic Personal Story & Career Direction (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-left reveal delay-75">
            <p className="text-lg sm:text-xl text-[var(--fg)] font-medium leading-relaxed">
              {PERSONAL_INFO.aboutStory[0]}
            </p>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              {PERSONAL_INFO.aboutStory[1]}
            </p>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              {PERSONAL_INFO.aboutStory[2]}
            </p>

            {/* Career Direction */}
            <div className="pt-5 border-t border-[var(--line)]">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                <Compass className="w-3.5 h-3.5" />
                <span>Career Direction</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.careerDirection.map((area) => (
                  <span
                    key={area}
                    className="px-3.5 py-1.5 rounded-full bg-[var(--panel)] border border-[var(--line)] text-xs text-[var(--fg)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Interactive 3D Ability Card (Col 5) */}
          <div className="lg:col-span-5 flex justify-center reveal delay-150">
            <AbilityCard3D embedded />
          </div>
        </div>
      </div>
    </section>
  );
};
