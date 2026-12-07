import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { PrinnyCursor } from './components/PrinnyCursor';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TopNav, type SectionId } from './components/TopNav';
import { usePointerCapability } from './hooks/usePointerCapability';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

const SECTION_IDS: SectionId[] = ['hero', 'about', 'skills', 'projects', 'contact'];

export function App() {
  const { prefersReducedMotion } = usePointerCapability();
  const appRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as SectionId;
    if (SECTION_IDS.includes(hash) && hash !== 'hero') {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        setActiveSection(hash);
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    }
  }, []);

  useGSAP(
    () => {
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
    },
    { scope: appRef },
  );

  const handleNavigate = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (prefersReducedMotion) {
        target.scrollIntoView({ behavior: 'auto' });
        setActiveSection(id);
        return;
      }

      gsap.to(window, {
        duration: 0.85,
        scrollTo: { y: target, offsetY: 0 },
        ease: 'power3.inOut',
      });
    },
    [prefersReducedMotion],
  );

  return (
    <div ref={appRef} className="min-h-dvh bg-[var(--bg-dark-canvas)] text-[var(--text-dark-primary)]">
      <PrinnyCursor />
      <TopNav activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        {/* PAGE 1: Pure Full-Bleed Responsive Auto-Loop Video Banner */}
        <HeroSection />

        {/* PAGE 2: Identity, JD Role Fit Matrix & Interactive 11-Genre Game Literacy Atlas */}
        <AboutSection />

        {/* PAGE 2.1: Thought-Cloud Skills, Filterable Toolkit & Languages */}
        <SkillsSection />

        {/* PAGE 3: 4 Flagship Mod Case Studies, Product Breakdown Modal & 9-Clip Vault */}
        <ProjectsSection />
      </main>

      {/* PAGE 4: Recruiter Contact CTA Footer */}
      <ContactFooter onNavigate={handleNavigate} />
    </div>
  );
}
