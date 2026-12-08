'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export interface ScrollSignalPathProps {
  children: ReactNode;
}

// Continuous architectural conduit connecting Projects through Footer as the reader scrolls.
const CONDUIT_PATH =
  'M 920 0 C 920 180, 120 260, 120 480 C 120 720, 880 820, 880 1120 C 880 1420, 140 1540, 140 1840 C 140 2120, 860 2220, 860 2500 C 860 2720, 500 2840, 500 3000';

export default function ScrollSignalPath({ children }: ScrollSignalPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    if (!container || !path) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      path.style.strokeDashoffset = '0';
      return;
    }

    let raf = 0;
    let current = 0;
    let target = 0;

    const readTarget = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = rect.top - vh * 0.78;
      const end = rect.bottom - vh * 0.92;
      const span = Math.max(1, end - start);
      target = Math.max(0, Math.min(1, -start / span));
    };

    const tick = () => {
      raf = 0;
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.001) {
        current = target;
      } else {
        raf = requestAnimationFrame(tick);
      }
      path.style.strokeDashoffset = String(1 - current);
    };

    const onScroll = () => {
      readTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    readTarget();
    current = target;
    path.style.strokeDashoffset = String(1 - current);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-55 md:opacity-100"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1000 3000"
          preserveAspectRatio="none"
          fill="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="scroll-conduit-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a5d8ff" stopOpacity="0.55" />
              <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#e4e4e7" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <path
            d={CONDUIT_PATH}
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          <path
            ref={pathRef}
            d={CONDUIT_PATH}
            pathLength={1}
            stroke="url(#scroll-conduit-grad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
