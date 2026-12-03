import React from 'react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#D8CBC2] bg-[#D8CBC2]/22 text-[#112250]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 text-left reveal">
          <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#3C5070] block mb-2">
            04 · Progression
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#112250] font-serif">
            Learning &amp; Project Timeline
          </h2>
          <p className="text-sm sm:text-base text-[#3C5070] mt-2 max-w-xl leading-relaxed">
            How my coursework at Karpaga Vinayaga College of Engineering and Technology and personal projects have progressed.
          </p>
        </div>

        {/* Editorial Timeline */}
        <div className="relative border-l border-[#112250]/25 ml-4 md:ml-36 space-y-10">
          {JOURNEY_MILESTONES.map((milestone, idx) => (
            <div
              key={milestone.year}
              className={`relative pl-8 md:pl-10 group text-left reveal delay-${((idx % 3) + 1) * 75}`}
            >
              {/* Timeline Marker */}
              <div className="absolute -left-[6.5px] top-2 w-3 h-3 rounded-full bg-[#F5F0E9] border-2 border-[#112250] group-hover:bg-[#E0C68F] group-hover:border-[#112250] transition-colors duration-200" />

              {/* Year Column (Desktop) */}
              <div className="md:absolute md:-left-36 md:top-0.5 text-left md:text-right w-28 mb-2 md:mb-0">
                <span className="text-base font-serif font-semibold text-[#112250] block">
                  {milestone.year}
                </span>
                <p className="text-[10px] font-label uppercase tracking-wider text-[#3C5070] hidden md:block mt-0.5">
                  {milestone.stage}
                </p>
              </div>

              {/* Milestone Card */}
              <div className="p-6 sm:p-7 rounded-sm bg-[#F5F0E9] border border-[#D8CBC2] hover:border-[#112250] transition-colors duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#112250] font-serif">
                    {milestone.title}
                  </h3>
                  <span className="text-[10px] font-label font-semibold uppercase tracking-wider text-[#112250] bg-[#D8CBC2]/45 px-2.5 py-1 rounded-sm self-start sm:self-auto">
                    {milestone.stage}
                  </span>
                </div>

                <p className="text-sm text-[#3C5070] leading-relaxed mt-2">
                  {milestone.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#D8CBC2] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-label">
                  <div>
                    <span className="text-[#3C5070] uppercase tracking-wider text-[10px] block mb-1">
                      Related Work
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[#112250]">
                      {milestone.keyProjects.map((p, i) => (
                        <React.Fragment key={p}>
                          <span className="font-semibold">{p}</span>
                          {i < milestone.keyProjects.length - 1 && (
                            <span className="text-[#D8CBC2]">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[#3C5070] uppercase tracking-wider text-[10px] block mb-1">
                      Technologies
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[#3C5070]">
                      {milestone.technologies.map((t, i) => (
                        <React.Fragment key={t}>
                          <span className="font-medium text-[#112250]">{t}</span>
                          {i < milestone.technologies.length - 1 && (
                            <span className="text-[#D8CBC2]">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
