/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { LiquidWaterBackground } from './components/LiquidWaterBackground';
import { CustomLiquidCursor } from './components/CustomLiquidCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CivicAiShowcase } from './components/CivicAiShowcase';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Mouse coordinate refs for 60fps parallax without triggering full-tree re-renders
  const mousePosRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalized coordinates centered at (0, 0), range [-1, 1]
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mousePosRef.current.targetX = nx;
      mousePosRef.current.targetY = ny;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Update active section in navigation bar
  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'skills', 'journey', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F8FAFC] selection:bg-white/20 selection:text-white">
      {/* 
        Master Feature: Interactive Liquid Water-Ripple & Refraction Illusion 
        Simulates invisible surface of liquid glass responding to cursor disturbances
      */}
      <LiquidWaterBackground />

      {/* Minimal Custom Cursor (expands slightly when touching water, zero spotlight/halo) */}
      <CustomLiquidCursor />

      {/* Minimal Top Bar Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero mousePosRef={mousePosRef} />
        <About />
        <CivicAiShowcase />
        <ProjectsSection />
        <GitHubSection />
        <SkillsSection />
        <JourneySection />
        <ContactSection />
      </main>

      {/* Minimalist Footer */}
      <Footer />
    </div>
  );
}
