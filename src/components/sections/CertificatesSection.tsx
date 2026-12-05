'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Eye, FileBadge, X } from 'lucide-react';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import { certificates, type CertificateItem } from '@/data/portfolio';

type FilterMode = 'all' | 'verified' | 'placeholder';

export default function CertificatesSection() {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [preview, setPreview] = useState<CertificateItem | null>(null);
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const previewImgRef = useRef<HTMLImageElement>(null);

  const openPreview = (item: CertificateItem) => {
    setImageState('loading');
    setPreview(item);
  };

  const visibleItems = useMemo(() => {
    if (filter === 'all') return certificates;
    return certificates.filter(item => item.status === filter);
  }, [filter]);

  useEffect(() => {
    if (!preview) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    if (previewImgRef.current?.complete && previewImgRef.current.naturalWidth > 0) {
      setImageState('loaded');
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus?.();
    };
  }, [preview]);

  return (
    <section id="certificates" className="relative w-full border-t border-white/[0.09] py-20 sm:py-28">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <AnimatedContent distance={32} duration={0.7}>
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#a1a1aa]">
                03 / Certificates &amp; Awards
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Credentials &amp; Recognition
              </h2>
            </div>

            <div
              className="inline-flex w-fit flex-wrap gap-1.5 rounded-xl border border-white/12 bg-[#0a0a0c] p-1"
              role="tablist"
              aria-label="Filter certificates"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'verified', label: 'Verified' },
                  { id: 'placeholder', label: 'Template Slots' },
                ] as const
              ).map(tab => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[40px] rounded-lg px-3.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-white text-[#050505]'
                        : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleItems.length === 0 ? (
            <div className="chrome-surface rounded-2xl p-8 text-center">
              <p className="text-sm font-medium text-white">No certificate records match this filter.</p>
              <p className="mt-1.5 text-xs text-[#a1a1aa]">
                Reset the filter to inspect verified credentials and ready-to-fill slots.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#050505]"
              >
                Show All Credentials
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {visibleItems.map(cert => {
                const isPlaceholder = cert.status === 'placeholder';
                return (
                  <article
                    key={cert.id}
                    className={`group flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 ${
                      isPlaceholder
                        ? 'border border-dashed border-white/20 bg-[#08080a] hover:border-white/35'
                        : 'chrome-surface hover:border-white/30'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/14 bg-[#050505] text-[#e4e4e7]">
                            {isPlaceholder ? (
                              <FileBadge size={16} aria-hidden="true" />
                            ) : (
                              <Award size={16} aria-hidden="true" />
                            )}
                          </span>
                          <span className="font-mono text-xs text-[#a1a1aa]">{cert.category}</span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span
                            className={`rounded border px-2.5 py-0.5 ${
                              isPlaceholder
                                ? 'border-white/15 bg-transparent text-[#a1a1aa]'
                                : 'border-white/20 bg-white/[0.06] text-[#ffffff]'
                            }`}
                          >
                            {cert.year}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display mt-5 text-xl font-bold leading-snug text-white">{cert.title}</h3>
                      <p className="mt-1 text-sm font-medium text-[#e4e4e7]">{cert.issuer}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{cert.summary}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.09] pt-4">
                      <span className="font-mono text-xs text-[#a1a1aa]">{cert.credentialNote}</span>
                      <button
                        type="button"
                        onClick={() => openPreview(cert)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-white/[0.1]"
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>{isPlaceholder ? 'Inspect Slot' : 'Preview Certificate'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </AnimatedContent>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <div
            className="absolute inset-0 bg-[#050505]/84 backdrop-blur-md"
            onClick={() => setPreview(null)}
            aria-hidden="true"
          />

          <div className="relative z-10 max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-white/18 bg-[#0a0a0c] p-5 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95)] sm:max-w-3xl sm:rounded-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs text-[#a1a1aa]">
                  {preview.category} / {preview.year}
                </p>
                <h3 id="certificate-modal-title" className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
                  {preview.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#e4e4e7]">{preview.issuer}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close certificate preview"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#e4e4e7] transition-colors hover:border-white/45 hover:text-white"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5 min-h-[220px] overflow-hidden rounded-xl border border-white/12 bg-[#050505]">
              {imageState === 'loading' && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#050505] px-6 text-center font-mono text-xs text-[#a1a1aa]">
                  Loading certificate preview...
                </div>
              )}
              {imageState === 'error' ? (
                <div className="flex min-h-[220px] flex-col items-center justify-center gap-2 px-6 text-center">
                  <p className="m-0 text-sm font-medium text-white">Certificate image could not be loaded.</p>
                  <p className="m-0 font-mono text-xs text-[#a1a1aa]">
                    Preview image is currently unavailable.
                  </p>
                </div>
              ) : (
                <img
                  ref={previewImgRef}
                  src={preview.previewImage}
                  alt={`Preview of ${preview.title} issued by ${preview.issuer}`}
                  onLoad={() => setImageState('loaded')}
                  onError={() => setImageState('error')}
                  className="block h-auto w-full object-contain"
                />
              )}
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="m-0 text-sm text-[#e4e4e7]">{preview.summary}</p>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#e4e4e7]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
