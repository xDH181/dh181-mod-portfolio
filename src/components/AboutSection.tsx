import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Check,
  Copy,
  Gamepad2,
  Github,
  GraduationCap,
  Mail,
  Phone,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  JD_ROLE_FIT_BARS,
  MEDIA_PATHS,
  PORTFOLIO_CONFIG,
} from '../data/portfolioConfig';
import { GAME_LITERACY_GENRES } from '../data/gameLiteracy';
import { useLanguage } from '../hooks/useLanguage';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AboutSection() {
  const { lang, t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedGenreId, setSelectedGenreId] = useState<string>(
    GAME_LITERACY_GENRES[0].id,
  );
  const [copied, setCopied] = useState(false);

  const selectedGenre =
    GAME_LITERACY_GENRES.find((g) => g.id === selectedGenreId) ??
    GAME_LITERACY_GENRES[0];

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-reveal', {
          y: 28,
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

        gsap.to('.prinny-idle-float', {
          y: -8,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      data-section="about"
      className="bg-zine-grid relative border-t-4 border-[var(--accent-ember)] px-4 pb-20 pt-24 text-[var(--text-light-primary)] sm:px-6 lg:pb-28 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Eyebrow & Heading */}
        <div className="about-reveal mb-8 flex flex-col gap-3 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--border-ink)] bg-[var(--card-sun)] px-3.5 py-1 font-mono text-xs font-bold tracking-wider text-[var(--text-light-primary)] shadow-[3px_3px_0_var(--border-ink)]">
              {t.about.sectionTag}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
              {t.about.sectionTitle}
            </h2>
          </div>

          {/* Quick Recruiter Contact Bar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--border-ink)] bg-[var(--bg-light-surface)] px-4 py-2 text-xs font-bold text-[var(--text-light-primary)] shadow-[3px_3px_0_var(--border-ink)] transition-transform hover:-translate-y-0.5"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-700" />
              ) : (
                <Mail className="h-4 w-4 text-[var(--accent-ember-ink)]" />
              )}
              <span className="font-mono">
                {copied ? t.contact.copiedEmail : PORTFOLIO_CONFIG.email}
              </span>
              {!copied && <Copy className="h-3.5 w-3.5 opacity-60" />}
            </button>

            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--border-ink)] bg-[var(--accent-prinny)] px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0_var(--border-ink)] transition-transform hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" />
              <span className="font-mono">xDH181</span>
            </a>
          </div>
        </div>

        {/* Main H1 (Desktop) / V1 (Mobile) Inspired Asymmetric Layout */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Identity Pillar (H1.png Mascot + Bold Comic Logotype; V1.png centered on Mobile) */}
          <div className="about-reveal flex flex-col items-center rounded-[22px] border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-light-surface)] p-6 text-center shadow-[5px_5px_0_var(--border-ink)] lg:col-span-4 lg:sticky lg:top-24">
            <div className="mb-3 flex w-full items-center justify-between">
              <span className="rounded-full border-2 border-[var(--border-ink)] bg-[var(--accent-ember)] px-3 py-1 font-mono text-[11px] font-bold text-white">
                {PORTFOLIO_CONFIG.roleCode}
              </span>
              <span className="font-mono text-xs font-bold text-[var(--text-light-secondary)]">
                {pick(PORTFOLIO_CONFIG.location)}
              </span>
            </div>

            {/* Hero Prinny on Desktop (H1.png) / Waving Prinny on Mobile (V1.png) */}
            <div className="relative my-2 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border-2 border-dashed border-[var(--accent-prinny)]/40 bg-[var(--card-sky)]/75"
              />
              <img
                src={MEDIA_PATHS.prinnyHero}
                alt="Hero Prinny Mascot — DH181"
                width={240}
                height={240}
                className="prinny-idle-float relative z-10 hidden h-56 w-56 object-contain drop-shadow-[0_10px_14px_rgba(22,24,48,0.25)] lg:block"
              />
              <img
                src={MEDIA_PATHS.prinnyWave}
                alt="Waving Prinny Mascot — DH181"
                width={220}
                height={220}
                className="prinny-idle-float relative z-10 h-52 w-52 object-contain drop-shadow-[0_10px_14px_rgba(22,24,48,0.25)] lg:hidden"
              />
            </div>

            {/* Bold Comic Logotype inspired by H1.png in Prinny Cobalt */}
            <div className="mt-2 w-full">
              <div className="flex items-center justify-center gap-3 font-display text-lg font-extrabold tracking-tight text-[var(--accent-prinny)]">
                <span>Lê Hải</span>
                <span className="rounded-md border-2 border-[var(--border-ink)] bg-[var(--card-sun)] px-2 py-0.5 font-mono text-xs font-extrabold text-[var(--text-light-primary)]">
                  {PORTFOLIO_CONFIG.alias}
                </span>
              </div>
              <p
                className="mt-1 font-display text-5xl font-extrabold leading-none tracking-tight text-[var(--accent-prinny)]"
                style={{
                  textShadow: '3px 3px 0 #161830',
                  WebkitTextStroke: '1px #161830',
                }}
              >
                ĐĂNG
              </p>
              <p className="mt-3 text-sm font-semibold text-[var(--text-light-secondary)]">
                {pick(PORTFOLIO_CONFIG.roleTagline)}
              </p>
            </div>

            {/* Direct Phone Pill */}
            <a
              href={`tel:${PORTFOLIO_CONFIG.phone}`}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-light-canvas)] px-4 py-2 font-mono text-xs font-bold text-[var(--text-light-primary)] transition-colors hover:bg-[var(--card-sun)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent-ember-ink)]" />
              <span>{PORTFOLIO_CONFIG.phone}</span>
            </a>
          </div>

          {/* Right Asymmetric Bento-Pop Stack (Sky Blue + JD Orange-Shadow + Crimson Experience) */}
          <div className="grid gap-6 lg:col-span-8">
            {/* Top 2 Pop Cards echoing H1.png & V1.png */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Sky Blue Card — Education & CS Math Foundation */}
              <article
                className="about-reveal zine-card zine-card-interactive p-6"
                style={{ backgroundColor: 'var(--card-sky)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-light-surface)]">
                    <GraduationCap className="h-5 w-5 text-[var(--accent-prinny)]" />
                  </span>
                  <h3 className="text-lg font-extrabold">{t.about.educationLabel}</h3>
                </div>
                <p className="mt-4 text-base font-extrabold leading-snug">
                  {pick(PORTFOLIO_CONFIG.university)}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-light-secondary)]">
                  {pick(PORTFOLIO_CONFIG.major)}
                </p>
                <p className="mt-3 border-t-2 border-[var(--border-ink)]/15 pt-3 text-xs font-medium leading-relaxed text-[var(--text-light-secondary)]">
                  {lang === 'vi'
                    ? 'Nền tảng vững về toán rời rạc, xác suất thống kê, cấu trúc dữ liệu & phân tích thuật toán — trực tiếp phục vụ cân bằng game & đọc dữ liệu test.'
                    : 'Strong foundation in discrete math, probability, data structures & algorithm analysis—applied directly to game balance and playtest telemetry.'}
                </p>
              </article>

              {/* Crimson Coral Card — Self-Initiated Proof of Work */}
              <article
                className="about-reveal zine-card zine-card-interactive p-6"
                style={{ backgroundColor: 'var(--card-crimson)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-light-surface)]">
                    <Swords className="h-5 w-5 text-[var(--accent-ember-ink)]" />
                  </span>
                  <h3 className="text-lg font-extrabold">{t.about.experienceLabel}</h3>
                </div>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-[var(--text-light-primary)]">
                  {t.about.experienceSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Elden Ring', 'ID Conflict Merge', 'Custom Spells', 'Moveset VFX/Hitbox'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-light-surface)] px-2.5 py-1 font-mono text-[11px] font-bold"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </article>
            </div>

            {/* Signature JD.png Card — P2 · PRODUCT 5-Bar Alignment Matrix */}
            <article className="about-reveal jd-card p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[var(--border-ink)]/15 pb-4">
                <div>
                  <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-ember-ink)]">
                    {t.about.jdCardHeader}
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">
                    {pick(PORTFOLIO_CONFIG.roleTitle)}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-light-secondary)]">
                    {t.about.jdCardSubtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--accent-prinny)] px-3.5 py-2 font-mono text-xs font-bold text-white">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span>JD MATCH</span>
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {JD_ROLE_FIT_BARS.map((bar) => (
                  <div
                    key={bar.id}
                    className="rounded-xl border-2 border-[var(--border-ink)]/15 bg-[var(--bg-light-canvas)]/75 p-3.5"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-sm font-extrabold">{pick(bar.label)}</span>
                      <div
                        className="grid w-full max-w-[240px] grid-cols-5 gap-1.5"
                        role="img"
                        aria-label={`${pick(bar.label)}: ${bar.score} / 5`}
                      >
                        {[1, 2, 3, 4, 5].map((step) => (
                          <span
                            key={step}
                            className="h-3 rounded-[3px] border border-[var(--border-ink)]/30"
                            style={{
                              backgroundColor:
                                step <= bar.score
                                  ? 'var(--border-ink)'
                                  : 'var(--bg-light-muted)',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--text-light-secondary)]">
                      {pick(bar.evidence)}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>

        {/* Interactive 11-Genre Game Literacy Atlas (Warm Sun Neo-Brutalist Showcase) */}
        <div
          className="about-reveal zine-card mt-8 p-6 sm:p-8"
          style={{ backgroundColor: 'var(--card-sun)' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-prinny)]">
                <Gamepad2 className="h-4 w-4" />
                <span>{t.about.literacyHint}</span>
              </div>
              <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {t.about.literacyTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-light-secondary)]">
                {t.about.literacySubtitle}
              </p>
            </div>
          </div>

          {/* 11 Interactive Genre Filter Pills (min-h-11 >= 44px touch target) */}
          <div
            role="tablist"
            aria-label={t.about.literacyTitle}
            className="mt-6 flex flex-wrap gap-2"
          >
            {GAME_LITERACY_GENRES.map((item) => {
              const isSelected = item.id === selectedGenre.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGenreId(item.id)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--border-ink)] px-4 py-2 text-xs font-extrabold transition-all sm:text-sm"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--accent-prinny)'
                      : 'var(--bg-light-surface)',
                    color: isSelected ? '#ffffff' : 'var(--text-light-primary)',
                    boxShadow: isSelected
                      ? '3px 3px 0 var(--accent-ember)'
                      : '2px 2px 0 var(--border-ink)',
                    transform: isSelected ? 'translate3d(-1px, -1px, 0)' : 'none',
                  }}
                >
                  <span>{pick(item.genre)}</span>
                  <span
                    className="rounded-full px-1.5 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--accent-ember)'
                        : 'var(--bg-light-muted)',
                      color: isSelected ? '#fffdf9' : 'var(--text-light-primary)',
                    }}
                  >
                    {item.games.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Genre Product Lens Spotlight Panel */}
          <div
            role="tabpanel"
            className="mt-6 grid gap-5 rounded-2xl border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-light-surface)] p-5 shadow-[4px_4px_0_var(--border-ink)] md:grid-cols-12 md:items-center sm:p-6"
          >
            <div className="md:col-span-5">
              <span
                className="inline-block rounded-lg border-2 border-[var(--border-ink)] px-3 py-1 font-mono text-xs font-bold"
                style={{ backgroundColor: `var(${selectedGenre.accentVar})` }}
              >
                {pick(selectedGenre.designTag)}
              </span>
              <h4 className="mt-3 text-2xl font-extrabold">{pick(selectedGenre.genre)}</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedGenre.games.map((game) => (
                  <span
                    key={game}
                    className="rounded-full border border-[var(--border-ink)]/30 bg-[var(--bg-light-canvas)] px-3 py-1 text-xs font-bold text-[var(--text-light-primary)]"
                  >
                    {game}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-[var(--border-ink)]/15 pt-4 md:col-span-7 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ember-ink)]">
                {t.about.productLensLabel}
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[var(--text-light-primary)]">
                “{pick(selectedGenre.productLens)}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
