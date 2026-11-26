import React from 'react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#E5E1D5] bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 text-left reveal">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
            <span>04. Academic & Technical Progression</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#123B2F] font-serif">
            Engineering Journey
          </h2>
          <p className="text-sm sm:text-base text-[#575E55] mt-2 max-w-xl leading-relaxed">
            How my coursework at Karpaga Vinayaga College of Engineering and Technology, personal projects, and awards have progressed year by year.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-[#123B2F]/20 ml-4 md:ml-32 space-y-12">
          {JOURNEY_MILESTONES.map((milestone, idx) => (
            <div key={milestone.year} className={`relative pl-8 md:pl-10 group text-left reveal delay-${((idx % 4) + 1) * 100}`}>
              {/* Timeline marker */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#FAF9F5] border-3 border-[#123B2F] group-hover:border-[#C6A15B] group-hover:bg-[#123B2F] transition-all duration-300 shadow-2xs group-hover:scale-110" />

              {/* Year Label (Desktop floating left) */}
              <div className="md:absolute md:-left-32 md:top-0 text-left md:text-right w-24 mb-2 md:mb-0">
                <span className="text-base font-mono font-bold text-[#123B2F] block">
                  {milestone.year}
                </span>
                <p className="text-[11px] text-[#8A9287] font-mono hidden md:block">
                  Stage 0{idx + 1}
                </p>
              </div>

              {/* Card Container */}
              <div className="p-7 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] hover:-translate-y-1 transition-all duration-300 shadow-xs hover:shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="text-lg font-bold text-[#123B2F] font-serif">
                    {milestone.title}
                  </h3>
                  <span className="text-xs font-mono font-semibold text-[#175C46] bg-[#F0EEE6] px-2.5 py-1 rounded-md">
                    {milestone.phase}
                  </span>
                </div>

                <p className="text-sm text-[#575E55] leading-relaxed mt-2.5">
                  {milestone.description}
                </p>

                {/* Key Projects & Tech */}
                <div className="mt-6 pt-4 border-t border-[#E5E1D5] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[#8A9287] font-semibold uppercase tracking-wider block mb-1">
                      Key Explorations:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[#242923]">
                      {milestone.keyProjects.map((p, i) => (
                        <React.Fragment key={p}>
                          <span className="font-semibold text-[#123B2F]">{p}</span>
                          {i < milestone.keyProjects.length - 1 && <span className="text-[#C6A15B]">·</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[#8A9287] font-semibold uppercase tracking-wider block mb-1">
                      Stack & Tooling:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[#175C46]">
                      {milestone.technologies.map((t, i) => (
                        <React.Fragment key={t}>
                          <span className="font-medium">{t}</span>
                          {i < milestone.technologies.length - 1 && <span className="text-[#C6A15B]">·</span>}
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
