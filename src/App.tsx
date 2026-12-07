import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import { AboutSection } from './components/AboutSection';
import { HeroSection } from './components/HeroSection';
import { PrinnyCursor } from './components/PrinnyCursor';
import { SkillsSection } from './components/SkillsSection';
import { TopNav, type SectionId } from './components/TopNav';
import { PORTFOLIO_CONFIG } from './data/portfolioConfig';
import { useLanguage } from './hooks/useLanguage';
import { usePointerCapability } from './hooks/usePointerCapability';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

const SECTION_IDS: SectionId[] = ['hero', 'about', 'skills', 'projects', 'contact'];

export function App() {
  const { t } = useLanguage();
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

        {/* PAGE 3 Preview Anchor (Full 4 Flagship Mods + 9-Clip Vault coming in Gate 4) */}
        <section
          id="projects"
          data-section="projects"
          className="bg-forge-grid min-h-[55dvh] border-t-4 border-[var(--accent-ember)] px-4 py-24 text-[var(--text-dark-primary)] sm:px-6"
        >
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-gold)]">
              {t.projects.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{t.projects.sectionTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm text-[var(--text-dark-secondary)]">
              {t.projects.sectionSubtitle}
            </p>
          </div>
        </section>

        {/* PAGE 4 Contact Anchor (Full Recruiter CTA Footer coming in Gate 4) */}
        <footer
          id="contact"
          data-section="contact"
          className="border-t border-[var(--border-dark-subtle)] bg-[var(--bg-dark-surface)] px-4 py-16 text-[var(--text-dark-primary)] sm:px-6"
        >
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs font-bold text-[var(--accent-ember)]">
              {t.contact.badge}
            </p>
            <p className="mt-2 text-lg font-bold">
              {PORTFOLIO_CONFIG.email} · {PORTFOLIO_CONFIG.phone}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
