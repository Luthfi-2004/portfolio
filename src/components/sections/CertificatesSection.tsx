'use client';

import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Eye, X } from 'lucide-react';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import { certificates, profile, type CertificateItem } from '@/data/portfolio';

function TypographicCredentialPreview({ cert }: { cert: CertificateItem }) {
  return (
    <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#101014] via-[#09090b] to-[#050505] p-6 sm:p-9">
      <div
        className="pointer-events-none absolute inset-3 rounded-lg border border-white/[0.07]"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a1aa]">
          <Award size={15} className="text-[#e4e4e7]" aria-hidden="true" />
          <span>{cert.category}</span>
        </div>
        <span className="rounded border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[#e4e4e7]">
          {cert.year}
        </span>
      </div>

      <div className="relative z-10 my-7">
        <p className="m-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a1aa]">
          Awarded To
        </p>
        <p className="font-display m-0 mt-1 text-lg font-semibold text-[#e4e4e7]">{profile.name}</p>
        <h4 className="font-display m-0 mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {cert.title}
        </h4>
        <p className="m-0 mt-1.5 text-sm font-medium text-[#d4d4d8]">{cert.issuer}</p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[11px] text-[#a1a1aa]">
        <span>{cert.credentialNote}</span>
        <span>REF: {cert.credentialId}</span>
      </div>
    </div>
  );
}

export default function CertificatesSection() {
  const [preview, setPreview] = useState<CertificateItem | null>(null);
  const [photoUnavailable, setPhotoUnavailable] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openPreview = (cert: CertificateItem) => {
    setPhotoUnavailable(false);
    setPreview(cert);
  };

  useEffect(() => {
    if (!preview) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      triggerRef.current?.focus?.();
    };
  }, [preview]);

  return (
    <section id="certificates" className="relative w-full border-t border-white/[0.09] py-20 sm:py-28">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <AnimatedContent distance={32} duration={0.7}>
          <div className="mb-10 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#a1a1aa]">
                Certificates &amp; Awards
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Credentials &amp; Recognition
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#a1a1aa]">
              Verified competition awards and completed industrial engineering credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {certificates.map(cert => (
              <article
                key={cert.id}
                className="chrome-surface group flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 hover:border-white/30 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-[#050505] text-[#e4e4e7]">
                        <Award size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-mono text-xs text-[#a1a1aa]">{cert.category}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#e4e4e7]">
                          <CheckCircle2 size={11} className="text-[#a5d8ff]" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      </div>
                    </div>

                    <span className="rounded border border-white/20 bg-white/[0.06] px-2.5 py-0.5 font-mono text-xs text-white">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-white">{cert.title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#e4e4e7]">{cert.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{cert.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.09] pt-4">
                  <div className="font-mono text-xs text-[#a1a1aa]">
                    <span>{cert.credentialNote}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openPreview(cert)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-white/[0.1]"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>View Credential</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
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
                  {preview.category} · {preview.year}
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
                aria-label="Close credential preview"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#e4e4e7] transition-colors hover:border-white/45 hover:text-white"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5">
              {photoUnavailable ? (
                <TypographicCredentialPreview cert={preview} />
              ) : (
                <div className="overflow-hidden rounded-xl border border-white/12 bg-[#050505]">
                  <img
                    src={preview.photoPath}
                    alt={`${preview.title} issued by ${preview.issuer}`}
                    onError={() => setPhotoUnavailable(true)}
                    className="block h-auto w-full object-contain"
                  />
                </div>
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
