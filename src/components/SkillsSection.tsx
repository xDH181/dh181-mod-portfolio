import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BrainCircuit, Code2, Wrench } from 'lucide-react';
import {
  CORE_SKILLS,
  LANGUAGE_SKILLS,
  TOOLKIT_ITEMS,
  type ToolItem,
} from '../data/gameLiteracy';
import { MEDIA_PATHS } from '../data/portfolioConfig';
import { useLanguage } from '../hooks/useLanguage';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ToolFilter = 'all' | ToolItem['category'];

const TOOL_FILTERS: { id: ToolFilter; vi: string; en: string }[] = [
  { id: 'all', vi: 'Tất cả', en: 'All' },
  { id: 'product', vi: 'Product', en: 'Product' },
  { id: 'modding', vi: 'Modding', en: 'Modding' },
  { id: 'creative', vi: '3D & Visual', en: '3D & Visual' },
  { id: 'ai', vi: 'AI & Dev', en: 'AI & Dev' },
];

const LANG_CARD_ACCENTS = ['var(--card-sky)', 'var(--card-sun)', 'var(--card-crimson)'];

export function SkillsSection() {
  const { lang, t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [toolFilter, setToolFilter] = useState<ToolFilter>('all');

  const visibleTools =
    toolFilter === 'all'
      ? TOOLKIT_ITEMS
      : TOOLKIT_ITEMS.filter((item) => item.category === toolFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.skills-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-section="skills"
      className="bg-zine-grid relative border-t-[3px] border-[var(--border-ink)] px-4 py-20 text-[var(--text-light-primary)] sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="skills-reveal mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--border-ink)] bg-[var(--card-lavender)] px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-[var(--accent-prinny)] shadow-[3px_3px_0_var(--border-ink)]">
            {t.skills.sectionTag}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
            {t.skills.sectionTitle}
          </h2>
          <p className="mt-3 text-base font-medium text-[var(--text-light-secondary)]">
            {t.skills.workflowNote}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column — V2.png Inspired Thought-Cloud + Lounging Prinny (P1.png) */}
          <div className="skills-reveal flex flex-col items-center lg:col-span-5">
            {/* Crisp Neo-Brutalist Thought Cloud Container (Zero Canva watermark!) */}
            <div className="relative w-full rounded-[36px] border-[3px] border-[var(--border-ink)] bg-[var(--bg-light-surface)] p-6 shadow-[6px_6px_0_var(--border-ink)] sm:p-7">
              {/* Decorative Comic Cloud Lobe Accents */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <BrainCircuit className="h-5 w-5 text-[var(--accent-prinny)]" />
                  <span className="font-mono text-xs font-extrabold tracking-wider text-[var(--accent-prinny)]">
                    {t.skills.cloudTitle}
                  </span>
                </div>
                <img
                  src={MEDIA_PATHS.prinnySpinGif}
                  alt="Prinny Thinking Animation"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>

              <h3 className="mt-2 text-xl font-extrabold">{t.skills.coreSkillsLabel}</h3>
              <p className="mt-1 text-xs font-medium text-[var(--text-light-secondary)]">
                {t.skills.cloudSubtitle}
              </p>

              {/* Core Skills Cloud Chips */}
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {CORE_SKILLS.map((skill, idx) => {
                  const chipBg =
                    idx % 3 === 0
                      ? 'var(--card-sky)'
                      : idx % 3 === 1
                        ? 'var(--card-sun)'
                        : 'var(--card-crimson)';
                  return (
                    <li
                      key={skill.en}
                      className="rounded-2xl border-2 border-[var(--border-ink)] px-3.5 py-2 text-xs font-extrabold shadow-[2px_2px_0_#141210] sm:text-sm"
                      style={{ backgroundColor: chipBg }}
                    >
                      {pick(skill)}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Thought Bubbles Trail Leading Down to Lounging Prinny (V2.png Signature!) */}
            <div aria-hidden="true" className="my-2 flex flex-col items-center gap-2">
              <span className="h-6 w-6 -translate-x-5 rounded-full border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-light-surface)] shadow-[2px_2px_0_#141210]" />
              <span className="h-4 w-4 -translate-x-9 rounded-full border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-light-surface)] shadow-[2px_2px_0_#141210]" />
              <span className="h-2.5 w-2.5 -translate-x-12 rounded-full border-2 border-[var(--border-ink)] bg-[var(--bg-light-surface)]" />
            </div>

            <img
              src={MEDIA_PATHS.prinnyLounge}
              alt="Lounging Prinny thinking about game systems"
              width={240}
              height={165}
              className="h-40 w-auto object-contain drop-shadow-[0_8px_12px_rgba(20,18,16,0.2)] sm:h-44"
            />
          </div>

          {/* Right Column — Filterable Production Toolkit & Programming Languages */}
          <div className="space-y-6 lg:col-span-7">
            {/* Toolkit Card */}
            <div className="skills-reveal zine-card p-6 sm:p-7">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--card-sun)]">
                    <Wrench className="h-5 w-5 text-[var(--text-light-primary)]" />
                  </span>
                  <h3 className="text-xl font-extrabold">{t.skills.toolsLabel}</h3>
                </div>

                {/* Category Filter Tabs (clean single horizontal row on desktop) */}
                <div className="flex flex-wrap gap-2" role="group" aria-label={t.skills.toolsLabel}>
                  {TOOL_FILTERS.map((filter) => {
                    const active = toolFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setToolFilter(filter.id)}
                        className="min-h-11 rounded-full border-2 border-[var(--border-ink)] px-3 py-1.5 font-mono text-xs font-bold transition-colors"
                        style={{
                          backgroundColor: active
                            ? 'var(--accent-ember)'
                            : 'var(--bg-light-canvas)',
                          color: active ? '#fffdf9' : 'var(--text-light-primary)',
                        }}
                      >
                        {filter[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {visibleTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-light-canvas)] p-4 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold">{tool.name}</span>
                      <span className="rounded-md border border-[var(--border-ink)]/30 bg-[var(--bg-light-surface)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-prinny)]">
                        {tool.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-[var(--text-light-secondary)]">
                      {pick(tool.note)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Programming Languages Card */}
            <div className="skills-reveal zine-card p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--card-sky)]">
                  <Code2 className="h-5 w-5 text-[var(--accent-prinny)]" />
                </span>
                <h3 className="text-xl font-extrabold">{t.skills.languagesLabel}</h3>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {LANGUAGE_SKILLS.map((item, idx) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border-2 border-[var(--border-ink)] p-4 shadow-[3px_3px_0_#141210]"
                    style={{ backgroundColor: LANG_CARD_ACCENTS[idx % LANG_CARD_ACCENTS.length] }}
                  >
                    <p className="font-mono text-lg font-extrabold">{item.name}</p>
                    <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[var(--text-light-secondary)]">
                      {pick(item.usage)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
