'use client';

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface TimelineStackItem {
  label: string;
  icon?: ReactNode;
}

export interface TimelineItem {
  /** Oversized year rendered bottom-left, e.g. "2026". */
  year: string;
  /** Small index label, e.g. "01". Rendered with the title when present. */
  index?: string;
  /** Role or editorial headline, e.g. "IT Quality Assurance Engineer". */
  title?: string;
  /** Secondary line such as company and period. */
  subtitle?: string;
  /** Compact metadata line such as domain or focus area. */
  meta?: string;
  /** Summary copy in the upper-right region. */
  description?: string;
  /** Key accomplishment bullet points. */
  points?: string[];
  /** Technologies and tools used in this era (plain labels or SVG icon entries). */
  stack?: Array<string | TimelineStackItem>;
  /** Panel background (any CSS color). */
  background: string;
  /** Primary foreground color (any CSS color). */
  foreground: string;
  /** Optional muted foreground color for secondary metadata. */
  mutedForeground?: string;
  /** Optional border/pill hairline color. */
  borderColor?: string;
  /** Optional subtle surface fill for stack pills. */
  pillBackground?: string;
}

export interface ScrollTimelineProps {
  /** Timeline entries in order. First item starts fullscreen. */
  items: TimelineItem[];
  /** Vertical scroll distance devoted to each transition, in vh units. @default 160 */
  scrollPerItem?: number;
  /** Fraction of each panel segment kept stationary for reading before collapsing (0..0.6). @default 0.32 */
  holdRatio?: number;
  /** Extra trailing scroll distance (in vh) so the final panel stays pinned for reading. @default 70 */
  endHoldVh?: number;
  /** Final year rotation (degrees, counter-clockwise). @default 82 */
  rotationAmount?: number;
  /** CSS font-size for the oversized year. @default "clamp(5.5rem, 18vw, 19rem)" */
  yearSize?: string;
  /** Easing curve applied to each panel transition. @default "easeInOutCubic" */
  easing?: 'linear' | 'easeInOutCubic' | 'easeInOutQuart';
  /** Optional top-left section kicker rendered inside the sticky frame. */
  sectionLabel?: string;
  /** Accessible label for the timeline region. */
  ariaLabel?: string;
  className?: string;
}

