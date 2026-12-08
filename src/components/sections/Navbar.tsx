'use client';

import { useEffect, useState, useCallback, useMemo, useRef, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { navSections, profile } from '@/data/hero';

function MenuIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16" />
      <path d="M4 6h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

const GooeyNav = dynamic(() => import('@/components/reactbits/GooeyNav'), {
  ssr: false,
});

const DESKTOP_NAV_MEDIA = '(min-width: 768px)';

function subscribeDesktopNav(cb: () => void) {
  const mql = window.matchMedia(DESKTOP_NAV_MEDIA);
  mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
}

function getDesktopNavSnapshot() {
  return window.matchMedia(DESKTOP_NAV_MEDIA).matches;
}

function getServerDesktopNavSnapshot() {
  return false;
}

export default function Navbar() {
  const isDesktopNav = useSyncExternalStore(
    subscribeDesktopNav,
    getDesktopNavSnapshot,
    getServerDesktopNavSnapshot
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollLockUntilRef = useRef(0);

  const navItems = useMemo(
    () =>
      navSections.map(section => ({
        label: section.label,
        href: section.href,
      })),
    []
  );

  useEffect(() => {
    let raf = 0;

    const updateFromScroll = () => {
      raf = 0;
      setIsScrolled(window.scrollY > 20);

      // Pause scroll-spy briefly while smooth scrolling to a clicked nav target.
      if (performance.now() < scrollLockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveIndex(navSections.length - 1);
        return;
      }

      const focalY = Math.min(260, window.innerHeight * 0.35);
      let nextIndex = 0;
      for (let i = 0; i < navSections.length; i++) {
        const el = document.getElementById(navSections[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= focalY) {
          nextIndex = i;
        }
      }
      setActiveIndex(nextIndex);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToSection = useCallback((index: number, href?: string) => {
    setActiveIndex(index);
    setMobileOpen(false);
    scrollLockUntilRef.current = performance.now() + 750;
    if (!href) return;
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  }, []);

  return (
    <header
      className={`fixed inset-x-0 z-50 pointer-events-none transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled ? 'top-4' : 'top-2'
      }`}
    >
      <div className="mx-auto flex w-full justify-center">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 border transition-[max-width,width,padding,background-color,border-color,border-radius,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[max-width,padding,transform] ${
            isScrolled
              ? 'w-[92%] max-w-[820px] rounded-full border-white/15 bg-[#09090b]/80 px-5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl'
              : 'w-full max-w-[100vw] rounded-none border-transparent bg-transparent px-6 py-5 shadow-none sm:px-10 lg:px-16 xl:px-20'
          }`}
        >
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className={`font-display inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-2 text-base font-extrabold tracking-tight text-white transition-opacity hover:opacity-80 ${
              isScrolled ? '' : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]'
            }`}
            aria-label="Luthfi Rafananda Naufal home"
          >
            {profile.initials}
          </a>

          <div
            className={`hidden shrink-0 whitespace-nowrap md:block ${
              isScrolled ? '' : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]'
            }`}
          >
            {isDesktopNav ? (
              <GooeyNav
                items={navItems}
                activeIndex={activeIndex}
                onChange={(index, item) => scrollToSection(index, item.href)}
                frame={false}
                theme="dark"
                size="sm"
                color="#ffffff"
                activeTextColor="#050505"
                colors={['#ffffff', '#e4e4e7', '#a1a1aa']}
                particleCount={10}
                spread={42}
                gooeyness={0.44}
                style={
                  isScrolled
                    ? undefined
                    : ({ '--gn-muted': '#ffffff' } as React.CSSProperties)
                }
              />
            ) : (
              <ul className="m-0 flex list-none items-center gap-1 p-0">
                {navSections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={section.href}
                      onClick={e => {
                        e.preventDefault();
                        scrollToSection(idx, section.href);
                      }}
                      className={`inline-flex items-center rounded-full px-3.5 py-2 text-xs font-medium ${
                        idx === activeIndex ? 'bg-white text-[#050505]' : 'text-white'
                      }`}
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 text-xs font-medium text-white transition-colors md:hidden ${
              isScrolled
                ? 'border-white/15 bg-white/[0.06] hover:bg-white/[0.12]'
                : 'border-white/20 bg-[#09090b]/50 hover:bg-white/[0.12]'
            }`}
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto mt-2.5 w-full px-6 sm:px-10 md:hidden">
          <div
            id="mobile-nav-panel"
            className="rounded-2xl border border-white/16 bg-[#0a0a0c]/96 p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)]"
          >
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {navSections.map((section, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={section.id}>
                    <a
                      href={section.href}
                      onClick={e => {
                        e.preventDefault();
                        scrollToSection(idx, section.href);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-white text-[#050505]'
                          : 'text-[#e4e4e7] hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span>{section.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
