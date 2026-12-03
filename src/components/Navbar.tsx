import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const winScroll = window.scrollY;
          const height = document.documentElement.scrollHeight - window.innerHeight;
          setScrollProgress(height > 0 ? winScroll / height : 0);
          setScrolled(winScroll > 24);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'CivicAI', href: '#civicai' },
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Subtle Champagne Reading Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#C6A15B] z-[60] origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#080F20]/94 border-b border-[#243F75]/60'
            : 'bg-transparent border-b border-[#AEBBCB]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Brand Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90"
            aria-label="Kavinash K Home"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#101F46] text-[#C6A15B] text-xs font-label font-bold tracking-wider border border-[#C6A15B]/45 group-hover:border-[#C6A15B] transition-colors">
              K.
            </span>
            <div className="flex flex-col text-left">
              <span className="font-serif tracking-tight text-lg font-semibold leading-none text-[#E8EDF4]">
                Kavinash K
              </span>
              <span className="text-[10px] font-label uppercase tracking-[0.16em] mt-1 text-[#AEBBCB]">
                B.E. CSE · {PERSONAL_INFO.collegeShort}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[11px] font-label font-semibold tracking-[0.18em] uppercase">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative py-2 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#C6A15B]'
                      : 'text-[#AEBBCB] hover:text-[#E8EDF4]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C6A15B]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-1 pr-3 mr-1 border-r border-[#526985]/40 text-[#AEBBCB]">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-sm hover:text-[#C6A15B] hover:bg-[#101F46] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-sm hover:text-[#C6A15B] hover:bg-[#101F46] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="p-2 rounded-sm hover:text-[#C6A15B] hover:bg-[#101F46] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-[11px] font-label font-semibold uppercase tracking-[0.14em] rounded-sm bg-[#243F75] hover:bg-[#101F46] text-[#E8EDF4] border border-[#C6A15B]/45 transition-colors duration-200"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A15B]" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2 rounded-sm text-[#E8EDF4] hover:bg-[#101F46] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#080F20]/80 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#080F20] border-l border-[#243F75] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#243F75]/60">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-sm bg-[#101F46] text-[#C6A15B] text-xs font-label font-bold flex items-center justify-center border border-[#C6A15B]/45">
                    K.
                  </span>
                  <div className="text-left">
                    <span className="font-serif font-semibold text-base text-[#E8EDF4] block leading-tight">
                      Kavinash K
                    </span>
                    <span className="text-[10px] font-label uppercase tracking-wider text-[#AEBBCB]">
                      {PERSONAL_INFO.collegeShort} · {PERSONAL_INFO.year}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-sm text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#101F46] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={handleNavLinkClick}
                      className={`px-4 py-3 rounded-sm text-xs font-label font-semibold uppercase tracking-[0.16em] transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#101F46] text-[#C6A15B] border border-[#243F75]'
                          : 'text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#101F46]/60'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#243F75]/60 space-y-4">
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-sm bg-[#101F46] border border-[#243F75] text-xs font-label">
                <span className="text-[#AEBBCB]">Phone</span>
                <a href={PERSONAL_INFO.phoneTel} className="font-semibold text-[#E8EDF4]">
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <a
                href="#contact"
                onClick={handleNavLinkClick}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-label font-semibold uppercase tracking-[0.16em] text-[#080F20] bg-[#C6A15B] hover:bg-[#E8EDF4] rounded-sm transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-center gap-4 text-[#AEBBCB] pt-1">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 hover:text-[#C6A15B]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 hover:text-[#C6A15B]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.phoneTel}
                  aria-label="Phone"
                  className="p-2 hover:text-[#C6A15B]"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email"
                  className="p-2 hover:text-[#C6A15B]"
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
