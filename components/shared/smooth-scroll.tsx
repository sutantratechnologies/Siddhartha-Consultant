'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

function hasScrollableParent(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;

  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable = overflowY === 'auto' || overflowY === 'scroll';

    if (isScrollable && node.scrollHeight > node.clientHeight) {
      const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp) {
        return true;
      }
    }

    node = node.parentElement;
  }

  return false;
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isCoarsePointer = window.matchMedia('(pointer: coarse)');

    const resetElasticVars = () => {
      root.style.setProperty('--elastic-pinch', '0');
      root.style.setProperty('--elastic-blur', '0px');
      root.style.setProperty('--elastic-tilt', '0deg');
    };

    if (prefersReducedMotion.matches) {
      resetElasticVars();
      return;
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let prevY = window.scrollY;
    let elasticCurve = 0;
    let elasticDirection = 0;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let isAnimating = false;
    let activeDamping = 9.5;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampTarget = (value: number) => Math.max(0, Math.min(getMaxScroll(), value));

    const applyElasticState = (curve: number, direction: number) => {
      const clamped = Math.max(0, Math.min(1, curve));
      const blurPx = (clamped * 5.5).toFixed(2);
      const tiltDeg = (clamped * direction * 0.45).toFixed(3);

      root.style.setProperty('--elastic-pinch', clamped.toFixed(4));
      root.style.setProperty('--elastic-blur', `${blurPx}px`);
      root.style.setProperty('--elastic-tilt', `${tiltDeg}deg`);

      window.dispatchEvent(
        new CustomEvent('elastic-scroll', {
          detail: { pinch: clamped, direction },
        })
      );
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      let scrollMoving = false;

      if (!isCoarsePointer.matches) {
        const diff = targetY - currentY;
        if (Math.abs(diff) >= 0.4) {
          const alpha = 1 - Math.exp(-activeDamping * dt);
          currentY += diff * alpha;
          window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
          scrollMoving = true;
        } else if (currentY !== targetY) {
          currentY = targetY;
          window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        }
      }

      // Measure actual frame-to-frame velocity
      const actualY = window.scrollY;
      const deltaY = actualY - prevY;
      prevY = actualY;

      const speed = Math.abs(deltaY) / dt; // px per second
      const targetCurve = Math.min(1, speed / 2200);

      if (Math.abs(deltaY) > 0.2) {
        elasticDirection = deltaY > 0 ? 1 : -1;
      }

      // Spring-like fast rise while scrolling, smooth gentle release when stopping
      const curveRate = targetCurve > elasticCurve ? 16 : 7.5;
      elasticCurve += (targetCurve - elasticCurve) * (1 - Math.exp(-curveRate * dt));

      if (elasticCurve < 0.003 && !scrollMoving) {
        elasticCurve = 0;
        applyElasticState(0, 0);
        isAnimating = false;
        rafId = null;
        return;
      }

      applyElasticState(elasticCurve, elasticDirection);
      rafId = window.requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (isCoarsePointer.matches) return;
      if (event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (hasScrollableParent(event.target, event.deltaY)) return;

      let delta = event.deltaY;
      if (event.deltaMode === 1) {
        delta *= 32;
      } else if (event.deltaMode === 2) {
        delta *= window.innerHeight * 0.85;
      }

      const isTrackpad = event.deltaMode === 0 && Math.abs(event.deltaY) < 38;
      activeDamping = isTrackpad ? 18 : 9.2;

      event.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        prevY = window.scrollY;
      }

      targetY = clampTarget(targetY + delta);
      startAnimation();
    };

    const onScroll = () => {
      // Trigger elastic deformation for native scroll (touch, trackpad, scrollbar, keyboard)
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      startAnimation();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(
          event.key
        )
      ) {
        targetY = window.scrollY;
        currentY = window.scrollY;
        startAnimation();
      }
    };

    const onResize = () => {
      targetY = clampTarget(targetY);
      currentY = clampTarget(currentY);
    };

    resetElasticVars();
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resetElasticVars();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [pathname]);

  return null;
}
