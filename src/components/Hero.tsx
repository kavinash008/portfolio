import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone, FileText, ArrowUpRight, Sparkles, Award } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-6 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center z-10">
        {/* Left Column: Professional Identity & Editorial Headline (Col 7) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          {/* Identity Tag & Coursework Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#123B2F]/10 border border-[#123B2F]/20 text-[#123B2F] text-xs font-mono font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#175C46] animate-pulse" />
              {PERSONAL_INFO.education} · {PERSONAL_INFO.year}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F0EEE6] border border-[#E5E1D5] text-[#575E55] text-xs font-mono">
              <Award className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>1st Place — Web Creation Award</span>
            </span>
          </div>

          {/* College Sub-Heading */}
          <p className="text-xs sm:text-sm font-mono text-[#175C46] font-bold tracking-wide">
            {PERSONAL_INFO.college}
          </p>

          {/* Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#123B2F] leading-[1.12] font-serif text-balance">
            {PERSONAL_INFO.headline}
          </h1>

          {/* Description from Resume Profile */}
          <p className="text-base sm:text-lg text-[#575E55] font-normal leading-relaxed max-w-2xl">
            {PERSONAL_INFO.description}
          </p>

          {/* Supporting Highlight Bar */}
          <div className="border-l-3 border-[#C6A15B] pl-4 py-1.5 bg-[#F0EEE6]/40 rounded-r-xl">
            <p className="text-sm font-medium text-[#242923] leading-relaxed max-w-xl">
              {PERSONAL_INFO.supportingText}
            </p>
          </div>

          {/* Primary Action Button Cluster (Projects + Resume + Contact) */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide uppercase text-[#FAF9F5] bg-[#123B2F] hover:bg-[#175C46] rounded-xl transition-all duration-200 active:scale-[0.98] shadow-md hover:shadow-lg hover:shadow-[#123B2F]/20 border border-[#C6A15B]/40 group"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4 text-[#C6A15B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Direct Resume / CV CTA */}
            <a
              href={RESUME_CONFIG.path}
              target="_blank"
              rel="noopener noreferrer"
              download={RESUME_CONFIG.fileName}
              title="Download Kavinash K Resume (PDF)"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide uppercase text-[#123B2F] bg-[#FFFFFF] hover:bg-[#F0EEE6] border-2 border-[#C6A15B] rounded-xl transition-all duration-200 active:scale-[0.98] shadow-xs hover:shadow-md hover:shadow-[#C6A15B]/20"
            >
              <FileText className="w-4 h-4 text-[#C6A15B]" />
              <span>Resume / CV (PDF)</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide uppercase text-[#242923] bg-[#F0EEE6] hover:bg-[#E5E1D5] border border-[#E5E1D5] rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Social Profiles & Direct Communication Affordances */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <span className="text-xs text-[#575E55] font-mono uppercase tracking-wider font-semibold">
              Direct Contact:
            </span>
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.phoneTel}
                title={`Call ${PERSONAL_INFO.phone}`}
                aria-label="Direct Phone"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-bold text-[#123B2F] bg-[#FFFFFF] hover:bg-[#F0EEE6] border border-[#E5E1D5] transition-all shadow-xs"
              >
                <Phone className="w-3.5 h-3.5 text-[#175C46]" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>

              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Message on WhatsApp"
                aria-label="WhatsApp Message"
                className="p-2.5 rounded-lg text-[#175C46] hover:text-[#123B2F] hover:bg-[#F0EEE6] border border-[#E5E1D5] transition-all shadow-xs"
              >
                <span className="text-xs font-bold font-mono">WA</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] border border-[#E5E1D5] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] border border-[#E5E1D5] transition-all"
              >
                <Linkedin className="w-4 h-4 text-[#0A66C2]" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                title={`Email: ${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="p-2.5 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] border border-[#E5E1D5] transition-all"
              >
                <Mail className="w-4 h-4 text-[#C6A15B]" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Authentic Portrait (Col 5) */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <ProfilePhoto />
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <a
        href="#about"
        aria-label="Scroll down to About section"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 p-2 rounded-full text-[#575E55] hover:text-[#123B2F] transition-colors"
      >
        <ArrowDown className="w-4 h-4 animate-bounce text-[#C6A15B]" />
      </a>
    </section>
  );
};
