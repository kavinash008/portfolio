import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Instagram, Mail, Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Passive scroll listener for progress bar and elevation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const winScroll = window.scrollY;
          const height = document.documentElement.scrollHeight - window.innerHeight;
          setScrollProgress(height > 0 ? winScroll / height : 0);
          setScrolled(winScroll > 15);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and handle Escape key while mobile drawer is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'CIVICAI', href: '#civicai' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'JOURNEY', href: '#journey' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#175C46] via-[#C6A15B] to-[#123B2F] z-[60] origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F5]/92 backdrop-blur-md border-b border-[#E5E1D5] shadow-xs'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="#home"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90"
            aria-label="Kavinash K Portfolio Home"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#123B2F] text-[#FAF9F5] text-xs font-mono font-bold border border-[#C6A15B]/50 shadow-xs group-hover:bg-[#175C46] transition-colors">
              K.
            </span>
            <div className="flex flex-col text-left">
              <span className="font-serif tracking-tight text-lg font-bold text-[#123B2F]">
                KAVINASH K
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#575E55]">
                CSE · {PERSONAL_INFO.collegeShort} (II Year)
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-widest uppercase text-[#575E55]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative py-2 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#123B2F] font-bold'
                      : 'hover:text-[#123B2F]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C6A15B] rounded-full shadow-xs" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs & Socials */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-1 border-r border-[#E5E1D5] pr-3 mr-1 text-[#575E55]">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.phoneTel}
                title={`Call ${PERSONAL_INFO.phone}`}
                aria-label="Call Kavinash"
                className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Kavinash"
                className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FAF9F5] bg-[#123B2F] hover:bg-[#175C46] border border-[#C6A15B]/40 rounded-lg transition-all duration-200 shadow-xs hover:shadow-md active:scale-95"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A15B]" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2.5 rounded-lg text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer & Backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop Click Dismiss */}
          <div
            className="fixed inset-0 bg-[#242923]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Menu Container */}
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#FAF9F5] border-l border-[#E5E1D5] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            {/* Top Bar inside Drawer */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E1D5]">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#123B2F] text-[#FAF9F5] text-xs font-mono font-bold flex items-center justify-center border border-[#C6A15B]/50">
                    K.
                  </span>
                  <div className="text-left">
                    <span className="font-serif font-bold text-base text-[#123B2F] block">
                      Kavinash K
                    </span>
                    <span className="text-[10px] font-mono text-[#575E55]">
                      {PERSONAL_INFO.collegeShort} (II Year)
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={handleNavLinkClick}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold tracking-wider transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#123B2F] text-[#FAF9F5]'
                          : 'text-[#242923] hover:bg-[#F0EEE6]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-[#C6A15B]" />}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Drawer Actions */}
            <div className="pt-6 border-t border-[#E5E1D5] space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F0EEE6] text-xs font-mono">
                <span className="text-[#575E55]">Direct Phone:</span>
                <a
                  href={PERSONAL_INFO.phoneTel}
                  className="font-bold text-[#123B2F] hover:underline"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <a
                href="#contact"
                onClick={handleNavLinkClick}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FAF9F5] bg-[#123B2F] hover:bg-[#175C46] rounded-xl transition-colors shadow-xs"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4 text-[#C6A15B]" />
              </a>

              <div className="flex items-center justify-center gap-4 text-[#575E55] pt-1">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-2 rounded-lg hover:text-[#175C46] hover:bg-[#F0EEE6]"
                >
                  <Phone className="w-4 h-4 text-[#175C46]" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email"
                  className="p-2 rounded-lg hover:text-[#123B2F] hover:bg-[#F0EEE6]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
