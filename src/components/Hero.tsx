import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Instagram, Mail, ArrowUpRight } from 'lucide-react';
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
      // Smooth lerp
      state.x += (state.targetX - state.x) * 0.06;
      state.y += (state.targetY - state.y) * 0.06;

      setParallax({ x: state.x, y: state.y });
      animId = requestAnimationFrame(updateParallax);
    };
    animId = requestAnimationFrame(updateParallax);
    return () => cancelAnimationFrame(animId);
  }, [mousePosRef]);

  // Layered parallax math (per constitution & master prompt)
  // text = 0.05
  const textX = parallax.x * 5;
  const textY = parallax.y * 5;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 lg:px-12 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Left Column: Text & Actions (Col 7 on Desktop) */}
        <div
          className="lg:col-span-7 flex flex-col justify-center text-left space-y-7"
          style={{
            transform: `translate3d(${textX}px, ${textY}px, 0)`,
            transition: 'transform 0.15s ease-out',
          }}
        >
          {/* Eyebrow Label */}
          <div className="flex items-center gap-3 text-xs tracking-widest font-mono uppercase text-slate-400">
            <span className="w-8 h-[1px] bg-indigo-500/80" />
            <span className="text-white font-semibold tracking-wider">KAVINASH K</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">DEVELOPER & CREATIVE ENGINEER</span>
          </div>

          {/* Master Headline: BUILDING DIGITAL EXPERIENCES. */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-7.5xl font-extrabold tracking-tight text-white leading-[1.04] font-display text-balance">
            BUILDING DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
              EXPERIENCES.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
            Computer Science Engineering Student exploring Full-Stack Development, AI, IoT and real-world technology.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-black bg-white hover:bg-slate-200 rounded-xl transition-all duration-200 active:scale-[0.98] shadow-lg shadow-white/5"
            >
              <span>VIEW MY WORK</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 bg-white/[0.04] hover:bg-white/[0.09] hover:text-white border border-white/[0.12] rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              <span>CONTACT ME</span>
            </a>
          </div>

          {/* Social Links Bar */}
          <div className="pt-4 flex items-center gap-5">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-mono">
              Channels:
            </span>
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                title="Email: kavinashk008@gmail.com"
                className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/[0.15] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Portrait on Desktop, Underneath on Mobile (Col 5) */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <ProfilePhoto parallaxOffset={parallax} />
        </div>
      </div>

      {/* Down Scroll Anchor */}
      <a
        href="#about"
        aria-label="Scroll down to about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 rounded-full text-slate-500 hover:text-white transition-colors"
      >
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
