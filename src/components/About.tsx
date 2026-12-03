import React from 'react';
import { Award, CheckCircle2, Terminal, Cpu } from 'lucide-react';
import { PERSONAL_INFO, ACHIEVEMENTS, CORE_STRENGTHS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#D8CBC2] bg-[#F5F0E9] text-[#112250]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 reveal">
          <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#3C5070] mb-2">
            01 · Profile &amp; Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#112250] font-serif">
            About Me
          </h2>
          <p className="text-sm font-label text-[#3C5070] mt-1.5">
            {PERSONAL_INFO.college} · {PERSONAL_INFO.year}
          </p>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Narrative & Core Strengths (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-left reveal delay-75">
            <p className="text-xl sm:text-2xl text-[#112250] font-medium leading-relaxed font-serif">
              {PERSONAL_INFO.about[0]}
            </p>
            <p className="text-base text-[#3C5070] leading-relaxed max-w-2xl">
              {PERSONAL_INFO.about[1]}
            </p>
            <p className="text-base text-[#3C5070] leading-relaxed max-w-2xl">
              {PERSONAL_INFO.about[2]}
            </p>

            {/* Factual Focus Pillars */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#D8CBC2]">
              <div className="p-4 rounded-sm bg-[#F5F0E9] border border-[#D8CBC2]">
                <div className="flex items-center gap-2.5 mb-2">
                  <Terminal className="w-4 h-4 text-[#112250]" />
                  <h3 className="text-base font-semibold text-[#112250] font-serif">
                    Web &amp; Application Development
                  </h3>
                </div>
                <p className="text-xs text-[#3C5070] leading-relaxed">
                  Building full-stack student and business tools with HTML, CSS, JavaScript, React, Node.js, and MongoDB.
                </p>
              </div>

              <div className="p-4 rounded-sm bg-[#F5F0E9] border border-[#D8CBC2]">
                <div className="flex items-center gap-2.5 mb-2">
                  <Cpu className="w-4 h-4 text-[#112250]" />
                  <h3 className="text-base font-semibold text-[#112250] font-serif">
                    Embedded &amp; Automation Workflows
                  </h3>
                </div>
                <p className="text-xs text-[#3C5070] leading-relaxed">
                  Programming ESP32 microcontrollers in C++ with ultrasonic sensors and relays, alongside learning software automation.
                </p>
              </div>
            </div>

            {/* Core Strengths */}
            <div className="pt-4">
              <h3 className="text-[11px] font-label font-semibold uppercase tracking-[0.18em] text-[#3C5070] mb-3">
                Core Strengths
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CORE_STRENGTHS.map((strength) => (
                  <div
                    key={strength.title}
                    className="flex items-start gap-2.5 p-3.5 rounded-sm bg-white/55 border border-[#D8CBC2] hover:border-[#3C5070] transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#112250] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#112250] font-serif leading-tight">
                        {strength.title}
                      </p>
                      <p className="text-xs text-[#3C5070] mt-1 leading-relaxed">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Achievements & Certifications (Col 5) */}
          <div className="lg:col-span-5 space-y-5 reveal delay-150">
            <div className="p-6 sm:p-7 rounded-sm bg-[#112250] text-[#F5F0E9] border border-[#E0C68F]/45 text-left">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/15">
                <Award className="w-5 h-5 text-[#E0C68F]" />
                <div>
                  <h3 className="text-lg font-semibold text-[#F5F0E9] font-serif leading-none">
                    Achievements &amp; Certifications
                  </h3>
                  <p className="text-[11px] font-label uppercase tracking-[0.14em] text-[#E0C68F] mt-1">
                    Verified Credentials
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-sm bg-[#3C5070]/35 border border-white/10 hover:border-[#E0C68F]/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-base font-semibold text-[#F5F0E9] font-serif">
                        {item.title}
                      </h4>
                      <span className="text-[10px] font-label font-semibold uppercase tracking-wider text-[#112250] bg-[#E0C68F] px-2 py-0.5 rounded-sm shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[11px] font-label text-[#E0C68F] mt-1">
                      {item.context} · {item.durationOrYear}
                    </p>
                    <p className="text-xs text-[#F5F0E9]/80 mt-2 leading-relaxed">
                      {item.details}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className="text-[10px] font-label text-[#F5F0E9]/90 px-2 py-0.5 rounded-sm bg-[#112250]/80 border border-white/10"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
