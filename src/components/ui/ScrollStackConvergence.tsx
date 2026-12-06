'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

export interface StackIconEntry {
  label: string;
  icon: ReactNode;
}

export interface ScrollStackConvergenceProps {
  items: StackIconEntry[];
  heading?: string;
}

function Bracket({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 27 78"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      />
    </svg>
  );
}

function ConvergingIcon({
  item,
  index,
  centerIndex,
  scrollYProgress,
  reduced,
}: {
  item: StackIconEntry;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
  reduced: boolean | null;
}) {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 1], [distanceFromCenter * 52, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [Math.abs(distanceFromCenter) * 24, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [distanceFromCenter * 16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.76, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.25, 0.85, 1]);

  return (
    <motion.li
      title={item.label}
      style={
        reduced
          ? undefined
          : {
              x,
              y,
              rotate,
              scale,
              opacity,
              transformOrigin: 'center',
            }
      }
      className="group flex flex-col items-center gap-2.5 will-change-transform"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/14 bg-gradient-to-b from-[#141418] to-[#09090b] text-2xl text-[#e4e4e7] shadow-[0_14px_32px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors duration-200 group-hover:border-[#a5d8ff]/50 group-hover:text-white sm:h-16 sm:w-16 sm:text-[28px]">
        <span aria-hidden="true" className="inline-flex items-center justify-center">
          {item.icon}
        </span>
      </div>
      <span className="font-mono text-[11px] tracking-[0.04em] text-[#a1a1aa] transition-colors group-hover:text-[#e4e4e7]">
        {item.label}
      </span>
    </motion.li>
  );
}

export default function ScrollStackConvergence({
  items,
  heading = 'Core Engineering Stack',
}: ScrollStackConvergenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 92%', 'center 58%'],
  });

  const centerIndex = (items.length - 1) / 2;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-y border-white/[0.1] bg-[#060608] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 xl:px-20"
    >
      <div className="mx-auto flex w-full flex-col items-center justify-center gap-10 sm:gap-14">
        <div className="flex items-center justify-center gap-3 text-center">
          <Bracket className="h-9 text-white/35 sm:h-11" />
          <p className="font-display m-0 text-lg font-bold tracking-tight text-[#f6f8ff] sm:text-2xl">
            {heading}
          </p>
          <Bracket className="h-9 scale-x-[-1] text-white/35 sm:h-11" />
        </div>

        <ul
          className="m-0 flex list-none flex-wrap items-center justify-center gap-4 p-0 sm:gap-6 lg:gap-7"
          aria-label="Core engineering technologies"
          style={{ perspective: '600px' }}
        >
          {items.map((item, index) => (
            <ConvergingIcon
              key={item.label}
              item={item}
              index={index}
              centerIndex={centerIndex}
              scrollYProgress={scrollYProgress}
              reduced={reduced}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
