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

/**
 * Page 3 — Simplified, Airy Elden Ring Mod Showcase (Prinny Night Palette)
 * - Clean 2x2 gallery grid focusing on gameplay visual + short title + 1-line pitch.
 * - All detailed Product Breakdown pillars, metrics, tools & related clips live inside ProjectModal.
 * - Full 9-Clip Mod Vault tucked cleanly into a collapsible drawer below.
 */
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
          y: 26,
          opacity: 0,
          duration: 0.6,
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
      id="projects"
      ref={sectionRef}
      data-section="projects"
      className="bg-forge-grid relative border-t-4 border-[var(--accent-ember)] px-4 py-20 text-[var(--text-dark-primary)] sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Clean Airy Header with Lounging Prinny (H2.png spirit) */}
        <div className="project-reveal mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-gold)]">
              {t.projects.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">
              {t.projects.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-dark-secondary)] sm:text-base">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          <img
            src={MEDIA_PATHS.prinnyLounge}
            alt="Prinny Showcase Mascot"
            width={110}
            height={76}
            className="h-16 w-auto self-start object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] sm:h-20 sm:self-end"
          />
        </div>

        {/* Clean, Scannable 2x2 Flagship Gallery — Zero Clutter on Card Surface */}
        <div className="grid gap-6 md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project) => {
            const primaryClip = getClipById(project.primaryClipId);

            return (
              <article
                key={project.id}
                className="project-reveal forge-card forge-card-interactive group flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVaultClip(null);
                    setSelectedProject(project);
                  }}
                  aria-label={`${pick(project.title)} — ${t.projects.inspectCta}`}
                  className="flex h-full w-full flex-col text-left"
                >
                  {/* Uncluttered 16:9 Gameplay Frame */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0c0d1e]">
                    <img
                      src={primaryClip.posterSrc}
                      alt={pick(project.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#111329]/80 via-transparent to-transparent"
                    />

                    {/* Malevolent Shrine Emblem (V3.png signature accent on Sukuna Domain only) */}
                    {project.emblemSrc && (
                      <img
                        src={project.emblemSrc}
                        alt="Malevolent Shrine Emblem"
                        width={52}
                        height={52}
                        className="absolute right-3 top-3 h-12 w-12 rounded-xl border border-white/20 bg-[#111329]/70 object-contain p-1 backdrop-blur-sm"
                      />
                    )}

                    {/* Clean Centered Play Indicator */}
                    <span className="absolute left-1/2 top-1/2 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--accent-gold)] bg-[var(--accent-ember)]/95 text-white shadow-[0_10px_24px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    {/* Minimal Bottom-Right Duration Chip */}
                    <span className="absolute bottom-3 right-3 rounded-md bg-[#111329]/85 px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--text-dark-primary)] backdrop-blur-sm">
                      {primaryClip.durationLabel}
                    </span>
                  </div>

                  {/* Minimal Card Copy: Tag + Title + 1-line Summary + Subtle CTA */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                        {project.indexLabel}
                      </p>
                      <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-[var(--text-dark-primary)] transition-colors group-hover:text-[var(--accent-gold)]">
                        {pick(project.title)}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-dark-secondary)]">
                        {pick(project.subtitle)}
                      </p>
                    </div>

                    <div className="mt-5 flex min-h-11 items-center justify-between border-t border-[var(--border-dark-subtle)] pt-3.5 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-dark-primary)] transition-colors group-hover:text-[var(--accent-gold)]">
                        <span>{t.projects.inspectCta}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-dark-secondary)]">
                        {project.relatedClipIds.length}{' '}
                        {project.relatedClipIds.length > 1 ? 'clips' : 'clip'}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Sleek, Minimal Expandable 9-Clip Mod Vault */}
        <div className="project-reveal mt-10 rounded-2xl border border-[var(--border-dark-subtle)] bg-[var(--bg-dark-surface)]/85 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Film className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
              <div>
                <h3 className="text-base font-extrabold">{t.projects.vaultTitle}</h3>
                <p className="text-xs text-[var(--text-dark-secondary)]">
                  {t.projects.vaultSubtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-expanded={vaultOpen}
              onClick={() => setVaultOpen((prev) => !prev)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border-dark-subtle)] bg-[var(--bg-dark-elevated)] px-5 py-2 text-xs font-extrabold text-[var(--text-dark-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <span>{vaultOpen ? t.projects.vaultToggleClose : t.projects.vaultToggleOpen}</span>
              {vaultOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {vaultOpen && (
            <div className="mt-5 border-t border-[var(--border-dark-subtle)] pt-5">
              {/* Compact Category Filters */}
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
                        color: '#f7f8ff',
                      }}
                    >
                      {filter[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Clean 3-Column Vault Thumbnails */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredVaultClips.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      setSelectedVaultClip(clip);
                    }}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-dark-subtle)] bg-[var(--bg-dark-elevated)] text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0c0d1e]">
                      <img
                        src={clip.posterSrc}
                        alt={pick(clip.title)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 right-2 rounded bg-[#111329]/85 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        {clip.durationLabel}
                      </span>
                      <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[#111329]/75 text-white transition-transform group-hover:scale-110 group-hover:bg-[var(--accent-ember)]">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <p className="text-sm font-bold text-[var(--text-dark-primary)] group-hover:text-[var(--accent-gold)]">
                        {pick(clip.title)}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[var(--text-dark-secondary)]">
                        {pick(clip.categoryLabel)}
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
