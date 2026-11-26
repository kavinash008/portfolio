import React from 'react';
import { Terminal, Cpu, Compass, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#E5E1D5] bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
            <span>01. Background & Perspective</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#123B2F] font-serif">
            About Me
          </h2>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Main Prose Text (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-left">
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
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F0EEE6]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">B.E. Computer Science Engineering</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F0EEE6]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">Public GitHub Repositories</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F0EEE6]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">Full-Stack & REST APIs</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F0EEE6]">
                <CheckCircle2 className="w-4 h-4 text-[#175C46] shrink-0" />
                <span className="font-semibold">ESP32 & Hardware Interfacing</span>
              </div>
            </div>
          </div>

          {/* Practical Focus Areas (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] transition-all duration-200 shadow-xs">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="p-2.5 rounded-xl bg-[#123B2F]/10 text-[#123B2F]">
                  <Terminal className="w-5 h-5 text-[#123B2F]" />
                </div>
                <h3 className="text-base font-bold text-[#123B2F] font-serif">
                  Software & Web Development
                </h3>
              </div>
              <p className="text-sm text-[#575E55] leading-relaxed">
                Building responsive web applications using React, TypeScript, Node.js, and Express—focusing on clean component architecture and reliable server routing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] transition-all duration-200 shadow-xs">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="p-2.5 rounded-xl bg-[#123B2F]/10 text-[#123B2F]">
                  <Cpu className="w-5 h-5 text-[#175C46]" />
                </div>
                <h3 className="text-base font-bold text-[#123B2F] font-serif">
                  Hardware & IoT Experimentation
                </h3>
              </div>
              <p className="text-sm text-[#575E55] leading-relaxed">
                Programming ESP32 microcontrollers with embedded C++ to interface ultrasonic sensors, dual motor drivers, and relay circuits for autonomous physical computing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] transition-all duration-200 shadow-xs">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="p-2.5 rounded-xl bg-[#123B2F]/10 text-[#123B2F]">
                  <Compass className="w-5 h-5 text-[#C6A15B]" />
                </div>
                <h3 className="text-base font-bold text-[#123B2F] font-serif">
                  AI-Assisted Civic Workflows
                </h3>
              </div>
              <p className="text-sm text-[#575E55] leading-relaxed">
                Exploring structured language models and classification heuristics to automate time-critical municipal grievance sorting and SLA response calculation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
