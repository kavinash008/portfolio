/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CustomLiquidCursor } from './components/CustomLiquidCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DisciplineDoors } from './components/DisciplineDoors';
import { DisciplineRoom } from './components/DisciplineRoom';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { JourneySection } from './components/JourneySection';
import { About } from './components/About';
import { ResumeSection } from './components/ResumeSection';
import { OrynexSection } from './components/OrynexSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectEnquiryModal } from './components/ProjectEnquiryModal';
import { AbilityCard3D } from './components/AbilityCard3D';
import { BackToTop } from './components/BackToTop';
import { DisciplineDoor, Project } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [activeRoom, setActiveRoom] = useState<DisciplineDoor | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryScope, setEnquiryScope] = useState<string | undefined>(undefined);
  const [abilityCardOpen, setAbilityCardOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', theme);
    try {
      localStorage.setItem('kavinash-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleEnterDoor = (door: DisciplineDoor) => {
    setActiveRoom(door);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitRoom = () => {
    setActiveRoom(null);
    requestAnimationFrame(() => {
      const target = document.getElementById('disciplines');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleStartEnquiry = (scope?: string) => {
    setEnquiryScope(scope);
    setEnquiryOpen(true);
  };

  // Track active section via IntersectionObserver (zero scroll layout thrashing)
  useEffect(() => {
    if (activeRoom) return;
    const sections = ['home', 'disciplines', 'projects', 'journey', 'about', 'resume', 'orynex', 'contact'];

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
  }, [activeRoom]);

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
  }, [activeRoom]);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      {/* Entrance Preloader */}
      <Preloader />

      {/* Precision Desktop Pointer Indicator */}
      <CustomLiquidCursor />

      {/* Top Navigation */}
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onEnterDoor={handleEnterDoor}
        onExitRoom={handleExitRoom}
        inRoom={activeRoom !== null}
        onStartEnquiry={() => handleStartEnquiry()}
      />

      {/* Page Sections or Immersive Discipline Room */}
      <main className="relative z-10">
        {activeRoom ? (
          <DisciplineRoom
            door={activeRoom}
            onBack={handleExitRoom}
            onSelectProject={(project) => setActiveProject(project)}
            onStartEnquiry={(scope) => handleStartEnquiry(scope)}
          />
        ) : (
          <>
            <Hero
              onOpenAbilityCard={() => setAbilityCardOpen(true)}
              onStartEnquiry={() => handleStartEnquiry()}
            />
            <DisciplineDoors onEnterDoor={handleEnterDoor} />
            <ProjectsSection onSelectProject={(project) => setActiveProject(project)} />
            <GitHubSection />
            <JourneySection />
            <About />
            <ResumeSection />
            <OrynexSection onStartEnquiry={(scope) => handleStartEnquiry(scope)} />
            <ContactSection onStartEnquiry={() => handleStartEnquiry()} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Back to Top */}
      <BackToTop />

      {/* Modals */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <ProjectEnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialScope={enquiryScope}
      />
      <AbilityCard3D
        isOpen={abilityCardOpen}
        onClose={() => setAbilityCardOpen(false)}
      />
    </div>
  );
}
