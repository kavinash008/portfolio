/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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

  // Track active section via IntersectionObserver (zero scroll layout thrashing)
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

  // Progressive scroll reveal via IntersectionObserver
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
        rootMargin: '0px 0px -36px 0px',
        threshold: 0.06,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => revealObserver.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080F20] text-[#E8EDF4] selection:bg-[#243F75] selection:text-[#C6A15B]">
      {/* Precision Desktop Pointer Indicator */}
      <CustomLiquidCursor />

      {/* Top Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Page Sections */}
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

      {/* Footer */}
      <Footer />
    </div>
  );
}
