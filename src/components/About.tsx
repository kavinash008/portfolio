import React from 'react';
import {
  Terminal,
  Cpu,
  Compass,
  CheckCircle2,
  Award,
  Scroll,
  MessageSquare,
  Users,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS, CORE_STRENGTHS } from '../data/portfolioData';

const strengthIcons: Record<string, React.ElementType> = {
  Communication: MessageSquare,
  'Team Collaboration': Users,
  'Problem Solving': Sparkles,
  'Creative Thinking': Lightbulb,
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#E5E1D5] bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 reveal">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
            <span>01. Background & Perspective</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#123B2F] font-serif">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-[#175C46] font-mono font-bold mt-1">
            {PERSONAL_INFO.college} · {PERSONAL_INFO.year}
          </p>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Main Prose Text (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-left reveal delay-100">
            <p className="text-lg sm:text-xl text-[#123B2F] font-medium leading-relaxed font-serif">
              {PERSONAL_INFO.about[0]}
            </p>
            <p className="text-base text-[#575E55] leading-relaxed max-w-2xl">
              {PERSONAL_INFO.about[1]}
            </p>
            <p className="text-base text-[#575E55] leading-relaxed max-w-2xl">
              {PERSONAL_INFO.about[2]}
            </p>

            {/* Verified Technical Badges */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-mono text-[#242923] border-t border-[#E5E1D5]">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">B.E. Computer Science & Eng.</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">Public GitHub Repositories</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">Full-Stack React & Node.js</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">ESP32 & Microcontroller IoT</span>
              </div>
            </div>

            {/* Core Strengths from Resume */}
            <div className="pt-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#123B2F] mb-3">
                Core Strengths
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CORE_STRENGTHS.map((strength) => {
                  const Icon = strengthIcons[strength.title] || Sparkles;
                  return (
                    <div
                      key={strength.title}
                      className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] transition-all duration-200 text-center shadow-2xs hover:shadow-xs group cursor-default"
                    >
                      <div className="w-7 h-7 mx-auto rounded-lg bg-[#123B2F]/10 flex items-center justify-center text-[#123B2F] mb-1.5 group-hover:scale-110 transition-transform">
                        <Icon className="w-4 h-4 text-[#C6A15B]" />
                      </div>
                      <p className="text-xs font-bold text-[#123B2F] font-serif">
                        {strength.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Focus Areas & Certifications (Col 5) */}
          <div className="lg:col-span-5 space-y-4 reveal delay-200">
            {/* Certifications & Awards Box (From Resume) */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#123B2F] to-[#0D2B22] text-[#FAF9F5] border-2 border-[#C6A15B]/50 shadow-lg text-left relative overflow-hidden">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-[#C6A15B]/20 text-[#C6A15B]">
                  <Award className="w-5 h-5 text-[#C6A15B]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#FAF9F5] font-serif">
                    Certifications & Awards
                  </h3>
                  <p className="text-[11px] font-mono text-[#C6A15B]">
                    Academic & Technical Distinction
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C6A15B]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold font-serif text-[#FAF9F5]">
                        {cert.title}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#C6A15B] px-2 py-0.5 rounded bg-[#C6A15B]/20">
                        {cert.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#FAF9F5]/70 mt-1 leading-relaxed">
                      {cert.highlight}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-mono text-[#C6A15B]">
                      {cert.skillsCovered.map((s) => (
                        <span key={s} className="px-1.5 py-0.5 rounded bg-black/30">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Focus Areas */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#123B2F] transition-all duration-200 shadow-xs text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-[#123B2F]/10 text-[#123B2F]">
                  <Terminal className="w-4 h-4 text-[#123B2F]" />
                </div>
                <h3 className="text-sm font-bold text-[#123B2F] font-serif">
                  Web & Full-Stack Engineering
                </h3>
              </div>
              <p className="text-xs text-[#575E55] leading-relaxed">
                Building responsive web platforms with React, Node.js, Express, and Tailwind CSS—such as the KVN Tea Powder store and LAIA Foundation attendance portal.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#123B2F] transition-all duration-200 shadow-xs text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-[#123B2F]/10 text-[#123B2F]">
                  <Cpu className="w-4 h-4 text-[#175C46]" />
                </div>
                <h3 className="text-sm font-bold text-[#123B2F] font-serif">
                  IoT & Sensor Automation
                </h3>
              </div>
              <p className="text-xs text-[#575E55] leading-relaxed">
                Interfacing ESP32 microcontrollers with ultrasonic sensors, motor drivers, and pump relays to prototype real-world agricultural rovers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
