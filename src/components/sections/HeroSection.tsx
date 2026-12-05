'use client';

import dynamic from 'next/dynamic';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import RotatingText from '@/components/reactbits/RotatingText';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import IdCardLanyard from '@/components/sections/IdCardLanyard';
import { profile } from '@/data/portfolio';

const GradientASCII = dynamic(() => import('@/components/reactbits/GradientASCII'), {
  ssr: false,
  loading: () => (
    <div
      className="h-full w-full"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 75%, rgba(30, 63, 216, 0.35) 0%, rgba(5, 8, 20, 0.95) 65%, #050505 100%)',
      }}
      aria-hidden="true"
    />
  ),
});

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[min(100dvh,940px)] w-full flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Full-bleed GradientASCII horizon ambience slowed down and dimmed to stay atmospheric behind foreground copy. */}
      <div className="absolute inset-0 h-full w-full overflow-hidden opacity-60">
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
      </div>

      {/* Left readability vignette protects Hero typography while keeping cursor interaction active on ASCII. */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/92 via-[#050505]/68 to-transparent"
        aria-hidden="true"
      />

      {/* Top readability scrim ensures transparent Navbar links remain crisp before scroll. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#050505]/80 via-[#050505]/30 to-transparent"
        aria-hidden="true"
      />

      {/* Smooth bottom fade into #050505 so the horizon transitions cleanly into Selected Projects. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent via-[#050505]/75 to-[#050505]"
        aria-hidden="true"
      />

      {/* Desktop full-hero Lanyard stage: anchored right so the card can swing freely across the entire hero width. */}
      <div className="pointer-events-auto absolute inset-0 z-20 hidden lg:block">
        <IdCardLanyard
          anchor="right"
          size={0.58}
          strapLength={0.46}
          className="h-full w-full"
        />
      </div>

      {/* Foreground Hero copy: full-width container aligned with Navbar edges; interactive controls re-enable pointer-events-auto. */}
      <div className="pointer-events-none relative z-30 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="w-full lg:max-w-[58%] xl:max-w-[54%]">
            <AnimatedContent trigger="mount" distance={28} duration={0.85} ease="power3.out">
              <div>
                <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.035em] text-[#f6f8ff] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl xl:text-7xl">
                  <span className="block">{profile.name.split(' ').slice(0, 2).join(' ')}</span>
                  <span
                    className="block bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(180deg, #f6f8ff 0%, #a5d8ff 65%, #38bdf8 100%)',
                    }}
                  >
                    {profile.name.split(' ').slice(2).join(' ')}
                  </span>
                </h1>

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-base drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-xl">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#a5d8ff]">Focus</span>
                  <span className="h-4 w-px bg-[#a5d8ff]/30" aria-hidden="true" />
                  <div className="pointer-events-auto inline-flex min-h-[34px] items-center rounded-md border border-[#a5d8ff]/30 bg-[#050814]/85 px-3 py-1 font-medium text-[#f6f8ff]">
                    <RotatingText
                      texts={profile.roles}
                      effect="blur"
                      direction="up"
                      rotationInterval={2800}
                      staggerDuration={0.015}
                      staggerFrom="first"
                      pauseOnHover={true}
                      mainClassName="overflow-hidden"
                    />
                  </div>
                </div>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#f4f4f5] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-lg">
                  {profile.summary}
                </p>

                <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#f6f8ff] px-5 py-3 text-sm font-semibold text-[#050814] transition-colors hover:bg-[#a5d8ff]"
                  >
                    <span>Selected Projects</span>
                    <ArrowDownRight size={17} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.cvUrl}
                    download
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#a5d8ff]/40 bg-[#050814]/82 px-5 py-3 text-sm font-medium text-[#f6f8ff] transition-colors hover:border-[#38bdf8] hover:bg-[#0d152b]"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-white/45 hover:bg-white/[0.1] hover:text-white"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Contact / Hire Me</span>
                  </a>
                </div>
              </div>

              {profile.highlights.length > 0 && (
                <div className="mt-12 border-t border-[#a5d8ff]/20 pt-7 sm:mt-14">
                  <dl
                    className={`m-0 grid grid-cols-1 gap-6 ${
                      profile.highlights.length > 1 ? 'sm:grid-cols-2 sm:gap-10' : ''
                    }`}
                  >
                    {profile.highlights.map(metric => (
                      <div key={metric.label} className="flex flex-col gap-1">
                        <dt className="font-mono text-xs tracking-[0.06em] text-[#a5d8ff]/90">
                          {metric.context}
                        </dt>
                        <dd className="m-0 flex items-baseline gap-3">
                          <span className="font-display text-3xl font-bold tracking-tight text-[#f6f8ff] sm:text-4xl">
                            {metric.value}
                          </span>
                          <span className="text-sm font-medium text-[#e4e4e7]">{metric.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </AnimatedContent>
          </div>
        </div>
      </div>

      {/* Mobile Lanyard stage below copy so touch dragging never competes with CTA buttons. */}
      <div className="relative z-20 mx-auto mt-4 w-full max-w-md px-4 lg:hidden">
        <IdCardLanyard
          anchor="center"
          size={0.6}
          strapLength={0.44}
          className="h-[460px] w-full"
        />
      </div>
    </section>
  );
}
