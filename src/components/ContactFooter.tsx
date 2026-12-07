import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  Phone,
} from 'lucide-react';
import { MEDIA_PATHS, PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../hooks/useLanguage';
import type { SectionId } from './TopNav';

interface ContactFooterProps {
  onNavigate: (id: SectionId) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  const { lang, t, pick } = useLanguage();
  const [copied, setCopied] = useState(false);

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

  return (
    <footer
      id="contact"
      data-section="contact"
      className="relative border-t border-[var(--border-dark-subtle)] bg-[var(--bg-dark-surface)] px-4 pb-12 pt-16 text-[var(--text-dark-primary)] sm:px-6 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Highlight Recruiter CTA Card in Prinny Night & Gold */}
        <div className="rounded-[26px] border-2 border-[var(--accent-prinny-bright)] bg-[var(--bg-dark-canvas)] p-6 shadow-[0_20px_50px_rgba(9,10,26,0.55)] sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 sm:items-center">
              <img
                src={MEDIA_PATHS.prinnyHero}
                alt="Hero Prinny Mascot"
                width={80}
                height={80}
                className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[var(--accent-gold)] bg-[var(--bg-dark-elevated)] object-contain p-1 sm:h-20 sm:w-20"
              />
              <div>
                <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent-gold)]">
                  {t.contact.badge}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold sm:text-4xl">
                  {t.contact.heading}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--text-dark-secondary)] sm:text-base">
                  {t.contact.subheading}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('hero')}
              aria-label={lang === 'vi' ? 'Về đầu trang' : 'Back to top'}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white/25 bg-[var(--bg-dark-elevated)] px-5 py-3 font-mono text-xs font-bold text-[var(--text-dark-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] lg:self-center"
            >
              <ArrowUp className="h-4 w-4" />
              <span>{lang === 'vi' ? 'Về đầu trang' : 'Back to top'}</span>
            </button>
          </div>

          {/* 3 Direct Recruiter Action Tiles */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {/* Email 1-click copy */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[var(--bg-dark-surface)] px-5 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-ember)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-ember)]/15 text-[var(--accent-ember)]">
                  {copied ? <Check className="h-5 w-5 text-emerald-400" /> : <Mail className="h-5 w-5" />}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold uppercase text-[var(--text-dark-secondary)]">
                    {copied ? t.contact.copiedEmail : t.contact.copyEmail}
                  </p>
                  <p className="truncate font-mono text-sm font-bold text-[var(--text-dark-primary)]">
                    {PORTFOLIO_CONFIG.email}
                  </p>
                </div>
              </div>
              <Copy className="h-4 w-4 shrink-0 text-[var(--text-dark-secondary)]" />
            </button>

            {/* Phone */}
            <a
              href={`tel:${PORTFOLIO_CONFIG.phone}`}
              className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[var(--bg-dark-surface)] px-5 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold uppercase text-[var(--text-dark-secondary)]">
                    {t.contact.callLabel}
                  </p>
                  <p className="truncate font-mono text-sm font-bold text-[var(--text-dark-primary)]">
                    {PORTFOLIO_CONFIG.phone}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-dark-secondary)]" />
            </a>

            {/* GitHub */}
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[var(--bg-dark-surface)] px-5 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent-prinny-bright)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-prinny)]/30 text-[#c7d2fe]">
                  <Github className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold uppercase text-[var(--text-dark-secondary)]">
                    {t.contact.githubLabel}
                  </p>
                  <p className="truncate font-mono text-sm font-bold text-[var(--text-dark-primary)]">
                    github.com/xDH181
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-dark-secondary)]" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[var(--border-dark-subtle)] pt-6 text-center font-mono text-xs text-[var(--text-dark-secondary)] sm:flex-row sm:text-left">
          <p>
            © 2026 {PORTFOLIO_CONFIG.fullName} ({PORTFOLIO_CONFIG.alias}) ·{' '}
            {pick(PORTFOLIO_CONFIG.roleTitle)}
          </p>
          <p>{pick(PORTFOLIO_CONFIG.university)}</p>
        </div>
      </div>
    </footer>
  );
}
