import React, { useState, useEffect, useRef } from 'react';
import { Award, GraduationCap, History } from 'lucide-react';
import { JOURNEY_MILESTONES, ACHIEVEMENTS, PERSONAL_INFO } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll-spy via IntersectionObserver for sticky odometer year (zero layout thrashing)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-index');
            if (idxAttr !== null) {
              setActiveIndex(Number(idxAttr));
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentMilestone = JOURNEY_MILESTONES[activeIndex] || JOURNEY_MILESTONES[0];
  const progressPct = ((activeIndex + 1) / JOURNEY_MILESTONES.length) * 100;

  return (
    <section
      id="journey"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[var(--line)] story-surface text-[var(--fg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Sticky Left + Scrolling Right Story Layout (Reference /my-story pattern) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Left Stage (Col 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 text-left relative">
            {/* Subtle Technical Dial Backdrop */}
            <svg
              aria-hidden="true"
              className="absolute -top-6 -left-6 w-64 h-64 text-[var(--line)] pointer-events-none"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
              <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="0.75" />
              <circle cx="100" cy="100" r="36" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" />
            </svg>

            <div className="relative z-10 space-y-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                My Story
              </span>

              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)]">
                Let&rsquo;s go back in time.
              </h2>

              {/* Giant Odometer Year Display */}
              <div className="pt-2">
                <p
                  key={currentMilestone.period}
                  className="text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--fg)] leading-none transition-opacity duration-300"
                >
                  {currentMilestone.period}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)] mt-2 font-semibold">
                  {currentMilestone.focus}
                </p>
              </div>

              {/* Chapter Counter + Progress Bar */}
              <div className="pt-4 max-w-xs space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Chapter</span>
                  </span>
                  <span className="font-semibold text-[var(--fg)]">
                    0{activeIndex + 1} / 0{JOURNEY_MILESTONES.length}
                  </span>
                </div>
                <div className="h-[2px] w-full bg-[var(--line)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Chapters beside Vertical Rail (Col 7) */}
          <div className="lg:col-span-7 relative border-l border-[var(--line)] ml-3 sm:ml-4 space-y-8">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={milestone.period}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative pl-8 sm:pl-10 text-left cursor-pointer transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-90'
                  }`}
                >
                  {/* Vertical Track Node */}
                  <div
                    className={`absolute -left-[6.5px] top-2 w-3 h-3 rounded-full border-2 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[var(--accent)] border-[var(--accent)]'
                        : 'bg-[var(--bg)] border-[var(--muted)]'
                    }`}
                  />

                  <div
                    className={`p-6 rounded-2xl border transition-colors duration-200 ${
                      isActive
                        ? 'bg-[var(--card)] border-[var(--accent)]'
                        : 'bg-[var(--panel)] border-[var(--line)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        {milestone.period}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] bg-[var(--bg)] border border-[var(--line)] px-2.5 py-1 rounded-full">
                        {milestone.focus}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[var(--fg)] mb-3">
                      {milestone.title}
                    </h3>

                    <ul className="space-y-1.5 text-sm text-[var(--muted)] leading-relaxed">
                      {milestone.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="text-[var(--accent)] mt-0.5">·</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-3 border-t border-[var(--line)] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="text-[var(--muted)] uppercase tracking-wider text-[10px] mr-1">
                        Focus:
                      </span>
                      {milestone.technologies.map((tech, i) => (
                        <React.Fragment key={tech}>
                          <span className="text-[var(--fg)] font-medium">{tech}</span>
                          {i < milestone.technologies.length - 1 && (
                            <span className="text-[var(--muted)]">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separate Education & Achievements Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left reveal delay-150">
          {/* Education Block (Col 5) */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[var(--panel)] border border-[var(--line)]">
            <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[var(--line)]">
              <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
              <div>
                <h3 className="text-lg font-semibold text-[var(--fg)] leading-none">
                  Education
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mt-1">
                  Undergraduate Degree
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-semibold text-[var(--fg)]">
                {PERSONAL_INFO.education.degree}
              </h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {PERSONAL_INFO.education.institution}
              </p>
              <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[var(--muted)]">{PERSONAL_INFO.education.location}</span>
                <span className="px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--fg)] font-semibold">
                  Expected Graduation: {PERSONAL_INFO.education.expectedGraduation}
                </span>
              </div>
            </div>
          </div>

          {/* Achievements Block (Col 7) */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-[var(--panel)] border border-[var(--line)]">
            <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[var(--line)]">
              <Award className="w-5 h-5 text-[var(--accent)]" />
              <div>
                <h3 className="text-lg font-semibold text-[var(--fg)] leading-none">
                  Achievements
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mt-1">
                  Competitions &amp; Technical Events
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-[var(--muted)]">
                      {item.year}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-[var(--fg)] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
