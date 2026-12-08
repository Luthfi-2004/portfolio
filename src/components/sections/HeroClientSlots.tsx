'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { profile } from '@/data/hero';

const StaticRolePill = () => (
  <span
    className="inline-flex items-center rounded-lg px-3 py-1 font-semibold tracking-tight text-[#050814]"
    style={{ backgroundColor: '#a5d8ff' }}
  >
    {profile.roles[0]}
  </span>
);

const RotatingText = dynamic(() => import('@/components/reactbits/RotatingText'), {
  ssr: false,
  loading: () => <StaticRolePill />,
});

const IdCardLanyard = dynamic(() => import('@/components/sections/IdCardLanyard'), {
  ssr: false,
});

const GradientASCII = dynamic(() => import('@/components/reactbits/GradientASCII'), {
  ssr: false,
});

const INTERACTION_EVENTS: Array<keyof WindowEventMap> = [
  'pointermove',
  'pointerdown',
  'touchstart',
  'wheel',
  'scroll',
  'keydown',
];

let heroInteractive = false;
let listenersAttached = false;
const interactiveSubscribers = new Set<() => void>();

function detachInteractionListeners() {
  if (!listenersAttached || typeof window === 'undefined') return;
  listenersAttached = false;
  INTERACTION_EVENTS.forEach(evt =>
    window.removeEventListener(evt, activateHeroInteractive)
  );
}

export function activateHeroInteractive() {
  if (heroInteractive) return;
  heroInteractive = true;
  detachInteractionListeners();
  interactiveSubscribers.forEach(cb => cb());
}

function attachInteractionListeners() {
  if (listenersAttached || heroInteractive || typeof window === 'undefined') return;
  listenersAttached = true;
  INTERACTION_EVENTS.forEach(evt =>
    window.addEventListener(evt, activateHeroInteractive, { passive: true, once: true })
  );
}

function subscribeHeroInteractive(cb: () => void) {
  interactiveSubscribers.add(cb);
  attachInteractionListeners();
  return () => {
    interactiveSubscribers.delete(cb);
    if (interactiveSubscribers.size === 0) detachInteractionListeners();
  };
}

function getHeroInteractiveSnapshot() {
  return heroInteractive;
}

function getServerFalseSnapshot() {
  return false;
}

const DESKTOP_MEDIA = '(min-width: 1024px)';

function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_MEDIA);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getDesktopSnapshot(): boolean | null {
  return window.matchMedia(DESKTOP_MEDIA).matches;
}

function getServerNullSnapshot(): boolean | null {
  return null;
}

function useHeroInteractive() {
  return useSyncExternalStore(
    subscribeHeroInteractive,
    getHeroInteractiveSnapshot,
    getServerFalseSnapshot
  );
}

export function HeroAsciiBackdrop() {
  const ready = useHeroInteractive();
  if (!ready) return null;

  return (
    <GradientASCII
      colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
      shape="horizon"
      characters=" =+xX0S8#@"
      cellSize={18}
      density={0.75}
      glyphOpacity={0.62}
      gradientOpacity={0.65}
      glow={0.16}
      flicker={0.08}
      softness={0.55}
      speed={0.22}
      grain={0.06}
      mouseInteraction={true}
      clickEffect="wave"
      intro={true}
    />
  );
}

export function HeroRoleBadge({ fallback }: { fallback: ReactNode }) {
  const ready = useHeroInteractive();
  if (!ready) return <>{fallback}</>;

  return (
    <RotatingText
      texts={profile.roles}
      effect="slide"
      direction="up"
      highlight={true}
      highlightColor="#a5d8ff"
      staggerFrom="last"
      staggerDuration={0.025}
      splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
      rotationInterval={2400}
      pauseOnHover={true}
      mainClassName="font-semibold tracking-tight rounded-lg px-3 py-1"
    />
  );
}

export function HeroLanyardSlot({
  viewport,
  children,
}: {
  viewport: 'desktop' | 'mobile';
  children: ReactNode;
}) {
  const ready = useHeroInteractive();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerNullSnapshot
  );

  const shouldMount3D =
    ready && ((viewport === 'desktop' && isDesktop === true) || (viewport === 'mobile' && isDesktop === false));

  if (shouldMount3D) {
    return viewport === 'desktop' ? (
      <IdCardLanyard
        anchor="right"
        size={0.58}
        strapLength={0.46}
        className="h-full w-full"
      />
    ) : (
      <IdCardLanyard
        anchor="center"
        size={0.6}
        strapLength={0.44}
        className="h-[460px] w-full"
      />
    );
  }

  return (
    <div onClick={activateHeroInteractive} className="h-full w-full">
      {children}
    </div>
  );
}
