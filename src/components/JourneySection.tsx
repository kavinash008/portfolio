import React from 'react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';
import { Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-24 px-6 relative z-10 border-t border-white/[0.06] bg-[#090A0F]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-indigo-400 uppercase mb-3">
            <span className="w-6 h-[1px] bg-indigo-500/60" />
            <span>04. ENGINEERING PROGRESSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
            MY JOURNEY
          </h2>
          <p className="text-base text-slate-300 mt-2 max-w-xl">
            A chronological timeline of how curiosity transformed into code, hardware prototypes, and real problem-solving.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/[0.1] ml-4 md:ml-32 space-y-12">
          {JOURNEY_MILESTONES.map((milestone, idx) => (
            <div key={milestone.year} className="relative pl-8 md:pl-10 group">
              {/* Timeline marker */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090A0F] border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors" />

              {/* Year Label (Desktop floating left) */}
              <div className="md:absolute md:-left-32 md:top-0 text-left md:text-right w-24 mb-2 md:mb-0">
                <span className="text-sm font-mono font-bold text-indigo-300">
                  {milestone.year}
                </span>
                <p className="text-[11px] text-slate-500 font-mono hidden md:block">
                  Milestone 0{idx + 1}
                </p>
              </div>

              {/* Card Container */}
              <div className="p-6 rounded-2xl bg-[#0D0F17] border border-white/[0.08] hover:border-indigo-500/30 transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="text-lg font-bold text-white font-display">
                    {milestone.title}
                  </h3>
                  <span className="text-xs font-mono text-indigo-400">
                    {milestone.phase}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mt-2">
                  {milestone.description}
                </p>

                {/* Key Projects & Tech (Zero-Pill clean typography) */}
                <div className="mt-5 pt-4 border-t border-white/[0.05] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-slate-500 uppercase tracking-wider block mb-1">
                      Key Explorations:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-slate-300">
                      {milestone.keyProjects.map((p, i) => (
                        <React.Fragment key={p}>
                          <span className="text-white font-medium">{p}</span>
                          {i < milestone.keyProjects.length - 1 && <span className="text-slate-600">·</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-500 uppercase tracking-wider block mb-1">
                      Tools & Stack:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-indigo-300">
                      {milestone.technologies.map((t, i) => (
                        <React.Fragment key={t}>
                          <span>{t}</span>
                          {i < milestone.technologies.length - 1 && <span className="text-slate-600">·</span>}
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
