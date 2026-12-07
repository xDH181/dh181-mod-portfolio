import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Film,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  MOD_VAULT_CLIPS,
  getClipById,
  type FlagshipProject,
  type ModCategory,
  type ModClip,
} from '../data/projects';
import { MEDIA_PATHS } from '../data/portfolioConfig';
import { useLanguage } from '../hooks/useLanguage';
import { ProjectModal } from './ProjectModal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type VaultFilter = 'all' | ModCategory;

const VAULT_FILTERS: { id: VaultFilter; vi: string; en: string }[] = [
  { id: 'all', vi: 'Tất cả (9)', en: 'All (9)' },
  { id: 'domain', vi: 'Domain / VFX', en: 'Domain / VFX' },
  { id: 'spell', vi: 'Spell / Cơ chế', en: 'Spell / Mechanic' },
  { id: 'moveset', vi: 'Moveset / Combo', en: 'Moveset / Combo' },
  { id: 'tooling', vi: 'Tooling / DSA', en: 'Tooling / DSA' },
];

export function ProjectsSection() {
  const { lang, t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [selectedVaultClip, setSelectedVaultClip] = useState<ModClip | null>(null);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultFilter, setVaultFilter] = useState<VaultFilter>('all');

  const filteredVaultClips =
    vaultFilter === 'all'
      ? MOD_VAULT_CLIPS
      : MOD_VAULT_CLIPS.filter((clip) => clip.category === vaultFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.project-reveal', {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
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
      id="projects"
      ref={sectionRef}
      data-section="projects"
      className="bg-forge-grid relative border-t-4 border-[var(--accent-ember)] px-4 py-20 text-[var(--text-dark-primary)] sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header inspired by H2.png (Lounging Prinny P1 + Projects) & V3.png */}
        <div className="project-reveal mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-ember)]/60 bg-[var(--accent-ember)]/15 px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-[var(--accent-ember)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.projects.sectionTag}</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
              {t.projects.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-[var(--text-dark-secondary)]">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          {/* Signature Mascot Header Companion (from H2.png & V3.png) */}
          <div className="flex items-center gap-4 self-start rounded-2xl border border-white/15 bg-[var(--bg-dark-surface)] px-4 py-3 lg:self-end">
            <img
              src={MEDIA_PATHS.prinnyLounge}
              alt="Prinny Showcase Mascot"
              width={96}
              height={66}
              className="h-14 w-auto object-contain"
            />
            <div className="font-mono text-xs leading-snug">
              <p className="font-bold text-[var(--accent-gold)]">4 CASE STUDIES</p>
              <p className="text-[var(--text-dark-secondary)]">+ 9 Gameplay Captures</p>
            </div>
          </div>
        </div>

        {/* 4 Flagship Elden Ring Mod Case Studies — Symmetrical 1-2-1 Showcase Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, index) => {
            const primaryClip = getClipById(project.primaryClipId);
            const isHeroFeature = index === 0 || index === 3;

            return (
              <article
                key={project.id}
                className={`project-reveal forge-card forge-card-interactive group flex flex-col overflow-hidden ${
                  isHeroFeature ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Media Preview Stage (Zero CLS 16:9 poster + play badge + Malevolent Emblem) */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVaultClip(null);
                    setSelectedProject(project);
                  }}
                  aria-label={`${pick(project.title)} — ${t.projects.inspectCta}`}
                  className={`relative block w-full overflow-hidden bg-black text-left ${
                    isHeroFeature ? 'lg:col-span-7' : ''
                  }`}
                >
                  <div className="relative aspect-video h-full w-full overflow-hidden">
                    <img
                      src={primaryClip.posterSrc}
                      alt={pick(project.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
                    />

                    {/* Top-Left Index & Duration Telemetry */}
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-3 py-1 font-mono text-[11px] font-bold text-[#0b0a0f]"
                        style={{ backgroundColor: project.accentColor }}
                      >
                        {project.indexLabel}
                      </span>
                      <span className="rounded-full border border-white/25 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-sm">
                        {primaryClip.durationLabel}
                      </span>
                    </div>

                    {/* Top-Right Malevolent Shrine Emblem (V3.png signature detail!) */}
                    {project.emblemSrc && (
                      <img
                        src={project.emblemSrc}
                        alt="Malevolent Shrine Emblem"
                        width={64}
                        height={64}
                        className="absolute right-3 top-3 h-14 w-14 rounded-2xl border border-white/20 bg-black/55 object-contain p-1 shadow-lg backdrop-blur-sm sm:h-16 sm:w-16"
                      />
                    )}

                    {/* Center Play Pill */}
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--accent-ember)]/95 text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>

                    {/* Bottom-Left Clip Count Badge */}
                    {project.relatedClipIds.length > 1 && (
                      <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[11px] font-bold text-[var(--text-dark-primary)] backdrop-blur-sm">
                        <Film className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                        <span>{project.relatedClipIds.length} clips</span>
                      </span>
                    )}
                  </div>
                </button>

                {/* Product Case Study Info Panel */}
                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    isHeroFeature ? 'lg:col-span-5 lg:p-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent-gold)]">
                        {pick(project.badgeText)}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-extrabold leading-snug sm:text-2xl">
                      {pick(project.title)}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-dark-secondary)]">
                      {pick(project.subtitle)}
                    </p>

                    {/* 2 Product Metrics Chips */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.value}
                          className="rounded-xl border border-white/12 bg-[var(--bg-dark-elevated)] px-3 py-2.5"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dark-secondary)]">
                            {pick(metric.label)}
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-bold text-[var(--text-dark-primary)]">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tool Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/12 bg-[var(--bg-dark-canvas)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-dark-secondary)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Primary Action CTA (>= 44px height) */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedVaultClip(null);
                      setSelectedProject(project);
                    }}
                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--accent-ember)] px-4 py-3 text-sm font-extrabold text-[#fffdf9] shadow-[3px_3px_0_#000] transition-transform hover:-translate-y-0.5 hover:bg-[var(--accent-ember-hover)]"
                  >
                    <span>{t.projects.inspectCta}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Expandable Full 9-Clip Mod Vault */}
        <div className="project-reveal mt-10 rounded-[24px] border border-[var(--border-dark-subtle)] bg-[var(--bg-dark-surface)] p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-gold)]/40 bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]">
                <Film className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold sm:text-xl">{t.projects.vaultTitle}</h3>
                <p className="mt-0.5 text-sm text-[var(--text-dark-secondary)]">
                  {t.projects.vaultSubtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-expanded={vaultOpen}
              onClick={() => setVaultOpen((prev) => !prev)}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/25 bg-[var(--bg-dark-elevated)] px-5 py-2.5 text-xs font-extrabold text-[var(--text-dark-primary)] transition-colors hover:border-[var(--accent-ember)]"
            >
              <span>{vaultOpen ? t.projects.vaultToggleClose : t.projects.vaultToggleOpen}</span>
              {vaultOpen ? (
                <ChevronUp className="h-4 w-4 text-[var(--accent-ember)]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[var(--accent-ember)]" />
              )}
            </button>
          </div>

          {vaultOpen && (
            <div className="mt-6 border-t border-[var(--border-dark-subtle)] pt-6">
              {/* Vault Category Filter Tabs */}
              <div
                role="group"
                aria-label={t.projects.vaultTitle}
                className="mb-5 flex flex-wrap gap-2"
              >
                {VAULT_FILTERS.map((filter) => {
                  const active = vaultFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setVaultFilter(filter.id)}
                      className="min-h-11 rounded-full border px-4 py-2 font-mono text-xs font-bold transition-colors"
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-ember)'
                          : 'var(--bg-dark-elevated)',
                        borderColor: active
                          ? 'var(--accent-ember)'
                          : 'var(--border-dark-subtle)',
                        color: '#fffdf9',
                      }}
                    >
                      {filter[lang]}
                    </button>
                  );
                })}
              </div>

              {/* 9-Clip Responsive Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredVaultClips.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      setSelectedVaultClip(clip);
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[var(--bg-dark-elevated)] text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-ember)]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <img
                        src={clip.posterSrc}
                        alt={pick(clip.title)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 right-2 rounded-md bg-black/80 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        {clip.durationLabel}
                      </span>
                      <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/65 text-white transition-transform group-hover:scale-110 group-hover:bg-[var(--accent-ember)]">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>
                    <div className="p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                        {pick(clip.categoryLabel)}
                      </span>
                      <p className="mt-1 text-sm font-extrabold text-[var(--text-dark-primary)]">
                        {pick(clip.title)}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--text-dark-secondary)]">
                        {pick(clip.summary)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Case Study & Video Player Modal */}
      <ProjectModal
        project={selectedProject}
        vaultClip={selectedVaultClip}
        onClose={() => {
          setSelectedProject(null);
          setSelectedVaultClip(null);
        }}
      />
    </section>
  );
}