function applyEasing(t: number, mode: NonNullable<ScrollTimelineProps['easing']>): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (mode === 'linear') return clamped;
  if (mode === 'easeInOutCubic') {
    return clamped < 0.5
      ? 4 * clamped * clamped * clamped
      : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
  }
  return clamped < 0.5
    ? 8 * clamped * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 4) / 2;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function ScrollTimeline({
  items,
  scrollPerItem = 160,
  holdRatio = 0.32,
  endHoldVh = 70,
  rotationAmount = 82,
  yearSize = 'clamp(4rem, 16vw, 19rem)',
  easing = 'easeInOutCubic',
  sectionLabel,
  ariaLabel = 'Experience timeline',
  className,
}: ScrollTimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const yearRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const configRef = useRef({ easing, rotationAmount, holdRatio, scrollPerItem, endHoldVh });

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const count = items.length;
  const transitions = Math.max(count - 1, 0);
  const totalScrollVh = transitions * scrollPerItem + (count > 0 ? endHoldVh : 0);

  useEffect(() => {
    configRef.current = { easing, rotationAmount, holdRatio, scrollPerItem, endHoldVh };
    panelRefs.current.length = count;
    yearRefs.current.length = count;
  }, [easing, rotationAmount, holdRatio, scrollPerItem, endHoldVh, count]);

  useEffect(() => {
    if (reducedMotion || transitions === 0) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const {
        easing: currentEasing,
        rotationAmount: currentRotation,
        holdRatio: currentHold,
        scrollPerItem: itemVh,
        endHoldVh: tailVh,
      } = configRef.current;

      const transitionTotalVh = transitions * itemVh;
      const totalVh = Math.max(1, transitionTotalVh + tailVh);
      const transitionProgress = Math.max(0, Math.min(1, (rawProgress * totalVh) / Math.max(1, transitionTotalVh)));
      const scaled = transitionProgress * transitions;
      const clampedHold = Math.max(0, Math.min(0.6, currentHold));
      const moveSpan = Math.max(0.05, 1 - clampedHold);

      for (let i = 0; i < count; i++) {
        const panel = panelRefs.current[i];
        const yearEl = yearRefs.current[i];
        if (!panel) continue;

        if (i === count - 1) {
          panel.style.clipPath = 'inset(0 0% 0 0)';
          if (yearEl) {
            yearEl.style.transform = 'rotate(0deg)';
          }
          continue;
        }

        const localT = Math.max(0, Math.min(1, scaled - i));
        const activeT = Math.max(0, Math.min(1, (localT - clampedHold) / moveSpan));
        const eased = applyEasing(activeT, currentEasing);
        const clipRight = (eased * 100).toFixed(3);
        const deg = (eased * currentRotation).toFixed(3);

        panel.style.clipPath = `inset(0 ${clipRight}% 0 0)`;
        if (yearEl) {
          yearEl.style.transform = `rotate(-${deg}deg)`;
        }
      }
    };

    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [count, transitions, reducedMotion]);

  if (count === 0) return null;

  if (reducedMotion) {
    return (
      <div className={cn('relative w-full', className)} role="region" aria-label={ariaLabel}>
        {items.map((item, i) => {
          const muted = item.mutedForeground ?? item.foreground;
          const border = item.borderColor ?? 'currentColor';
          const pillBg = item.pillBackground ?? 'transparent';
          return (
            <article
              key={`${item.year}-${i}`}
              className="relative flex min-h-[78svh] w-full flex-col justify-between px-6 py-16 sm:px-10 lg:px-16 xl:px-20"
              style={{ backgroundColor: item.background, color: item.foreground }}
              aria-label={`${item.year}${item.title ? `: ${item.title}` : ''}`}
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  {sectionLabel && (
                    <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: muted }}>
                      {sectionLabel}
                    </p>
                  )}
                </div>

                <div className="max-w-2xl">
                  {item.title && (
                    <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h3>
                  )}
                  {item.subtitle && (
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.1em]" style={{ color: muted }}>
                      {item.subtitle}
                    </p>
                  )}
                  {item.meta && (
                    <p className="mt-2 font-mono text-xs" style={{ color: muted }}>
                      {item.meta}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-4 text-sm leading-relaxed sm:text-base">{item.description}</p>
                  )}
                  {item.points && item.points.length > 0 && (
                    <ul className="mt-4 space-y-2 pl-4 text-sm leading-relaxed">
                      {item.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {item.stack && item.stack.length > 0 && (
                    <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                      {item.stack.map(entry => {
                        const label = typeof entry === 'string' ? entry : entry.label;
                        const icon = typeof entry === 'string' ? null : entry.icon;
                        return (
                          <li
                            key={label}
                            title={label}
                            className={cn(
                              'inline-flex items-center justify-center rounded-lg border transition-transform duration-200 hover:scale-105',
                              icon ? 'h-10 w-10 text-lg' : 'px-2.5 py-1 font-mono text-[11px]'
                            )}
                            style={{ borderColor: border, backgroundColor: pillBg }}
                          >
                            {icon ? (
                              <>
                                <span aria-hidden="true" className="inline-flex items-center justify-center">
                                  {icon}
                                </span>
                                <span className="sr-only">{label}</span>
                              </>
                            ) : (
                              label
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-10 select-none">
                <span
                  className="font-display block leading-[0.84] font-bold tracking-[-0.04em]"
                  style={{ fontSize: yearSize }}
                >
                  {item.year}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div
      ref={trackRef}
      className={cn('relative w-full', className)}
      style={{ height: `calc(100svh + ${totalScrollVh}vh)` }}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {items.map((item, i) => {
          const muted = item.mutedForeground ?? item.foreground;
          const border = item.borderColor ?? 'currentColor';
          const pillBg = item.pillBackground ?? 'transparent';

          return (
            <div
              key={`${item.year}-${i}`}
              ref={el => {
                panelRefs.current[i] = el;
              }}
              className="absolute inset-0 h-full w-full overflow-hidden will-change-[clip-path]"
              style={{
                backgroundColor: item.background,
                color: item.foreground,
                zIndex: count - i,
                clipPath: 'inset(0 0% 0 0)',
              }}
              aria-label={`${item.year}${item.title ? `: ${item.title}` : ''}`}
            >
              {/* Subtle top hairline separating era panels cleanly from adjacent sections. */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{ backgroundColor: border }}
                aria-hidden="true"
              />

              {/* Top-left section label */}
              {sectionLabel && (
                <div className="absolute top-22 left-6 z-10 hidden sm:block sm:top-28 sm:left-10 lg:left-16 xl:left-20">
                  <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: muted }}>
                    {sectionLabel}
                  </p>
                </div>
              )}

              {/* Upper-right editorial details block */}
              <div className="absolute top-20 right-6 left-6 z-10 max-h-[calc(100svh-10.5rem)] overflow-y-auto pr-1 sm:top-28 sm:right-10 sm:left-auto sm:max-h-none sm:w-[min(36rem,50vw)] sm:overflow-visible sm:pr-0 lg:right-16 xl:right-20">
                {sectionLabel && (
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] sm:hidden" style={{ color: muted }}>
                    {sectionLabel}
                  </p>
                )}

                {item.title && (
                  <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight sm:mt-0 sm:text-3xl lg:text-4xl">
                    {item.title}
                  </h3>
                )}

                {item.subtitle && (
                  <p
                    className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] sm:mt-1.5 sm:text-[13px]"
                    style={{ color: muted }}
                  >
                    {item.subtitle}
                  </p>
                )}

                {item.meta && (
                  <p className="mt-1.5 font-mono text-[11px] sm:mt-2 sm:text-xs" style={{ color: muted }}>
                    {item.meta}
                  </p>
                )}

                {item.description && (
                  <p className="mt-3 text-xs leading-relaxed sm:mt-4 sm:text-[15px]">{item.description}</p>
                )}

                {item.points && item.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5 pl-4 text-xs leading-relaxed sm:mt-3.5 sm:space-y-2 sm:text-sm">
                    {item.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                {item.stack && item.stack.length > 0 && (
                  <ul
                    className="m-0 mt-3.5 flex list-none flex-wrap gap-1.5 p-0 sm:mt-5 sm:gap-2"
                    aria-label={item.title ? `Technologies used for ${item.title}` : 'Technologies used'}
                  >
                    {item.stack.map(entry => {
                      const label = typeof entry === 'string' ? entry : entry.label;
                      const icon = typeof entry === 'string' ? null : entry.icon;
                      return (
                        <li
                          key={label}
                          title={label}
                          className={cn(
                            'group relative inline-flex items-center justify-center rounded-lg border transition-transform duration-200 hover:scale-105',
                            icon ? 'h-9 w-9 text-[17px] sm:h-10 sm:w-10 sm:text-[19px]' : 'px-2.5 py-1 font-mono text-[11px]'
                          )}
                          style={{ borderColor: border, backgroundColor: pillBg }}
                        >
                          {icon ? (
                            <>
                              <span aria-hidden="true" className="inline-flex items-center justify-center">
                                {icon}
                              </span>
                              <span className="sr-only">{label}</span>
                            </>
                          ) : (
                            label
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Oversized year anchored bottom-left; rotates around its bottom-left corner on scroll */}
              <div
                className="pointer-events-none absolute bottom-[3%] left-6 select-none sm:bottom-[4%] sm:left-10 lg:left-16 xl:left-20"
                aria-hidden="true"
              >
                <span
                  ref={el => {
                    yearRefs.current[i] = el;
                  }}
                  className="font-display block leading-[0.82] font-bold tracking-[-0.045em] will-change-transform"
                  style={{
                    fontSize: yearSize,
                    transformOrigin: '0% 100%',
                    transform: 'rotate(0deg)',
                  }}
                >
                  {item.year}
                </span>
              </div>

              <span className="sr-only">
                {item.year}
                {item.title ? `: ${item.title}` : ''}
                {item.subtitle ? ` (${item.subtitle})` : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ScrollTimeline;
