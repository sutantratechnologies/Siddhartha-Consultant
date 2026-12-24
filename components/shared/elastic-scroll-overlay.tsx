'use client';

import { useEffect, useRef } from 'react';

/**
 * Renders the dynamic hourglass-curved viewport mask and top/bottom motion blur
 * while scrolling. Updates SVG path attributes directly via ref for 60fps+ GPU
 * performance with zero React re-renders per frame.
 */
export default function ElasticScrollOverlay() {
  const pathRef = useRef<SVGPathElement | null>(null);
  const edgeShadowRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const updatePaths = (pinch: number, direction: number) => {
      const pathEl = pathRef.current;
      const shadowEl = edgeShadowRef.current;
      if (!pathEl || !shadowEl) return;

      if (pinch <= 0.002) {
        pathEl.setAttribute('d', '');
        shadowEl.setAttribute('d', '');
        return;
      }

      // Subtle inward bend on each side in viewBox percentage (0–100)
      const curve = +(pinch * 1.6).toFixed(3);
      // Gentle top/bottom bow following scroll direction
      const topBow = +(pinch * (direction >= 0 ? 0.45 : 0.25)).toFixed(3);
      const bottomBow = +(pinch * (direction >= 0 ? 0.25 : 0.45)).toFixed(3);

      const leftCtrl = curve;
      const rightCtrl = +(100 - curve).toFixed(3);

      // Inner hourglass cutout path
      const innerPath = [
        `M 0,0`,
        `Q 50,${topBow} 100,0`,
        `C ${rightCtrl},34 ${rightCtrl},66 100,100`,
        `Q 50,${(100 - bottomBow).toFixed(3)} 0,100`,
        `C ${leftCtrl},66 ${leftCtrl},34 0,0`,
        `Z`,
      ].join(' ');

      // Outer viewport rectangle + inner cutout (evenodd fills only the curved outer edges)
      pathEl.setAttribute(
        'd',
        `M -1,-1 H 101 V 101 H -1 Z ${innerPath}`
      );
      shadowEl.setAttribute('d', innerPath);
    };

    const onElasticScroll = (event: Event) => {
      const customEvent = event as CustomEvent<{ pinch: number; direction: number }>;
      const { pinch = 0, direction = 0 } = customEvent.detail ?? {};
      updatePaths(pinch, direction);
    };

    window.addEventListener('elastic-scroll', onElasticScroll);
    return () => {
      window.removeEventListener('elastic-scroll', onElasticScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Top motion-blur band ("Blur while scrolling") */}
      <div className="elastic-blur-top absolute inset-x-0 top-0 h-[24vh]" />

      {/* Bottom motion-blur band ("Blur while scrolling") */}
      <div className="elastic-blur-bottom absolute inset-x-0 bottom-0 h-[24vh]" />

      {/* Dynamic Hourglass Edge Curve Mask */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          ref={pathRef}
          fill="#FFFFFF"
          fillRule="evenodd"
          d=""
        />
        <path
          ref={edgeShadowRef}
          fill="none"
          stroke="rgba(33, 56, 78, 0.08)"
          strokeWidth="0.25"
          d=""
        />
      </svg>
    </div>
  );
}

