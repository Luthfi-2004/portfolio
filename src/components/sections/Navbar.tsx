'use client';

import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Download, Menu, X } from 'lucide-react';
import GooeyNav from '@/components/reactbits/GooeyNav';
import { navSections, profile } from '@/data/portfolio';

export default function Navbar() {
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
            className={`hidden shrink-0 items-center gap-3 whitespace-nowrap md:flex ${
              isScrolled ? '' : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]'
            }`}
          >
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
            <a
              href={profile.cvUrl}
              download
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-white hover:text-[#050505]"
            >
              <Download size={13} aria-hidden="true" />
              <span>CV</span>
            </a>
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
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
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
              <li className="mt-1 border-t border-white/10 pt-2">
                <a
                  href={profile.cvUrl}
                  download
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#e4e4e7]"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
