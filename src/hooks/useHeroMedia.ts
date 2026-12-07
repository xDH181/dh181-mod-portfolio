import { useCallback, useEffect, useState, type RefObject } from 'react';
import { MEDIA_PATHS } from '../data/portfolioConfig';

export interface HeroMediaAsset {
  variant: 'desktop' | 'mobile';
  videoSrc: string;
  posterSrc: string;
}

/**
 * Pure selector: Portrait phone / narrow portrait viewports use the 9:16 banner.mp4;
 * landscape desktop/laptop/wide viewports use the 16:9 HeroClip.mp4.
 */
export function selectHeroMedia(width: number, height: number): HeroMediaAsset {
  const isPortraitMobile = height > width && width < 900;
  if (isPortraitMobile) {
    return {
      variant: 'mobile',
      videoSrc: MEDIA_PATHS.heroMobileVideo,
      posterSrc: MEDIA_PATHS.heroMobilePoster,
    };
  }
  return {
    variant: 'desktop',
    videoSrc: MEDIA_PATHS.heroDesktopVideo,
    posterSrc: MEDIA_PATHS.heroDesktopPoster,
  };
}

export function useHeroMedia(): HeroMediaAsset {
  const [asset, setAsset] = useState<HeroMediaAsset>(() => {
    if (typeof window === 'undefined') {
      return selectHeroMedia(1440, 900);
    }
    return selectHeroMedia(window.innerWidth, window.innerHeight);
  });

  useEffect(() => {
    const handleResize = () => {
      const next = selectHeroMedia(window.innerWidth, window.innerHeight);
      setAsset((prev) => (prev.variant === next.variant ? prev : next));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return asset;
}

export interface HeroPlaybackState {
  isVisible: boolean;
  isMuted: boolean;
  toggleMute: () => void;
}

/**
 * Enforces Guide.txt rule:
 * "các clip được set chế độ auto loop không bao giờ ngừng cho tới khi người dùng cuộn sang trang khác hoàn toàn."
 * - threshold: 0 fires only when crossing completely out of / back into the viewport.
 */
export function useHeroPlayback(
  sectionRef: RefObject<HTMLElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  variant: 'desktop' | 'mobile',
): HeroPlaybackState {
  const [isVisible, setIsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const safePlay = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore browser autoplay policy rejection if unmuted before interaction
      });
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const stillInViewport = entry.isIntersecting && entry.intersectionRatio > 0;
        setIsVisible(stillInViewport);

        const video = videoRef.current;
        if (!video) return;

        if (stillInViewport) {
          safePlay(video);
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.01] },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef, videoRef, safePlay]);

  // Reload & auto-resume cleanly if viewport switches between desktop and mobile asset
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    if (isVisible) {
      safePlay(video);
    }
  }, [variant, isMuted, isVisible, videoRef, safePlay]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      const video = videoRef.current;
      if (video) {
        video.muted = next;
        if (isVisible) {
          safePlay(video);
        }
      }
      return next;
    });
  }, [isVisible, videoRef, safePlay]);

  return { isVisible, isMuted, toggleMute };
}
