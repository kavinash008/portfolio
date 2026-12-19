import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { DISCIPLINE_DOORS, DisciplineDoor } from '../data/portfolioData';
import { IndianLocalTime } from './IndianLocalTime';

interface NavbarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onEnterDoor: (door: DisciplineDoor) => void;
  onExitRoom: () => void;
  inRoom: boolean;
  onStartEnquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onEnterDoor,
  onExitRoom,
  inRoom,
  onStartEnquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const navRef = useRef<HTMLElement>(null);

  const handleNavItemHover = (e: React.MouseEvent<HTMLButtonElement> | React.FocusEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setPillStyle({
      left: elRect.left - navRect.left,
      width: elRect.width,
      opacity: 1,
    });
  };

  const handleNavLeave = () => {
    setPillStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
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

  const handlePullCord = () => {
    setPulling(true);
    onToggleTheme();
    setTimeout(() => setPulling(false), 260);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (inRoom) {
      onExitRoom();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-14 h-[72px] flex items-center justify-between gap-4">
          {/* Left: Inline Nav at Top, Collapses to MENU Pill on Scroll or Mobile */}
          <div className="pointer-events-auto flex items-center">
            {!scrolled && !inRoom ? (
              <nav
                ref={navRef}
                aria-label="Primary"
                onMouseLeave={handleNavLeave}
                className="relative hidden lg:flex items-center gap-1 text-[13px] font-medium"
              >
                {/* Sliding macOS-style Glassmorphic Hover Pill */}
                <span
                  aria-hidden="true"
                  className="nav-glass-pill pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
                  style={{
                    width: `${pillStyle.width}px`,
                    transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                    opacity: pillStyle.opacity,
                  }}
                />

                <button
                  type="button"
                  onClick={() => scrollToSection('home')}
                  onMouseEnter={handleNavItemHover}
                  onFocus={handleNavItemHover}
                  className="relative z-10 px-3.5 py-2 rounded-full transition-colors duration-200 cursor-pointer"
                  style={{
                    color: activeSection === 'home' ? 'var(--fg)' : 'var(--muted)',
                  }}
                >
                  Home
                </button>
                {DISCIPLINE_DOORS.slice(0, 4).map((door) => (
                  <button
                    key={door.id}
                    type="button"
                    onClick={() => onEnterDoor(door)}
                    onMouseEnter={handleNavItemHover}
                    onFocus={handleNavItemHover}
                    className="relative z-10 px-3.5 py-2 rounded-full transition-colors duration-200 hover:text-[var(--fg)] cursor-pointer"
                    style={{ color: 'var(--muted)' }}
                  >
                    {door.title}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollToSection('journey')}
                  onMouseEnter={handleNavItemHover}
                  onFocus={handleNavItemHover}
                  className="relative z-10 px-3.5 py-2 rounded-full transition-colors duration-200 hover:text-[var(--fg)] cursor-pointer"
                  style={{
                    color: activeSection === 'journey' ? 'var(--fg)' : 'var(--muted)',
                  }}
                >
                  My story
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  onMouseEnter={handleNavItemHover}
                  onFocus={handleNavItemHover}
                  className="relative z-10 px-3.5 py-2 rounded-full transition-colors duration-200 hover:text-[var(--fg)] cursor-pointer"
                  style={{
                    color: activeSection === 'contact' ? 'var(--fg)' : 'var(--muted)',
                  }}
                >
                  Contact
                </button>
              </nav>
            ) : null}

            {/* Compact MENU Pill (Visible on Mobile, or on Desktop when Scrolled / inside Room) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className={`${
                scrolled || inRoom ? 'inline-flex' : 'inline-flex lg:hidden'
              } items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold uppercase tracking-[0.14em] shadow-sm transition-colors cursor-pointer`}
              style={{
                backgroundColor: 'var(--panel)',
                borderColor: 'var(--line)',
                color: 'var(--fg)',
              }}
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Menu</span>
            </button>
          </div>

          {/* Right: Local Time Pill + Hanging Pull-Cord Theme Switch */}
          <div className="pointer-events-auto flex items-center gap-3 pr-6 sm:pr-8">
            <div
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full border shadow-sm"
              style={{
                backgroundColor: 'var(--panel)',
                borderColor: 'var(--line)',
              }}
            >
              <IndianLocalTime />
            </div>

            {/* Accessible Theme Switch Button on Mobile */}
            <button
              type="button"
              onClick={onToggleTheme}
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="sm:hidden p-2 rounded-full border cursor-pointer"
              style={{
                backgroundColor: 'var(--panel)',
                borderColor: 'var(--line)',
                color: 'var(--fg)',
              }}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Hanging Braided Pull-Cord Switch (Desktop/Tablet Right Edge, matching reference) */}
        <button
          type="button"
          onClick={handlePullCord}
          role="switch"
          aria-checked={theme === 'dark'}
          aria-label={theme === 'dark' ? 'Light mode (pull the cord)' : 'Dark mode (pull the cord)'}
          title={theme === 'dark' ? 'Pull cord for Light mode' : 'Pull cord for Dark mode'}
          className="hidden sm:flex fixed top-0 right-4 lg:right-7 z-50 flex-col items-center pointer-events-auto cursor-pointer group focus:outline-none"
        >
          {/* Braided Cord */}
          <span
            className="w-[3px] transition-all duration-200 rounded-b-full"
            style={{
              height: pulling ? '98px' : '82px',
              background:
                'repeating-linear-gradient(45deg, #C7BAAC 0px, #C7BAAC 2px, #8A7D70 2px, #8A7D70 4px)',
            }}
          />
          {/* Wooden / Brass Pull Knob */}
          <span
            className="w-4 h-6 rounded-full shadow-md border transition-transform duration-200 group-hover:scale-105"
            style={{
              background:
                theme === 'dark'
                  ? 'radial-gradient(circle at 35% 30%, #E5CC8A 0%, #9E7B3B 70%, #5C461E 100%)'
                  : 'radial-gradient(circle at 35% 30%, #9C6E49 0%, #5A3820 75%, #2D1A0E 100%)',
              borderColor: 'rgba(0,0,0,0.25)',
            }}
          />
        </button>
      </header>

      {/* Full-Screen Dark Editorial Menu Overlay (Reference /home Drawer) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1818] text-[#E8E4E0] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold tracking-tight">
              ✦ Kavinash K
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Numbered Navigation Links */}
          <nav className="my-auto py-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 max-w-5xl">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="text-left py-2 flex items-baseline gap-4 group cursor-pointer"
            >
              <span className="text-xs text-[#857878]">01</span>
              <span className="text-3xl sm:text-5xl font-semibold group-hover:translate-x-2 transition-transform">
                Home
              </span>
            </button>

            {DISCIPLINE_DOORS.map((door, i) => (
              <button
                key={door.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEnterDoor(door);
                }}
                className="text-left py-2 flex items-baseline gap-4 group cursor-pointer"
              >
                <span className="text-xs text-[#857878]">0{i + 2}</span>
                <span className="text-3xl sm:text-5xl font-semibold group-hover:translate-x-2 transition-transform">
                  {door.title}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => scrollToSection('journey')}
              className="text-left py-2 flex items-baseline gap-4 group cursor-pointer"
            >
              <span className="text-xs text-[#857878]">07</span>
              <span className="text-3xl sm:text-5xl font-semibold group-hover:translate-x-2 transition-transform">
                My story
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="text-left py-2 flex items-baseline gap-4 group cursor-pointer"
            >
              <span className="text-xs text-[#857878]">08</span>
              <span className="text-3xl sm:text-5xl font-semibold group-hover:translate-x-2 transition-transform">
                Contact
              </span>
            </button>
          </nav>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-xs text-[#A89B9B] uppercase tracking-wider">
              <IndianLocalTime />
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartEnquiry();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              <span>Let&rsquo;s Collaborate</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
