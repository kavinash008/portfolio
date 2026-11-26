/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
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

  // Zero-cost IntersectionObserver replaces unthrottled scroll calculations and layout thrashing
  useEffect(() => {
    const sections = ['home', 'about', 'civicai', 'projects', 'skills', 'journey', 'contact'];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#242923] selection:bg-[#123B2F] selection:text-[#FAF9F5]">
      {/* 
        High-Performance Ambient Architectural Canvas
        Replaces heavy WebGL shaders with silky-smooth zero-cost GPU hardware composition
      */}
      <AmbientBackground />

      {/* Precision Micro Cursor (Desktop only, inactive on touchscreens) */}
      <CustomLiquidCursor />

      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <CivicAiShowcase />
        <ProjectsSection />
        <GitHubSection />
        <SkillsSection />
        <JourneySection />
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
