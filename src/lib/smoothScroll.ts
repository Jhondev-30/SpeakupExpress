import Lenis from 'lenis';
import { gsap, ScrollTrigger, MOTION_QUERIES } from './motion';

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

let activeLenis: Lenis | null = null;
let tickerFn: ((time: number) => void) | null = null;
let anchorHandler: ((event: MouseEvent) => void) | null = null;

function teardownSmoothScroll(): void {
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  if (anchorHandler) {
    document.removeEventListener('click', anchorHandler);
    anchorHandler = null;
  }
  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
  window.__lenis = null;
}

function mountSmoothScroll(): void {
  if (activeLenis) return;

  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
    autoRaf: false,
  });

  activeLenis = lenis;
  window.__lenis = lenis;

  lenis.on('scroll', ScrollTrigger.update);

  tickerFn = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);

  // Smooth same-page #anchor navigation via Lenis (replaces CSS scroll-behavior: smooth)
  anchorHandler = (event: MouseEvent) => {
    const targetNode = event.target as HTMLElement | null;
    const anchor = targetNode?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;

    const dest = document.querySelector<HTMLElement>(hash);
    if (!dest) return;

    event.preventDefault();
    const isTop = hash === '#top' || hash === '#main-content';
    lenis.scrollTo(dest, {
      offset: isTop ? 0 : -76,
      duration: 1.05,
    });

    if (hash !== '#top') {
      window.history.pushState(null, '', hash);
    }
  };
  document.addEventListener('click', anchorHandler);
}

/**
 * Initialize Lenis smooth scroll synchronized frame-for-frame with GSAP ScrollTrigger.
 * Preserves native window.scrollY so all CSS position: sticky curtains, tables, and
 * TowerScrollWorld remain 100% functional while turning discrete Windows mouse-wheel
 * steps into fluid inertia. Automatically disabled for prefers-reduced-motion.
 */
export function initSmoothScroll(): void {
  if (typeof window === 'undefined') return;

  const reducedQuery = window.matchMedia(MOTION_QUERIES.reduceMotion);

  const sync = () => {
    if (reducedQuery.matches) {
      teardownSmoothScroll();
    } else {
      mountSmoothScroll();
    }
  };

  sync();
  reducedQuery.addEventListener('change', sync);
}
