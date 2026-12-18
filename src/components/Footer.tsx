import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO, AVAILABILITY_CONFIG, DISCIPLINE_DOORS } from '../data/portfolioData';
import { IndianLocalTime } from './IndianLocalTime';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--sf-bg)] text-[var(--sf-fg)] pt-16 pb-10 px-6 lg:px-12 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Multi-Column Editorial Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          {/* Brand Column (Col 5) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[var(--sf-fg)] text-[var(--sf-bg)] text-xs font-bold flex items-center justify-center">
                K.
              </span>
              <span className="text-lg font-semibold text-[var(--sf-fg)] tracking-tight">
                {PERSONAL_INFO.displayName}
              </span>
            </div>
            <p className="text-xs text-[var(--sf-acc)]">
              {PERSONAL_INFO.identityLine}
            </p>
            <p className="text-xs opacity-75 leading-relaxed max-w-sm">
              {PERSONAL_INFO.footerQuote}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-full border border-white/15 hover:border-white/50 text-[var(--sf-fg)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-full border border-white/15 hover:border-white/50 text-[var(--sf-fg)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full border border-white/15 hover:border-white/50 text-[var(--sf-fg)] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="p-2 rounded-full border border-white/15 hover:border-white/50 text-[var(--sf-fg)] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* WORK Column (Col 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sf-acc)]">
              Work
            </h3>
            <ul className="space-y-2 text-xs opacity-80">
              {DISCIPLINE_DOORS.map((door) => (
                <li key={door.id}>
                  <a href="#disciplines" className="hover:opacity-100 transition-opacity">
                    {door.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#orynex" className="hover:opacity-100 transition-opacity">
                  ORYNEX Venture
                </a>
              </li>
            </ul>
          </div>

          {/* NAVIGATE Column (Col 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sf-acc)]">
              Navigate
            </h3>
            <ul className="space-y-2 text-xs opacity-80">
              <li><a href="#home" className="hover:opacity-100 transition-opacity">Home</a></li>
              <li><a href="#projects" className="hover:opacity-100 transition-opacity">Projects</a></li>
              <li><a href="#journey" className="hover:opacity-100 transition-opacity">My Story</a></li>
              <li><a href="#about" className="hover:opacity-100 transition-opacity">About</a></li>
              <li><a href="#contact" className="hover:opacity-100 transition-opacity">Contact</a></li>
            </ul>
          </div>

          {/* STATUS Column (Col 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--sf-acc)]">
              Status
            </h3>
            <div className="space-y-2 text-xs opacity-80">
              <p className="flex items-center gap-2 text-[var(--sf-fg)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{AVAILABILITY_CONFIG.statusLabel}</span>
              </p>
              <p>{AVAILABILITY_CONFIG.location}</p>
              <div>
                <IndianLocalTime compact />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] opacity-70">
          <p>© 2026 {PERSONAL_INFO.displayName}. Built with React &amp; Tailwind CSS.</p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 hover:opacity-100 transition-opacity cursor-pointer uppercase tracking-wider"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
