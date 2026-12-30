/**
 * SpeakUp Express: Shared GSAP Motion Foundation
 *
 * Built strictly on official greensock/gsap-skills patterns:
 * - Single ScrollTrigger registration + typed lazy loaders for optional plugins (SplitText, Flip, DrawSVG, etc.)
 * - gsap.matchMedia() with automatic prefers-reduced-motion handling (never nested inside gsap.context())
 * - Compositor-only defaults (x, y, scale, rotation, autoAlpha) + clearProps so CSS hovers stay intact
 * - Automatic ScrollTrigger.refresh() after document.fonts.ready
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

/** SpeakUp Express editorial motion tokens (disciplined, authoritative, non-gimmicky). */
export const MOTION = {
  ease: {
    reveal: 'power3.out',
    smooth: 'power2.out',
    inOut: 'power2.inOut',
    scrub: 'none',
  },
  duration: {
    fast: 0.36,
    base: 0.68,
    slow: 0.95,
  },
  stagger: {
    tight: 0.055,
    base: 0.09,
    wide: 0.13,
  },
  distance: {
    sm: 14,
    md: 24,
    lg: 38,
  },
  start: {
    early: 'top 90%',
    default: 'top 84%',
    mid: 'top 74%',
  },
} as const;

export const MOTION_QUERIES = {
  isDesktop: '(min-width: 1024px)',
  isTabletUp: '(min-width: 768px)',
  isMobile: '(max-width: 767px)',
  reduceMotion: '(prefers-reduced-motion: reduce)',
} as const;

export type MotionConditions = Record<keyof typeof MOTION_QUERIES, boolean>;

const optionalPluginLoaders = {
  CustomEase: () => import('gsap/CustomEase'),
  Draggable: () => import('gsap/Draggable'),
  DrawSVGPlugin: () => import('gsap/DrawSVGPlugin'),
  Flip: () => import('gsap/Flip'),
  InertiaPlugin: () => import('gsap/InertiaPlugin'),
  MorphSVGPlugin: () => import('gsap/MorphSVGPlugin'),
  MotionPathPlugin: () => import('gsap/MotionPathPlugin'),
  Observer: () => import('gsap/Observer'),
  ScrambleTextPlugin: () => import('gsap/ScrambleTextPlugin'),
  ScrollSmoother: () => import('gsap/ScrollSmoother'),
  ScrollToPlugin: () => import('gsap/ScrollToPlugin'),
  SplitText: () => import('gsap/SplitText'),
} as const;

export type OptionalGsapPlugin = keyof typeof optionalPluginLoaders;

type PluginModule<K extends OptionalGsapPlugin> = Awaited<
  ReturnType<(typeof optionalPluginLoaders)[K]>
>;
type PluginExport<K extends OptionalGsapPlugin> =
  PluginModule<K>[K & keyof PluginModule<K>];

const registeredOptionalPlugins = new Map<OptionalGsapPlugin, unknown>();

/**
 * Dynamically import and register a GSAP plugin only on routes that actually use it,
 * keeping initial JS bundles lean across static Astro pages.
 */
export async function loadGsapPlugin<K extends OptionalGsapPlugin>(
  name: K
): Promise<PluginExport<K>> {
  const cached = registeredOptionalPlugins.get(name);
  if (cached) return cached as PluginExport<K>;

  const mod = await optionalPluginLoaders[name]();
  const plugin = mod[name as keyof typeof mod];
  gsap.registerPlugin(plugin as object);
  registeredOptionalPlugins.set(name, plugin);
  return plugin as PluginExport<K>;
}

let fontsRefreshScheduled = false;
let batchFlushScheduled = false;

interface PendingMotionTask {
  setup: (conditions: MotionConditions) => void | (() => void);
  scope?: Element | string;
  mm: gsap.MatchMedia;
  cancelled: boolean;
}

const pendingMotionTasks: PendingMotionTask[] = [];

