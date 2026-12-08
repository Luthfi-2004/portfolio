import { profile } from '@/data/hero';
import {
  HeroAsciiBackdrop,
  HeroLanyardSlot,
  HeroRoleBadge,
} from '@/components/sections/HeroClientSlots';

function StaticRolePill() {
  return (
    <span
      className="inline-flex items-center rounded-lg px-3 py-1 font-semibold tracking-tight text-[#050814]"
      style={{ backgroundColor: '#a5d8ff' }}
    >
      {profile.roles[0]}
    </span>
  );
}

function IdCardFacade() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <div className="h-14 w-3.5 rounded-t-sm border-x border-white/15 bg-[#0c1020]" aria-hidden="true" />
      <button
        type="button"
        aria-label="Activate interactive 3D ID card"
        className="group relative flex w-[238px] flex-col overflow-hidden rounded-[22px] border border-[#a5d8ff]/25 bg-gradient-to-b from-[#0d1324] via-[#090b12] to-[#050508] p-4 text-left shadow-[0_28px_70px_-20px_rgba(0,0,0,0.92)] transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-display text-xs font-extrabold tracking-tight text-[#f6f8ff]">
            {profile.initials}
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#a5d8ff]/80 uppercase">
            AI · CV
          </span>
        </div>

        <div className="aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-white/12 bg-[#050814]">
          <img
            src={profile.avatar}
            alt={profile.name}
            width={360}
            height={440}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="mt-3.5">
          <p className="font-display m-0 text-sm font-bold text-[#f6f8ff]">Luthfi Rafananda</p>
          <p className="m-0 mt-0.5 font-mono text-[10px] text-[#a5d8ff]">AI &amp; Computer Vision</p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5 font-mono text-[9px] text-[#a1a1aa]">
          <div>
            <span className="block text-[#71717a]">FOCUS</span>
            <span className="text-[#f6f8ff]">CV · ML · Web</span>
          </div>
          <div>
            <span className="block text-[#71717a]">LOCATION</span>
            <span className="text-[#f6f8ff]">Karawang, ID</span>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[min(100dvh,940px)] w-full flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Lightweight atmospheric horizon background rendered immediately; WebGL ASCII shader upgrades on interaction. */}
      <div
        className="absolute inset-0 h-full w-full overflow-hidden opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 75%, rgba(30, 63, 216, 0.42) 0%, rgba(56, 189, 248, 0.14) 38%, rgba(5, 8, 20, 0.95) 68%, #050505 100%)',
        }}
      >
        <HeroAsciiBackdrop />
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

      {/* Smooth bottom fade into #050505 so the horizon transitions cleanly into Projects. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent via-[#050505]/75 to-[#050505]"
        aria-hidden="true"
      />

      {/* Desktop full-hero Lanyard stage: server-rendered ID card facade upgrades into Three.js 3D lanyard on interaction. */}
      <div className="pointer-events-auto absolute inset-0 z-20 hidden lg:block">
        <HeroLanyardSlot viewport="desktop">
          <div className="ml-auto flex h-full w-[44%] items-center justify-center pr-12 xl:pr-20">
            <IdCardFacade />
          </div>
        </HeroLanyardSlot>
      </div>

      {/* Foreground Hero copy: pure Server Component HTML aligned with Navbar edges; interactive controls re-enable pointer-events-auto. */}
      <div className="pointer-events-none relative z-30 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="w-full lg:max-w-[58%] xl:max-w-[54%]">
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
                <div className="pointer-events-auto inline-flex items-center">
                  <HeroRoleBadge fallback={<StaticRolePill />} />
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#f4f4f5] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-lg">
                {profile.summary}
              </p>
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
          </div>
        </div>
      </div>

      {/* Mobile Lanyard stage below copy: static ID card facade upgrades to Three.js 3D lanyard on interaction. */}
      <div className="relative z-20 mx-auto mt-4 h-[460px] w-full max-w-md px-4 lg:hidden">
        <HeroLanyardSlot viewport="mobile">
          <IdCardFacade />
        </HeroLanyardSlot>
      </div>
    </section>
  );
}
