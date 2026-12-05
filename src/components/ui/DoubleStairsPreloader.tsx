'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const COLUMNS = 6;
const EASE_STAIRS: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SESSION_KEY = 'lrn_preloader_seen';

export default function DoubleStairsPreloader() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'intro' | 'revealing' | 'done'>('intro');

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        const skipTimer = window.setTimeout(() => setPhase('done'), 0);
        return () => window.clearTimeout(skipTimer);
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions in private browsing modes.
    }

    if (reduced) {
      const quickTimer = window.setTimeout(() => setPhase('done'), 180);
      return () => window.clearTimeout(quickTimer);
    }

    // Fast recruiter-friendly reveal: 420ms intro + 5*35ms stagger + 60ms lag + 480ms slide ~= 1.13s total.
    const revealTimer = window.setTimeout(() => {
      setPhase('revealing');
    }, 420);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1150);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reduced]);

  if (phase === 'done') return null;

  const isRevealing = phase === 'revealing';

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden ${
        isRevealing ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-hidden="true"
    >
      {/* Solid pitch-black seal during intro so zero background pixels or subpixel seams bleed through. */}
      {!isRevealing && <div className="absolute inset-0 bg-[#000000]" />}

      {/* Trailing secondary stair layer (brushed silver #e4e4e7) for a razor-sharp double-stairs silhouette. */}
      <div className="absolute inset-0 flex h-full w-full">
        {Array.from({ length: COLUMNS }, (_, col) => (
          <motion.div
            key={`back-${col}`}
            initial={{ y: '0%' }}
            animate={{ y: isRevealing ? '-100%' : '0%' }}
            transition={{
              duration: 0.48,
              delay: isRevealing ? col * 0.035 + 0.06 : 0,
              ease: EASE_STAIRS,
            }}
            className="h-full flex-1 bg-[#e4e4e7] will-change-transform"
            style={{ marginRight: col < COLUMNS - 1 ? '-1px' : 0 }}
          />
        ))}
      </div>

      {/* Primary pitch-black stair layer (#000000) leading the staircase sweep upward. */}
      <div className="absolute inset-0 flex h-full w-full">
        {Array.from({ length: COLUMNS }, (_, col) => (
          <motion.div
            key={`front-${col}`}
            initial={{ y: '0%' }}
            animate={{ y: isRevealing ? '-100%' : '0%' }}
            transition={{
              duration: 0.45,
              delay: isRevealing ? col * 0.035 : 0,
              ease: EASE_STAIRS,
            }}
            className={`h-full flex-1 bg-[#000000] will-change-transform ${
              isRevealing ? 'border-b border-white/25' : ''
            }`}
            style={{ marginRight: col < COLUMNS - 1 ? '-1px' : 0 }}
          />
        ))}
      </div>

      {/* Center metallic wordmark revealed cleanly over pitch black, fading out before stairs lift. */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', y: 8 }}
        animate={
          isRevealing
            ? { opacity: 0, filter: 'blur(6px)', y: -8 }
            : { opacity: 1, filter: 'blur(0px)', y: 0 }
        }
        transition={{
          duration: isRevealing ? 0.18 : 0.32,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
      >
        <span className="font-display chrome-text text-5xl font-extrabold tracking-tight sm:text-7xl">
          LRN.
        </span>
        <span className="mt-3 font-mono text-xs tracking-[0.28em] text-[#a1a1aa] uppercase">
          PORTFOLIO
        </span>
      </motion.div>
    </div>
  );
}
