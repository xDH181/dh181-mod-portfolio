import { Globe, Layers, CheckCircle2 } from 'lucide-react';
import {
  JD_ROLE_FIT_BARS,
  MEDIA_PATHS,
  PORTFOLIO_CONFIG,
} from './data/portfolioConfig';
import { GAME_LITERACY_GENRES } from './data/gameLiteracy';
import { FLAGSHIP_PROJECTS, MOD_VAULT_CLIPS } from './data/projects';
import { useLanguage } from './hooks/useLanguage';

/**
 * Gate 1 Foundation Shell
 * Xác minh Design Tokens, Bilingual VN/EN, Media Assets & Data Architecture
 * Các chương giao diện tương tác đầy đủ sẽ được xây dựng ở Gate 2, Gate 3 và Gate 4.
 */
export function App() {
  const { lang, t, toggleLang, pick } = useLanguage();

  return (
    <div className="min-h-dvh bg-[var(--bg-dark-canvas)] text-[var(--text-dark-primary)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border-dark-subtle)] bg-[var(--bg-dark-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={MEDIA_PATHS.prinnyHero}
              alt="DH181 Prinny Mascot"
              className="h-9 w-9 rounded-full border border-[var(--accent-ember)] bg-[var(--bg-dark-elevated)] object-contain p-0.5"
            />
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--accent-ember)]">
                {PORTFOLIO_CONFIG.roleCode}
              </p>
              <p className="text-sm font-bold leading-tight">
                {PORTFOLIO_CONFIG.fullName} · {PORTFOLIO_CONFIG.alias}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.langToggleLabel}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-dark-subtle)] bg-[var(--bg-dark-surface)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-dark-primary)] transition hover:border-[var(--accent-ember)]"
          >
            <Globe className="h-4 w-4 text-[var(--accent-ember)]" />
            <span>{lang === 'vi' ? 'VI / EN' : 'EN / VI'}</span>
          </button>
        </div>
      </header>

      <main>
        {/* Gate 1 Foundation Overview — Dark Layer Preview */}
        <section id="hero" className="bg-forge-grid px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-ember)]/50 bg-[var(--accent-ember)]/15 px-4 py-1.5 font-mono text-xs font-bold tracking-wide text-[var(--accent-ember)]">
              <Layers className="h-3.5 w-3.5" />
              <span>GATE 1 FOUNDATION · {t.hero.badge}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
              {t.hero.headline}{' '}
              <span className="text-[var(--accent-ember)]">({PORTFOLIO_CONFIG.alias})</span>
            </h1>

            <p className="mt-4 max-w-2xl text-lg text-[var(--text-dark-secondary)]">
              {pick(PORTFOLIO_CONFIG.roleTagline)}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="forge-card p-6">
                <p className="font-mono text-xs text-[var(--accent-gold)]">DESIGN SYSTEM</p>
                <p className="mt-2 text-2xl font-extrabold">Dual-Contrast</p>
                <p className="mt-1 text-sm text-[var(--text-dark-secondary)]">
                  Dark Elden-Forge × Neo-Brutalist Game Zine
                </p>
              </div>
              <div className="forge-card p-6">
                <p className="font-mono text-xs text-[var(--accent-gold)]">GAME LITERACY</p>
                <p className="mt-2 text-2xl font-extrabold">
                  {GAME_LITERACY_GENRES.length} Genres
                </p>
                <p className="mt-1 text-sm text-[var(--text-dark-secondary)]">
                  {t.about.literacyHint}
                </p>
              </div>
              <div className="forge-card p-6">
                <p className="font-mono text-xs text-[var(--accent-gold)]">MOD CASE STUDIES</p>
                <p className="mt-2 text-2xl font-extrabold">
                  {FLAGSHIP_PROJECTS.length} Flagships
                </p>
                <p className="mt-1 text-sm text-[var(--text-dark-secondary)]">
                  + {MOD_VAULT_CLIPS.length} web-optimized clips
                </p>
              </div>
              <div className="forge-card p-6">
                <p className="font-mono text-xs text-[var(--accent-gold)]">JD ALIGNMENT</p>
                <p className="mt-2 text-2xl font-extrabold">
                  {JD_ROLE_FIT_BARS.length} Core Pillars
                </p>
                <p className="mt-1 text-sm text-[var(--text-dark-secondary)]">
                  {PORTFOLIO_CONFIG.roleCode}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gate 1 Foundation Preview — Bright Game-Zine Layer Preview */}
        <section id="about" className="bg-zine-grid px-4 py-16 text-[var(--text-light-primary)] sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <div className="jd-card p-6">
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-ember-ink)]">
                {t.about.jdCardHeader}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold">{t.about.sectionTitle}</h2>
              <p className="mt-2 text-sm text-[var(--text-light-secondary)]">
                {pick(PORTFOLIO_CONFIG.major)} · {pick(PORTFOLIO_CONFIG.university)}
              </p>
              <div className="mt-5 space-y-3">
                {JD_ROLE_FIT_BARS.map((bar) => (
                  <div key={bar.id} className="grid grid-cols-[150px_1fr] items-center gap-3">
                    <span className="text-sm font-bold">{pick(bar.label)}</span>
                    <div className="grid grid-cols-5 gap-1.5" aria-label={`${bar.score}/5`}>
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
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-prinny)]">
                ROADMAP · 4 GATES
              </p>
              <h2 className="mt-2 text-2xl font-extrabold">Foundation Ready</h2>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prinny)]" />
                  <span>
                    <strong>Gate 1:</strong> Architecture, Design System, Media Pipeline & Config
                  </span>
                </li>
                <li className="flex items-start gap-2 opacity-75">
                  <span className="mt-0.5 font-mono text-xs font-bold">[02]</span>
                  <span>
                    <strong>Gate 2:</strong> Page 1 Auto-Loop Hero, Prinny Cursor & Smooth Motion
                  </span>
                </li>
                <li className="flex items-start gap-2 opacity-75">
                  <span className="mt-0.5 font-mono text-xs font-bold">[03]</span>
                  <span>
                    <strong>Gate 3:</strong> Page 2 Bio + 11-Genre Atlas & Page 2.1 Skills Cloud
                  </span>
                </li>
                <li className="flex items-start gap-2 opacity-75">
                  <span className="mt-0.5 font-mono text-xs font-bold">[04]</span>
                  <span>
                    <strong>Gate 4:</strong> Page 3 Mod Showcase, 9-Clip Vault & 5-Viewport QA
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
