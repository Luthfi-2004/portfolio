const COLUMNS = 6;
const INTRO_HOLD_MS = 200;
const STAGGER_MS = 38;
const TRAILING_LAG_MS = 65;

export default function DoubleStairsPreloader() {
  return (
    <div
      className="preloader-root pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      aria-hidden="true"
    >
      {/* Solid pitch-black seal during the brief intro hold so zero seams bleed through. */}
      <div className="preloader-seal absolute inset-0 bg-[#000000]" />

      {/* Trailing secondary stair layer (brushed silver #e4e4e7) for a razor-sharp double-stairs silhouette. */}
      <div className="absolute inset-0 flex h-full w-full">
        {Array.from({ length: COLUMNS }, (_, col) => (
          <div
            key={`back-${col}`}
            className="preloader-stair-back h-full flex-1 bg-[#e4e4e7]"
            style={{
              marginRight: col < COLUMNS - 1 ? '-1px' : 0,
              animationDelay: `${INTRO_HOLD_MS + col * STAGGER_MS + TRAILING_LAG_MS}ms`,
            }}
          />
        ))}
      </div>

      {/* Primary pitch-black stair layer (#000000) leading the staircase sweep upward. */}
      <div className="absolute inset-0 flex h-full w-full">
        {Array.from({ length: COLUMNS }, (_, col) => (
          <div
            key={`front-${col}`}
            className="preloader-stair-front h-full flex-1 border-b border-white/25 bg-[#000000]"
            style={{
              marginRight: col < COLUMNS - 1 ? '-1px' : 0,
              animationDelay: `${INTRO_HOLD_MS + col * STAGGER_MS}ms`,
            }}
          />
        ))}
      </div>

      {/* Center metallic wordmark revealed over pitch black, fading upward as the stairs lift. */}
      <div className="preloader-wordmark pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <span className="font-display chrome-text text-5xl font-extrabold tracking-tight sm:text-7xl">
          LRN.
        </span>
        <span className="mt-3 font-mono text-xs tracking-[0.28em] text-[#a1a1aa] uppercase">
          PORTFOLIO
        </span>
      </div>
    </div>
  );
}
