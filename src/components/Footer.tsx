import React from 'react';
import { Github, Linkedin, Instagram, Mail, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080C] py-14 px-6 relative z-10 text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand & Student Identity */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-white/[0.06] border border-white/[0.1] text-xs font-mono font-bold text-indigo-300 flex items-center justify-center">
              K.
            </span>
            <span className="text-base font-bold text-white font-display tracking-tight">
              {PERSONAL_INFO.name}
            </span>
          </div>
          <p className="text-xs font-mono text-slate-400">
            {PERSONAL_INFO.role}
          </p>
          <p className="text-xs text-slate-500 italic pt-1">
            "{PERSONAL_INFO.footerQuote}"
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <div className="flex items-center gap-4 text-xs font-mono">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-slate-700">·</span>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-slate-700">·</span>
            <a
              href={PERSONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <span className="text-slate-700">·</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>

          <p className="text-[11px] font-mono text-slate-600">
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
