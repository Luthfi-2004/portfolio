'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Globe, Lock, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import BlurText from '@/components/reactbits/BlurText';
import MagicBento, { type MagicBentoItem } from '@/components/reactbits/MagicBento';
import LazyMount from '@/components/ui/LazyMount';
import { projects, type ProjectItem } from '@/data/portfolio';

function LiveWebPreview({ project }: { project: ProjectItem }) {
  const [loaded, setLoaded] = useState(false);
  const hostLabel = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'internal.plant.local/greensand-qc';

  return (
    <div className="overflow-hidden rounded-xl border border-white/12 bg-[#050505]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0b0b0e] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded border border-white/[0.08] bg-[#050505] px-2.5 py-0.5 font-mono text-[10px] text-[#a1a1aa]">
          {project.demoUrl ? (
            <Globe size={10} className="shrink-0 text-[#a5d8ff]" aria-hidden="true" />
          ) : (
            <Lock size={10} className="shrink-0 text-[#a1a1aa]" aria-hidden="true" />
          )}
          <span className="truncate">{hostLabel}</span>
        </div>
        <span className="w-6 shrink-0" aria-hidden="true" />
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08080b]">
        {project.demoUrl ? (
          <LazyMount
            rootMargin="300px"
            className="h-full w-full"
            fallback={
              <div className="absolute inset-0 flex items-center justify-center bg-[#08080b] font-mono text-[11px] text-[#a1a1aa]">
                Loading live preview...
              </div>
            }
          >
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#08080b] font-mono text-[11px] text-[#a1a1aa]">
                Loading live preview...
              </div>
            )}
            <iframe
              src={project.demoUrl}
              title={`${project.title} live landing page preview`}
              loading="lazy"
              tabIndex={-1}
              onLoad={() => setLoaded(true)}
              sandbox="allow-scripts allow-same-origin"
              className={`pointer-events-none h-[300%] w-[300%] origin-top-left scale-[0.333333] border-0 transition-opacity duration-500 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </LazyMount>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#101015] via-[#09090c] to-[#050505] px-5 text-center">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] text-[#e4e4e7]">
              <Lock size={18} aria-hidden="true" />
            </span>
            <p className="m-0 font-display text-sm font-bold text-white">{project.title}</p>
            <p className="m-0 font-mono text-[11px] text-[#a1a1aa]">
              Private Factory Network · Internal Deployment
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus?.();
    };
  }, [selected]);

  const bentoItems: MagicBentoItem[] = useMemo(
    () =>
      projects.map(project => ({
        id: project.id,
        title: project.title,
        colSpan: 1,
        onClick: () => setSelected(project),
        content: (
          <div className="flex h-full flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <LiveWebPreview project={project} />

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-[#a1a1aa]">{project.year}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#e4e4e7]">{project.subtitle}</p>
                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#a1a1aa]">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-4">
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0" aria-label={`${project.title} technology stack`}>
                {project.stack.map(tech => (
                  <li
                    key={tech}
                    className="rounded border border-white/[0.1] bg-[#050505] px-2.5 py-1 font-mono text-[11px] text-[#e4e4e7]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#e4e4e7]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.1]"
                  >
                    <FaGithub size={14} aria-hidden="true" />
                    <span>Code</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.1]"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ),
      })),
    []
  );

  return (
    <section id="projects" className="relative w-full py-20 sm:py-28">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <AnimatedContent distance={32} duration={0.7}>
          <div className="mb-10 sm:mb-12">
            <BlurText
              as="h2"
              text="Projects"
              effect="blur"
              animateBy="words"
              direction="top"
              delay={90}
              stepDuration={0.32}
              blur={8}
              distance={24}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            />
          </div>

          <MagicBento
            items={bentoItems}
            columns={3}
            rowHeight={340}
            gap={20}
            radius={16}
            theme="dark"
            glowColor="#a5d8ff"
            enableBorderGlow={true}
            enableSpotlight={true}
            spotlightRadius={360}
            enableStars={true}
            particleCount={14}
            enableTilt={false}
            enableMagnetism={false}
            clickEffect={true}
            intro={false}
          />
        </AnimatedContent>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Modal backdrop blur (surface 2 of 2 across the page). */}
          <div
            className="absolute inset-0 bg-[#050505]/82 backdrop-blur-md"
            onClick={() => setSelected(null)}
            aria-hidden="true"
          />

          <div className="relative z-10 max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl border border-white/16 bg-[#0a0a0c] p-6 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95)] sm:max-w-2xl sm:rounded-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-xs text-[#a1a1aa]">
                  {selected.category} · {selected.year}
                </p>
                <h3 id="project-modal-title" className="font-display mt-1.5 text-2xl font-bold text-white">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-[#e4e4e7]">{selected.subtitle}</p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#e4e4e7] transition-colors hover:border-white/40 hover:text-white"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-sm leading-relaxed text-[#e4e4e7]">{selected.longDescription}</p>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#a1a1aa]">Architecture Pipeline</h4>
                <ol className="mt-3 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
                  {selected.architecture.map(step => (
                    <li
                      key={step}
                      className="flex items-center rounded-lg border border-white/10 bg-[#111113] px-3 py-2.5 text-xs text-white"
                    >
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-[#a1a1aa]">Engineering Notes</h4>
                <ul className="mt-3 space-y-2.5 pl-4 text-sm text-[#e4e4e7]">
                  {selected.highlights.map(item => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.stack.map(tech => (
                  <span
                    key={tech}
                    className="rounded border border-white/14 bg-[#050505] px-3 py-1 font-mono text-xs text-[#e4e4e7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                {selected.demoUrl && (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#e4e4e7]"
                  >
                    <span>Open Live Deployment</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
                {selected.repoUrl ? (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/22 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/[0.1]"
                  >
                    <FaGithub size={16} aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/12 bg-[#050505] px-4 py-2.5 font-mono text-xs text-[#a1a1aa]">
                    <Lock size={14} aria-hidden="true" />
                    <span>Proprietary / Internal System (private factory delivery)</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.06]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
