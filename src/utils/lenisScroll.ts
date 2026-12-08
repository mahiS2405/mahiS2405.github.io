import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function initLenis(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    lenisInstance = null;
    return () => {};
  }

  const lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.85,
    smoothWheel: true,
  });

  lenisInstance = lenis;
  let rafId = 0;

  const raf = (time: number) => {
    lenis.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };

  rafId = window.requestAnimationFrame(raf);

  return () => {
    window.cancelAnimationFrame(rafId);
    lenis.destroy();
    if (lenisInstance === lenis) {
      lenisInstance = null;
    }
  };
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function smoothScrollTo(target: string | number | HTMLElement, duration = 1.45) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, {
      duration,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}
