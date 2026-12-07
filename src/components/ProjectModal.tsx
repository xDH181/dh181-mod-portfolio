import { useEffect, useRef, useState } from 'react';
import {
  Cpu,
  Film,
  Scale,
  Sparkles,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import {
  getClipById,
  type FlagshipProject,
  type ModClip,
} from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';

interface ProjectModalProps {
  project: FlagshipProject | null;
  vaultClip: ModClip | null;
  onClose: () => void;
}

/**
 * Accessible Case Study Product Breakdown & Clip Player Modal
 * - Supports both full 4-pillar Flagship Case Study view (with related clip switcher)
 *   and quick single-clip playback from the 9-Clip Mod Vault.
 * - Full keyboard Escape close, backdrop close, initial close-button focus, and body scroll lock.
 */
export function ProjectModal({ project, vaultClip, onClose }: ProjectModalProps) {
  const { t, pick } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [activeClipId, setActiveClipId] = useState<string | null>(null);

  const isOpen = Boolean(project || vaultClip);

  useEffect(() => {
    if (project) {
      setActiveClipId(project.primaryClipId);
    } else if (vaultClip) {
      setActiveClipId(vaultClip.id);
    } else {
      setActiveClipId(null);
    }
  }, [project, vaultClip]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeClip = activeClipId
    ? getClipById(activeClipId)
    : vaultClip ?? (project ? getClipById(project.primaryClipId) : null);

  if (!activeClip) return null;

  const relatedClips = project
    ? project.relatedClipIds.map((id) => getClipById(id))
    : [activeClip];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090a1a]/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border-2 border-[var(--accent-prinny-bright)] bg-[var(--bg-dark-surface)] text-[var(--text-dark-primary)] shadow-[0_24px_70px_rgba(9,10,26,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-dark-subtle)] bg-[var(--bg-dark-canvas)]/90 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {project?.emblemSrc && (
              <img
                src={project.emblemSrc}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-xl border border-white/15 bg-black/40 object-contain p-0.5"
              />
            )}
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-bold tracking-wider text-[var(--accent-gold)]">
                {project ? project.indexLabel : pick(activeClip.categoryLabel)}
              </p>
              <h3
                id="project-modal-title"
                className="truncate text-lg font-extrabold sm:text-2xl"
              >
                {project ? pick(project.title) : pick(activeClip.title)}
              </h3>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.closeModal}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[var(--bg-dark-elevated)] text-[var(--text-dark-primary)] transition-colors hover:border-[var(--accent-ember)] hover:bg-[var(--accent-ember)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {/* Primary Cinema Video Player */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
            <video
              key={activeClip.videoSrc}
              src={activeClip.videoSrc}
              poster={activeClip.posterSrc}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black object-contain"
            />
          </div>

          {/* Related Clip Switcher (for multi-clip Flagship Case Studies) */}
          {relatedClips.length > 1 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold text-[var(--text-dark-secondary)]">
                <Film className="h-3.5 w-3.5 text-[var(--accent-ember)]" />
                <span>CLIPS ({relatedClips.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {relatedClips.map((clip) => {
                  const isActive = clip.id === activeClip.id;
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => setActiveClipId(clip.id)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors"
                      style={{
                        backgroundColor: isActive
                          ? 'var(--accent-ember)'
                          : 'var(--bg-dark-elevated)',
                        borderColor: isActive
                          ? 'var(--accent-ember)'
                          : 'var(--border-dark-subtle)',
                        color: '#fffdf9',
                      }}
                    >
                      <span>{pick(clip.title)}</span>
                      <span className="font-mono text-[10px] opacity-80">
                        {clip.durationLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Single Vault Clip Summary (when opened directly from 9-Clip Vault) */}
          {!project && (
            <div className="mt-5 rounded-2xl border border-white/15 bg-[var(--bg-dark-elevated)] p-5">
              <p className="text-sm leading-relaxed text-[var(--text-dark-primary)]">
                {pick(activeClip.summary)}
              </p>
            </div>
          )}

          {/* Full 4-Pillar Game Product Breakdown (when inspecting a Flagship Case Study) */}
          {project && (
            <>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-[var(--bg-dark-elevated)] p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-ember)]">
                    <Target className="h-4 w-4 shrink-0" />
                    <span>{t.projects.modalProblem}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-dark-secondary)]">
                    {pick(project.breakdown.problem)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[var(--bg-dark-elevated)] p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-gold)]">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>{t.projects.modalProductDesign}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-dark-secondary)]">
                    {pick(project.breakdown.productDesign)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[var(--bg-dark-elevated)] p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-400">
                    <Scale className="h-4 w-4 shrink-0" />
                    <span>{t.projects.modalBalance}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-dark-secondary)]">
                    {pick(project.breakdown.balance)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[var(--bg-dark-elevated)] p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-sky-400">
                    <Cpu className="h-4 w-4 shrink-0" />
                    <span>{t.projects.modalExecution}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-dark-secondary)]">
                    {pick(project.breakdown.execution)}
                  </p>
                </div>
              </div>

              {/* Tools Footer inside Modal */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-dark-subtle)] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--text-dark-secondary)]">
                    <Wrench className="h-3.5 w-3.5 text-[var(--accent-ember)]" />
                    {t.projects.modalTools}:
                  </span>
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/15 bg-[var(--bg-dark-canvas)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-dark-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--border-ink)] bg-[var(--accent-ember)] px-5 py-2 text-xs font-extrabold text-[#fffdf9] transition-colors hover:bg-[var(--accent-ember-hover)]"
                >
                  {t.projects.closeModal}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
