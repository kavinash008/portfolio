import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ProfilePhoto } from './ProfilePhoto';

interface HeroProps {
  mousePosRef: React.MutableRefObject<{ x: number; y: number; targetX: number; targetY: number }>;
}

export const Hero: React.FC<HeroProps> = ({ mousePosRef }) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let animId: number;
    const updateParallax = () => {
      const state = mousePosRef.current;
      state.x += (state.targetX - state.x) * 0.06;
      state.y += (state.targetY - state.y) * 0.06;

      setParallax({ x: state.x, y: state.y });
      animId = requestAnimationFrame(updateParallax);
    };
    animId = requestAnimationFrame(updateParallax);
    return () => cancelAnimationFrame(animId);
  }, [mousePosRef]);

  const textX = parallax.x * 4;
  const textY = parallax.y * 4;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center z-10">
        {/* Left Column: Professional Identity & Headline (Col 7) */}
        <div
          className="lg:col-span-7 flex flex-col justify-center text-left space-y-6"
          style={{
            transform: `translate3d(${textX}px, ${textY}px, 0)`,
            transition: 'transform 0.15s ease-out',
          }}
        >
          {/* Name & Identity */}
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-wider text-white">
              {PERSONAL_INFO.name}
            </p>
            <p className="text-xs sm:text-sm font-mono text-slate-400">
              {PERSONAL_INFO.identityLine}
            </p>
          </div>

          {/* Professional Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] font-display text-balance">
            {PERSONAL_INFO.headline}
          </h1>

          {/* Main Description */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            {PERSONAL_INFO.description}
          </p>

          {/* Supporting Text */}
          <p className="text-sm text-slate-400 leading-relaxed max-w-xl border-l-2 border-indigo-500/50 pl-4">
            {PERSONAL_INFO.supportingText}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-black bg-white hover:bg-slate-200 rounded-xl transition-all duration-200 active:scale-[0.98] shadow-lg shadow-white/5"
            >
              <span>VIEW PROJECTS</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] hover:text-white border border-white/[0.12] rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              <span>GET IN TOUCH</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-3 flex items-center gap-4">
            <span className="text-xs text-slate-500 font-mono">Connect:</span>
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Instagram"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                title="Email: kavinashk008@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Official Portrait Photograph (Col 5) */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <ProfilePhoto parallaxOffset={parallax} />
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll down to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 rounded-full text-slate-500 hover:text-white transition-colors"
      >
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
