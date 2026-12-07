import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { selectHeroMedia } from '../hooks/useHeroMedia';
import { HeroSection } from '../components/HeroSection';
import { TopNav } from '../components/TopNav';
import { LanguageProvider } from '../hooks/useLanguage';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

describe('Gate 2 — Pure Full-Bleed Hero Banner & Adaptive Navigation', () => {
  let observerCallback: ObserverCallback | null = null;
  const playMock = vi.fn().mockResolvedValue(undefined);
  const pauseMock = vi.fn();

  beforeEach(() => {
    observerCallback = null;
    playMock.mockClear();
    pauseMock.mockClear();

    Object.defineProperty(HTMLMediaElement.prototype, 'play', {
      configurable: true,
      value: playMock,
    });
    Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
      configurable: true,
      value: pauseMock,
    });

    class MockIntersectionObserver {
      constructor(cb: ObserverCallback) {
        observerCallback = cb;
      }
      observe() {}
      disconnect() {}
      unobserve() {}
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  it('selects portrait banner.mp4 on mobile/tablet portrait and desktop HeroClip.mp4 on landscape', () => {
    expect(selectHeroMedia(390, 844).variant).toBe('mobile');
    expect(selectHeroMedia(768, 1024).variant).toBe('mobile');
    expect(selectHeroMedia(1280, 720).variant).toBe('desktop');
    expect(selectHeroMedia(1440, 900).variant).toBe('desktop');
    expect(selectHeroMedia(1920, 1080).variant).toBe('desktop');
  });

  it('renders pure full-bleed auto-looping video with zero buttons/overlays and pauses strictly off-screen', () => {
    const { container } = render(
      <LanguageProvider>
        <HeroSection />
      </LanguageProvider>,
    );

    const video = screen.getByLabelText(/Elden Ring Modding Hero Gameplay Showcase/i);
    expect(video).toHaveAttribute('loop');
    expect(video).toHaveAttribute('autoplay');
    expect(video).toHaveAttribute('playsinline');
    expect(container.querySelectorAll('button')).toHaveLength(0);

    const section = container.querySelector('section#hero');
    expect(section).toHaveAttribute('data-hero-playing', 'true');

    // Scroll completely out of Hero (intersectionRatio = 0, isIntersecting = false)
    act(() => {
      observerCallback?.([{ isIntersecting: false, intersectionRatio: 0 }]);
    });

    expect(pauseMock).toHaveBeenCalledTimes(1);
    expect(section).toHaveAttribute('data-hero-playing', 'false');

    // Scroll back into Hero -> resumes playback
    act(() => {
      observerCallback?.([{ isIntersecting: true, intersectionRatio: 0.25 }]);
    });

    expect(playMock).toHaveBeenCalled();
    expect(section).toHaveAttribute('data-hero-playing', 'true');
  });

  it('hides TopNav cleanly while on Hero banner and reveals it with working drawer on Page 2+', () => {
    const onNavigate = vi.fn();
    const { rerender } = render(
      <LanguageProvider>
        <TopNav activeSection="hero" onNavigate={onNavigate} />
      </LanguageProvider>,
    );

    const header = document.querySelector('header');
    expect(header).toHaveAttribute('aria-hidden', 'true');

    rerender(
      <LanguageProvider>
        <TopNav activeSection="about" onNavigate={onNavigate} />
      </LanguageProvider>,
    );

    expect(header).toHaveAttribute('aria-hidden', 'false');
    const menuBtn = screen.getByRole('button', { name: /Open menu/i });
    fireEvent.click(menuBtn);
    expect(screen.getByRole('navigation', { name: /Mobile navigation/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByRole('navigation', { name: /Mobile navigation/i }),
    ).not.toBeInTheDocument();
  });
});
