import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'view';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      if (!active) {
        setVisible(false);
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    syncCapability();
    finePointer.addEventListener('change', syncCapability);
    reducedMotion.addEventListener('change', syncCapability);

    return () => {
      finePointer.removeEventListener('change', syncCapability);
      reducedMotion.removeEventListener('change', syncCapability);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let hasShown = false;

    const updateMode = (el: EventTarget | null) => {
      if (!(el instanceof Element)) {
        setMode('default');
        return;
      }
      if (el.closest('[data-cursor="view"]')) {
        setMode('view');
        return;
      }
      if (el.closest('a, button, [role="button"], .faq-q, .plat, .ix-r')) {
        setMode('interactive');
        return;
      }
      setMode('default');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        if (hasShown) {
          hasShown = false;
          setVisible(false);
          document.documentElement.classList.remove('has-custom-cursor');
        }
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasShown) {
        hasShown = true;
        ringX = targetX;
        ringY = targetY;
        setVisible(true);
        document.documentElement.classList.add('has-custom-cursor');
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      updateMode(e.target);
    };

    const onMouseLeave = () => {
      hasShown = false;
      setVisible(false);
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        hasShown = false;
        setVisible(false);
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`cc-layer ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`cc-ring ${
          mode === 'view' ? 'is-view' : mode === 'interactive' ? 'is-interactive' : ''
        }`}
      >
        {mode === 'view' && <span className="cc-label">View →</span>}
      </div>
      <div
        ref={dotRef}
        className={`cc-dot ${mode !== 'default' ? 'is-hidden' : ''}`}
      />
    </div>
  );
}
