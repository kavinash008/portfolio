import React from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#C6A15B]/30 bg-[#0D2B22] text-[#FAF9F5] py-14 px-6 lg:px-12 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        {/* Brand & Engineering Identity */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#FAF9F5] text-[#123B2F] text-xs font-mono font-bold flex items-center justify-center border border-[#C6A15B]">
              K.
            </span>
            <span className="text-lg font-bold font-serif text-[#FAF9F5] tracking-tight">
              {PERSONAL_INFO.name}
            </span>
          </div>
          <p className="text-xs font-mono text-[#C6A15B]">
            {PERSONAL_INFO.identityLine}
          </p>
          <p className="text-xs text-[#FAF9F5]/70 italic pt-1 max-w-md">
            "{PERSONAL_INFO.footerQuote}"
          </p>
        </div>

        {/* Social Links & Copyright */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 text-xs font-mono">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#FAF9F5]/80 hover:text-[#C6A15B] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-white/30 hidden xs:inline">·</span>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#FAF9F5]/80 hover:text-[#C6A15B] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-white/30 hidden xs:inline">·</span>
            <a
              href={PERSONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#FAF9F5]/80 hover:text-[#C6A15B] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <span className="text-white/30 hidden xs:inline">·</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1.5 text-[#FAF9F5]/80 hover:text-[#C6A15B] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>

          <p className="text-[11px] font-mono text-[#FAF9F5]/60 max-w-xs sm:max-w-md text-balance text-center md:text-right">
            © 2026 {PERSONAL_INFO.name} · All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
