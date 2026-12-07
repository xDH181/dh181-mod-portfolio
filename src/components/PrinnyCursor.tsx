import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MEDIA_PATHS } from '../data/portfolioConfig';
import { usePointerCapability } from '../hooks/usePointerCapability';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, video, [data-cursor="interactive"]';

/**
 * Custom Prinny mouse.gif cursor for desktop fine-pointer devices.
 * - Uses GPU-accelerated gsap.quickTo (transform translate3d only, zero layout reflow).
 * - Flips direction smoothly as the cursor moves left/right.
 * - Scales gently on interactive elements.
 * - Automatically disabled on touch devices.
 */
export function PrinnyCursor() {
  const { hasFinePointer, prefersReducedMotion } = usePointerCapability();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const spriteRef = useRef<HTMLImageElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [facingRight, setFacingRight] = useState(false);

  const enabled = hasFinePointer;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-prinny-cursor');
      return;
    }

    document.body.classList.add('has-prinny-cursor');
    const el = cursorRef.current;
    if (!el) {
      return () => document.body.classList.remove('has-prinny-cursor');
    }

    const duration = prefersReducedMotion ? 0.01 : 0.12;
    const xTo = gsap.quickTo(el, 'x', { duration, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration, ease: 'power3.out' });

    let lastX = 0;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;

      const dx = event.clientX - lastX;
      if (Math.abs(dx) > 4) {
        setFacingRight(dx > 0);
        lastX = event.clientX;
      }

      // Position hotspot near Prinny's leading paw/beak so clicking feels crisp and accurate
      xTo(event.clientX - 10);
      yTo(event.clientY - 12);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      setIsInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    document.addEventListener('pointerenter', handleEnter);

    return () => {
      document.body.classList.remove('has-prinny-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('pointerenter', handleEnter);
    };
  }, [enabled, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 140ms ease',
      }}
    >
      {/* Crisp precision dot at exact pointer hotspot */}
      <span
        className="absolute left-[7px] top-[9px] h-2 w-2 rounded-full border border-white bg-[var(--accent-ember)] shadow-sm transition-transform duration-150"
        style={{
          transform: isInteractive ? 'scale(1.4)' : 'scale(1)',
        }}
      />
      {/* Running Prinny pixel-art GIF companion */}
      <img
        ref={spriteRef}
        src={MEDIA_PATHS.prinnyCursorGif}
        alt=""
        width={44}
        height={38}
        draggable={false}
        className="relative left-2 top-2 select-none drop-shadow-[0_3px_6px_rgba(0,0,0,0.55)] transition-transform duration-150"
        style={{
          imageRendering: 'pixelated',
          transform: `scaleX(${facingRight ? -1 : 1}) scale(${isInteractive ? 1.18 : 1})`,
        }}
      />
    </div>
  );
}
