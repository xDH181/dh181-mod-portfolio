import { useCallback, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import { HeroSection } from './components/HeroSection';
import { PrinnyCursor } from './components/PrinnyCursor';
import { TopNav, type SectionId } from './components/TopNav';
import {
  JD_ROLE_FIT_BARS,
  PORTFOLIO_CONFIG,
} from './data/portfolioConfig';
import { useLanguage } from './hooks/useLanguage';
import { usePointerCapability } from './hooks/usePointerCapability';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

const SECTION_IDS: SectionId[] = ['hero', 'about', 'skills', 'projects', 'contact'];

export function App() {
  const { t, pick } = useLanguage();
  const { prefersReducedMotion } = usePointerCapability();
  const appRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  useGSAP(
    () => {
      // Track active section in top-to-bottom order so TopNav & Progress Rail adapt seamlessly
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

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.chapter-transition').forEach((panel) => {
          gsap.from(panel, {
            y: 36,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: panel,
              start: 'top 82%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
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

        {/* PAGE 2 Preview Shell (Full interactive Bio & 11-Genre Atlas coming in Gate 3) */}
        <section
          id="about"
          data-section="about"
          className="bg-zine-grid min-h-[90dvh] px-4 py-24 text-[var(--text-light-primary)] sm:px-6"
        >
          <div className="chapter-transition mx-auto max-w-6xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-ember-ink)]">
              {t.about.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">
              {t.about.sectionTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--text-light-secondary)]">
              {pick(PORTFOLIO_CONFIG.major)} · {pick(PORTFOLIO_CONFIG.university)}
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="jd-card p-6">
                <p className="font-mono text-xs font-bold text-[var(--accent-ember-ink)]">
                  {t.about.jdCardHeader}
                </p>
                <div className="mt-4 space-y-3">
                  {JD_ROLE_FIT_BARS.map((bar) => (
                    <div key={bar.id} className="grid grid-cols-[150px_1fr] items-center gap-3">
                      <span className="text-sm font-bold">{pick(bar.label)}</span>
                      <div className="grid grid-cols-5 gap-1.5">
                        {[1, 2, 3, 4, 5].map((step) => (
                          <span
                            key={step}
                            className="h-3 rounded-sm"
                            style={{
                              backgroundColor:
                                step <= bar.score ? 'var(--border-ink)' : 'var(--bg-light-muted)',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="zine-card p-6" style={{ backgroundColor: 'var(--card-sun)' }}>
                <p className="font-mono text-xs font-bold text-[var(--accent-prinny)]">
                  COMING IN GATE 3
                </p>
                <p className="mt-2 text-lg font-extrabold">{t.about.literacyTitle}</p>
                <p className="mt-2 text-sm text-[var(--text-light-secondary)]">
                  {t.about.experienceSummary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 2.1 Preview Anchor (Full Thought-Cloud Skills coming in Gate 3) */}
        <section
          id="skills"
          data-section="skills"
          className="bg-zine-grid border-t-2 border-[var(--border-ink)] px-4 py-24 text-[var(--text-light-primary)] sm:px-6"
        >
          <div className="chapter-transition mx-auto max-w-6xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-prinny)]">
              {t.skills.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{t.skills.sectionTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm text-[var(--text-light-secondary)]">
              {t.skills.workflowNote}
            </p>
          </div>
        </section>

        {/* PAGE 3 Preview Anchor (Full 4 Flagship Mods + 9-Clip Vault coming in Gate 4) */}
        <section
          id="projects"
          data-section="projects"
          className="bg-forge-grid min-h-[60dvh] border-t-4 border-[var(--accent-ember)] px-4 py-24 text-[var(--text-dark-primary)] sm:px-6"
        >
          <div className="chapter-transition mx-auto max-w-6xl">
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
          <div className="mx-auto max-w-6xl">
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
