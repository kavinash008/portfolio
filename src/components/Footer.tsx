import React from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#243F75] bg-[#060B18] text-[#E8EDF4] py-14 px-6 lg:px-12 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        {/* Identity */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-sm bg-[#101F46] text-[#C6A15B] border border-[#C6A15B]/45 text-xs font-label font-bold flex items-center justify-center">
              K.
            </span>
            <span className="text-lg font-semibold font-serif text-[#E8EDF4] tracking-tight">
              {PERSONAL_INFO.name}
            </span>
          </div>
          <p className="text-xs font-label text-[#C6A15B]">
            {PERSONAL_INFO.identityLine}
          </p>
          <p className="text-xs text-[#AEBBCB] pt-1 max-w-md">
            {PERSONAL_INFO.footerQuote}
          </p>
        </div>

        {/* Links & Copyright */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 text-xs font-label">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#AEBBCB] hover:text-[#C6A15B] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-[#526985] hidden sm:inline">·</span>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#AEBBCB] hover:text-[#C6A15B] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[#526985] hidden sm:inline">·</span>
            <a
              href={PERSONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#AEBBCB] hover:text-[#C6A15B] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <span className="text-[#526985] hidden sm:inline">·</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1.5 text-[#AEBBCB] hover:text-[#C6A15B] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>

          <p className="text-[11px] font-label text-[#526985]">
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
