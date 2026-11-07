import React from 'react';
import { Terminal, Cpu, Compass, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 relative z-10 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
            <span>01. About</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            About Me
          </h2>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Main Prose Text (Col 7) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
              {PERSONAL_INFO.about[0]}
            </p>
            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.about[1]}
            </p>
            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.about[2]}
            </p>

            {/* Clean Unboxed Metadata Indicators */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-mono text-slate-300 border-t border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>B.E. Computer Science Engineering</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Public GitHub Repositories</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Web & Full-Stack Projects</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ESP32 & Sensor Prototyping</span>
              </div>
            </div>
          </div>

          {/* Practical Focus Areas (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-2.5 mb-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <h3 className="text-base font-semibold text-white">
                  Software & Web Development
                </h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Building web applications with HTML, CSS, JavaScript, React, and Node.js—ranging from campus service portals to attendance and e-commerce tools.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-2.5 mb-2">
                <Cpu className="w-4 h-4 text-sky-400" />
                <h3 className="text-base font-semibold text-white">
                  Hardware & IoT Experimentation
                </h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Interfacing ESP32 microcontrollers with ultrasonic sensors, motor drivers, and relay pumps to test practical automation prototypes.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-2.5 mb-2">
                <Compass className="w-4 h-4 text-violet-400" />
                <h3 className="text-base font-semibold text-white">
                  AI-Assisted Application Workflows
                </h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Exploring how language models and structured APIs can be integrated into practical utilities such as civic complaint triage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