/** Refresh ScrollTrigger once custom webfonts finish loading (prevents offset drift). */
export function refreshAfterFonts(): void {
  if (fontsRefreshScheduled || typeof document === 'undefined' || !('fonts' in document)) {
    return;
  }
  fontsRefreshScheduled = true;
  document.fonts.ready.then(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  });
}

function flushPendingMotionTasks(): void {
  batchFlushScheduled = false;
  if (pendingMotionTasks.length === 0) return;

  const tasks = pendingMotionTasks.splice(0, pendingMotionTasks.length);
  for (const task of tasks) {
    if (task.cancelled) continue;
    task.mm.add(
      MOTION_QUERIES,
      (context) => {
        const conditions = (context.conditions ?? {
          isDesktop: false,
          isTabletUp: false,
          isMobile: true,
          reduceMotion: false,
        }) as MotionConditions;

        return task.setup(conditions);
      },
      task.scope
    );
  }

  ScrollTrigger.refresh();
  refreshAfterFonts();
}

/**
 * Run responsive + reduced-motion-safe GSAP setup scoped to an optional container element.
 * Batches registrations inside a single requestAnimationFrame + one unified ScrollTrigger.refresh()
 * so multiple components on a page do not trigger repeated forced reflows during initial load.
 * Returns a cleanup function that reverts all tweens and ScrollTriggers created inside.
 */
export function initMotion(
  setup: (conditions: MotionConditions) => void | (() => void),
  scope?: Element | string
): () => void {
  const mm = gsap.matchMedia();
  const task: PendingMotionTask = { setup, scope, mm, cancelled: false };
  pendingMotionTasks.push(task);

  if (!batchFlushScheduled) {
    batchFlushScheduled = true;
    if (typeof window !== 'undefined' && 'requestAnimationFrame' in window) {
      requestAnimationFrame(flushPendingMotionTasks);
    } else {
      flushPendingMotionTasks();
    }
  }

  return () => {
    task.cancelled = true;
    mm.revert();
  };
}

export interface BatchRevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  interval?: number;
  batchMax?: number;
  once?: boolean;
}

/**
 * Reveal a grid or list of elements using ScrollTrigger.batch().
 * Automatically clears inline transform/willChange on completion so CSS hover transitions remain intact.
 */
export function revealBatch(
  targets: gsap.DOMTarget,
  options: BatchRevealOptions = {}
): ScrollTrigger[] {
  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (elements.length === 0) return [];

  const {
    y = MOTION.distance.md,
    duration = MOTION.duration.base,
    stagger = MOTION.stagger.base,
    start = MOTION.start.default,
    interval = 0.08,
    batchMax = 4,
    once = true,
  } = options;

  gsap.set(elements, { autoAlpha: 0, y });

  return ScrollTrigger.batch(elements, {
    interval,
    batchMax,
    start,
    once,
    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration,
        stagger,
        ease: MOTION.ease.reveal,
        overwrite: true,
        clearProps: 'transform,willChange',
      });
    },
  });
}

export interface SectionRevealOptions {
  trigger?: Element | string;
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
}

/**
 * Reveal a below-the-fold heading, copy block, or editorial group cleanly on scroll.
 */
export function revealOnScroll(
  targets: gsap.DOMTarget,
  options: SectionRevealOptions = {}
): gsap.core.Tween | null {
  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (elements.length === 0) return null;

  const {
    trigger = elements[0],
    y = MOTION.distance.md,
    duration = MOTION.duration.base,
    stagger = MOTION.stagger.tight,
    start = MOTION.start.default,
    once = true,
  } = options;

  return gsap.from(elements, {
    autoAlpha: 0,
    y,
    duration,
    stagger,
    ease: MOTION.ease.reveal,
    clearProps: 'transform,willChange',
    scrollTrigger: {
      trigger,
      start,
      once,
    },
  });
}
