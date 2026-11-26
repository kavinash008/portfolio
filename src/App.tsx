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

  // Zero-cost IntersectionObserver for active section tracking
  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'civicai', 'skills', 'journey', 'contact'];

    const sectionObserver = new IntersectionObserver(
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
      if (el) sectionObserver.observe(el);
    });

    return () => sectionObserver.disconnect();
  }, []);

  // Scroll reveal observer: progressively unveils elements as user scrolls
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => revealObserver.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-[#242923] selection:bg-[#123B2F] selection:text-[#FAF9F5]">
      {/* 
        High-Performance Ambient Architectural Canvas
        Features organic champagne & forest floating silk orbs with 0% CPU overhead
      */}
      <AmbientBackground />

      {/* Precision Micro Cursor (Desktop mouse only) */}
      <CustomLiquidCursor />

      {/* Navigation Bar with Reading Progress */}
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
