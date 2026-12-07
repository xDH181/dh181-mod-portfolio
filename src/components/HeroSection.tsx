import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useHeroMedia, useHeroPlayback } from '../hooks/useHeroMedia';
import { useLanguage } from '../hooks/useLanguage';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page 1 — Pure Full-Bleed Auto-Loop Video Background
 * - Zero overlays, zero buttons, zero chrome on top of the banner clip.
 * - Uses 16:9 hero-desktop.mp4 on landscape / 9:16 hero-mobile.mp4 on portrait.
 * - Loops uninterrupted until scrolled 100% off-screen; auto-resumes on return.
 */
export function HeroSection() {
  const { t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);

  const heroMedia = useHeroMedia();
  const { isVisible } = useHeroPlayback(sectionRef, videoRef, heroMedia.variant);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (mediaWrapRef.current && sectionRef.current) {
          gsap.to(mediaWrapRef.current, {
            scale: 1.04,
            opacity: 0.72,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-section="hero"
      data-hero-playing={isVisible ? 'true' : 'false'}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#120d21]"
    >
      {/* Screen-reader / SEO heading only — completely invisible on screen */}
      <h1 className="sr-only">
        {t.hero.headline} ({PORTFOLIO_CONFIG.alias}) — {pick(PORTFOLIO_CONFIG.roleTitle)}
      </h1>

      <div ref={mediaWrapRef} className="relative h-full w-full will-change-transform">
        {/* Instant frame-0 poster layer prevents black flash while mp4 buffers */}
        <img
          src={heroMedia.posterSrc}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover ${
            heroMedia.variant === 'desktop' ? 'object-[18%_center]' : 'object-center'
          }`}
        />

        {/* Pure Full-Bleed Auto-Looping Video Background */}
        <video
          ref={videoRef}
          key={heroMedia.variant}
          src={heroMedia.videoSrc}
          poster={heroMedia.posterSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Elden Ring Modding Hero Gameplay Showcase"
          className={`relative z-10 h-full w-full object-cover ${
            heroMedia.variant === 'desktop' ? 'object-[18%_center]' : 'object-center'
          }`}
        />
      </div>
    </section>
  );
}
