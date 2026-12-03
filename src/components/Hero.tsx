import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone, FileText, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';
import { SilkWaterSurface } from './SilkWaterSurface';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[94vh] flex items-center justify-center pt-28 pb-20 px-6 lg:px-12 overflow-hidden bg-[#080F20] text-[#E8EDF4]"
    >
      {/* Liquid Water & Silk Background */}
      <SilkWaterSurface variant="hero" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
        {/* Left Column: Editorial Introduction (Col 7) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          {/* Eyebrow & Academic Credential */}
          <div className="flex flex-wrap items-center gap-3 reveal is-revealed">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#101F46] border border-[#243F75] text-[#C6A15B] text-[11px] font-label font-semibold uppercase tracking-[0.14em]">
              {PERSONAL_INFO.education} · {PERSONAL_INFO.year}
            </span>
            <span className="text-xs font-label text-[#AEBBCB]">
              {PERSONAL_INFO.college}
            </span>
          </div>

          {/* Editorial Serif Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#E8EDF4] leading-[1.1] font-serif text-balance reveal is-revealed delay-75">
            {PERSONAL_INFO.headline}
          </h1>

          {/* Concise Profile Summary */}
          <p className="text-base sm:text-lg text-[#AEBBCB] font-normal leading-relaxed max-w-2xl reveal is-revealed delay-150">
            {PERSONAL_INFO.description}
          </p>

          {/* Supporting Focus Line */}
          <div className="border-l-2 border-[#C6A15B] pl-4 py-1 reveal is-revealed delay-225">
            <p className="text-sm text-[#AEBBCB] leading-relaxed max-w-xl">
              {PERSONAL_INFO.supportingText}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2 reveal is-revealed delay-300">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-label font-semibold tracking-[0.14em] uppercase text-[#080F20] bg-[#C6A15B] hover:bg-[#E8EDF4] rounded-sm transition-colors duration-200 group"
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {RESUME_CONFIG.isAvailable && (
              <a
                href={RESUME_CONFIG.path}
                target="_blank"
                rel="noopener noreferrer"
                download={RESUME_CONFIG.fileName}
                title="Download Resume (PDF)"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-label font-semibold tracking-[0.14em] uppercase text-[#E8EDF4] bg-[#243F75]/60 hover:bg-[#243F75] border border-[#526985]/60 hover:border-[#C6A15B]/60 rounded-sm transition-colors duration-200"
              >
                <FileText className="w-4 h-4 text-[#C6A15B]" />
                <span>Resume / CV</span>
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-label font-semibold tracking-[0.14em] uppercase text-[#AEBBCB] hover:text-[#E8EDF4] border border-[#526985]/50 hover:border-[#AEBBCB] rounded-sm transition-colors duration-200"
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Direct Channels */}
          <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-label">
            <span className="text-[#526985] uppercase tracking-[0.14em] text-[11px] font-semibold">
              Connect
            </span>
            <span className="text-[#243F75]">|</span>
            <a
              href={PERSONAL_INFO.phoneTel}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#101F46]/80 hover:bg-[#243F75] border border-[#243F75] text-[#E8EDF4] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="p-2 rounded-sm bg-[#101F46]/80 hover:bg-[#243F75] border border-[#243F75] text-[#AEBBCB] hover:text-[#E8EDF4] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="p-2 rounded-sm bg-[#101F46]/80 hover:bg-[#243F75] border border-[#243F75] text-[#AEBBCB] hover:text-[#E8EDF4] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              title={PERSONAL_INFO.email}
              className="p-2 rounded-sm bg-[#101F46]/80 hover:bg-[#243F75] border border-[#243F75] text-[#AEBBCB] hover:text-[#E8EDF4] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Portrait (Col 5) */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <ProfilePhoto />
        </div>
      </div>

      {/* Subtle Scroll Prompt */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 p-2 text-[#526985] hover:text-[#C6A15B] transition-colors z-10"
      >
        <ArrowDown className="w-4 h-4" />
      </a>
    </section>
  );
};
