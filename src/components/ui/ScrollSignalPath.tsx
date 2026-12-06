'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export interface ScrollSignalPathProps {
  children: ReactNode;
}

// Continuous architectural conduit connecting Projects through Footer as the reader scrolls.
const CONDUIT_PATH =
  'M 920 0 C 920 180, 120 260, 120 480 C 120 720, 880 820, 880 1120 C 880 1420, 140 1540, 140 1840 C 140 2120, 860 2220, 860 2500 C 860 2720, 500 2840, 500 3000';

export default function ScrollSignalPath({ children }: ScrollSignalPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 92%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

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

          <motion.path
            d={CONDUIT_PATH}
            stroke="url(#scroll-conduit-grad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={reduced ? undefined : { pathLength: smoothProgress }}
          />
        </svg>
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
