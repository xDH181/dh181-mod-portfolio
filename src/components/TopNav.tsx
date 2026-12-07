import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { MEDIA_PATHS, PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useLanguage } from '../hooks/useLanguage';

export type SectionId = 'hero' | 'about' | 'skills' | 'projects' | 'contact';

interface TopNavProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

const NAV_ORDER: { id: SectionId; num: string }[] = [
  { id: 'hero', num: '01' },
  { id: 'about', num: '02' },
  { id: 'skills', num: '2.1' },
  { id: 'projects', num: '03' },
  { id: 'contact', num: '04' },
];

export function TopNav({ activeSection, onNavigate }: TopNavProps) {
  const { lang, t, toggleLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const isOnHero = activeSection === 'hero';
  const isLightThemeSection = activeSection === 'about' || activeSection === 'skills';

  useEffect(() => {
    if (isOnHero && menuOpen) {
      setMenuOpen(false);
    }
  }, [isOnHero, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        aria-hidden={isOnHero}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          transform: isOnHero ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
          opacity: isOnHero ? 0 : 1,
          pointerEvents: isOnHero ? 'none' : 'auto',
          backgroundColor: isLightThemeSection
            ? 'rgba(243, 244, 252, 0.94)'
            : 'rgba(17, 19, 41, 0.88)',
          borderBottom: isLightThemeSection
            ? '2px solid var(--border-ink)'
            : '1px solid var(--border-dark-subtle)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          {/* Identity Brand Button */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex min-h-11 items-center gap-3 rounded-xl px-1.5 text-left transition-transform hover:scale-[1.01]"
          >
            <img
              src={MEDIA_PATHS.prinnyHero}
              alt="DH181 Mascot"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border-2 border-[var(--accent-ember)] bg-[var(--bg-dark-elevated)] object-contain p-0.5"
            />
            <div>
              <p
                className="font-mono text-[11px] font-bold tracking-wider"
                style={{
                  color: isLightThemeSection
                    ? 'var(--accent-ember-ink)'
                    : 'var(--accent-ember)',
                }}
              >
                {PORTFOLIO_CONFIG.roleCode}
              </p>
              <p
                className="text-sm font-extrabold leading-tight"
                style={{
                  color: isLightThemeSection
                    ? 'var(--text-light-primary)'
                    : 'var(--text-dark-primary)',
                }}
              >
                {PORTFOLIO_CONFIG.alias}
                <span className="hidden sm:inline"> · {PORTFOLIO_CONFIG.fullName}</span>
              </p>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ORDER.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold tracking-wide transition-all"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--accent-ember)'
                      : 'transparent',
                    color: isActive
                      ? '#fffdf9'
                      : isLightThemeSection
                        ? 'var(--text-light-primary)'
                        : 'var(--text-dark-primary)',
                    border: isActive && isLightThemeSection
                      ? '2px solid var(--border-ink)'
                      : '2px solid transparent',
                  }}
                >
                  <span className="font-mono text-[10px] opacity-80">{item.num}</span>
                  <span>{t.nav[item.id]}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Toggle + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.nav.langToggleLabel}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: isLightThemeSection
                  ? 'var(--bg-light-surface)'
                  : 'var(--bg-dark-surface)',
                color: isLightThemeSection
                  ? 'var(--text-light-primary)'
                  : 'var(--text-dark-primary)',
                border: isLightThemeSection
                  ? '2px solid var(--border-ink)'
                  : '1.5px solid var(--border-dark-subtle)',
              }}
            >
              <Globe className="h-4 w-4 text-[var(--accent-ember)]" />
              <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
              style={{
                backgroundColor: isLightThemeSection
                  ? 'var(--bg-light-surface)'
                  : 'var(--bg-dark-surface)',
                color: isLightThemeSection
                  ? 'var(--text-light-primary)'
                  : 'var(--text-dark-primary)',
                border: isLightThemeSection
                  ? '2px solid var(--border-ink)'
                  : '1.5px solid var(--border-dark-subtle)',
              }}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer Menu */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t px-4 py-4 lg:hidden"
            style={{
              backgroundColor: isLightThemeSection
                ? 'var(--bg-light-canvas)'
                : 'var(--bg-dark-surface)',
              borderColor: isLightThemeSection
                ? 'var(--border-ink)'
                : 'var(--border-dark-subtle)',
            }}
          >
            <div className="flex flex-col gap-2">
              {NAV_ORDER.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="flex min-h-12 w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-bold"
                    style={{
                      backgroundColor: isActive
                        ? 'var(--accent-ember)'
                        : isLightThemeSection
                          ? 'var(--bg-light-surface)'
                          : 'var(--bg-dark-elevated)',
                      color: isActive
                        ? '#fffdf9'
                        : isLightThemeSection
                          ? 'var(--text-light-primary)'
                          : 'var(--text-dark-primary)',
                      border: isLightThemeSection
                        ? '2px solid var(--border-ink)'
                        : '1px solid var(--border-dark-subtle)',
                    }}
                  >
                    <span>{t.nav[item.id]}</span>
                    <span className="font-mono text-xs opacity-80">{item.num}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Desktop Right-Edge Chapter Progress Rail (hidden while on pure Hero banner) */}
      <aside
        aria-label="Page progress"
        aria-hidden={isOnHero}
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-300 lg:flex"
        style={{
          opacity: isOnHero ? 0 : 1,
          pointerEvents: isOnHero ? 'none' : 'auto',
        }}
      >
        {NAV_ORDER.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={`${item.num} ${t.nav[item.id]}`}
              title={`${item.num} · ${t.nav[item.id]}`}
              className="group relative flex h-7 w-7 items-center justify-center rounded-full focus-visible:outline-2"
            >
              <span
                className="block rounded-full transition-all duration-200"
                style={{
                  width: isActive ? '12px' : '8px',
                  height: isActive ? '28px' : '8px',
                  backgroundColor: isActive
                    ? 'var(--accent-ember)'
                    : isLightThemeSection
                      ? 'rgba(20, 18, 16, 0.35)'
                      : 'rgba(250, 247, 242, 0.4)',
                  border: isActive
                    ? '2px solid #fffdf9'
                    : '1px solid transparent',
                }}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
