import React from 'react';
import { Terminal, Cpu, Compass, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-28 px-6 lg:px-12 relative z-10 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-slate-400 uppercase mb-3">
            <span className="w-6 h-[1px] bg-indigo-500/80" />
            <span>01. BACKGROUND & PHILOSOPHY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display">
            WHO AM I?
          </h2>
        </div>

        {/* Editorial Layout: Large Typography & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Prose Text (Col 7) */}
          <div className="lg:col-span-7 space-y-7">
            <p className="text-xl sm:text-2xl text-white font-medium leading-relaxed font-sans text-balance">
              I'm <span className="text-indigo-300 font-semibold">Kavinash</span>, a Computer Science Engineering student interested in building practical digital solutions.
            </p>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              I enjoy exploring web development, AI, IoT and modern development tools while turning ideas into working projects.
            </p>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed border-l-2 border-indigo-500/50 pl-5 italic">
              "Most of my learning happens by building — experimenting with interfaces, solving problems, understanding how systems work and continuously improving my technical skills."
            </p>

            {/* Clean Unboxed Metadata Indicators */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Computer Science Undergrad</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Active Open Source Contributor</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ESP32 Hardware Prototyper</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparent Student Brand</span>
              </div>
            </div>
          </div>

          {/* Editorial Pillars (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <h3 className="text-base font-bold text-white font-display">
                  Hands-On Prototyping
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Turning engineering concepts into working software — from full-stack web portals to responsive camera utilities.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Cpu className="w-4 h-4 text-sky-400" />
                <h3 className="text-base font-bold text-white font-display">
                  Hardware & Software Synergy
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Connecting physical microcontrollers (ESP32) and sensors to web telemetry interfaces for agricultural applications.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Compass className="w-4 h-4 text-violet-400" />
                <h3 className="text-base font-bold text-white font-display">
                  Continuous Growth
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Exploring cutting-edge tools, Google AI Studio, and modern reactive frameworks with honesty and curiosity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
