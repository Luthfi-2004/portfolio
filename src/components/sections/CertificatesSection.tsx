'use client';

import { useEffect, useRef, useState } from 'react';
import { Award, Check, CheckCircle2, Copy, ExternalLink, Eye, Trophy, X } from 'lucide-react';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import BlurText from '@/components/reactbits/BlurText';
import PixelCard from '@/components/reactbits/PixelCard';
import CredlyBadge from '@/components/ui/CredlyBadge';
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
        <span>ID: {cert.credentialId}</span>
      </div>
    </div>
  );
}

const CARD_PALETTES = [
  { colors: ['#f8fafc', '#f1f5f9', '#cbd5e1'], glowColor: '#cbd5e1' },
  { colors: ['#e0f2fe', '#a5d8ff', '#38bdf8'], glowColor: '#38bdf8' },
  { colors: ['#f8fafc', '#e4e4e7', '#a5d8ff'], glowColor: '#a5d8ff' },
];

export default function CertificatesSection() {
  const [preview, setPreview] = useState<CertificateItem | null>(null);
  const [photoUnavailable, setPhotoUnavailable] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openPreview = (cert: CertificateItem) => {
    setPhotoUnavailable(!cert.photoPath);
    setPreview(cert);
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId(prev => (prev === id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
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
                Certificates &amp; Credentials
              </p>
              <BlurText
                as="h2"
                text="Credentials & Recognition"
                effect="blur"
                animateBy="words"
                direction="top"
                delay={90}
                stepDuration={0.32}
                blur={8}
                distance={24}
                className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              />
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#a1a1aa]">
              Verified cloud, AI, Kubernetes certifications via Credly and software innovation awards.
            </p>
          </div>

          {/* 2+1 Editorial Bento layout using PixelCard (2 Credly cards side-by-side + 1 wide featured award card) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {certificates.map((cert, idx) => {
              const isCopied = copiedId === cert.credentialId;
              const isFeaturedWide = !cert.credlyBadgeId;
              const palette = CARD_PALETTES[idx % CARD_PALETTES.length];

              return (
                <PixelCard
                  key={cert.id}
                  colors={palette.colors}
                  glowColor={palette.glowColor}
                  shape="square"
                  origin="center"
                  gap={5}
                  pixelSize={2}
                  speed={35}
                  revealDuration={600}
                  spotlight={0.5}
                  glow={0.5}
                  opacity={0.35}
                  fade={0.7}
                  trigger="hover"
                  radius={24}
                  clickPulse
                  intro
                  introDelay={idx * 120}
                  theme="dark"
                  className={`h-full p-6 sm:p-8 ${isFeaturedWide ? 'md:col-span-2' : ''}`}
                >
                  {isFeaturedWide ? (
                    <div className="flex w-full flex-col justify-between gap-6 lg:flex-row lg:items-center">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/18 bg-[#050505]/90 text-[#f6f8ff]">
                          <Trophy size={28} aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs text-[#a5d8ff]">{cert.category}</span>
                            <span className="text-white/25" aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#e4e4e7]">
                              <CheckCircle2 size={12} className="text-[#a5d8ff]" aria-hidden="true" />
                              <span>Verified</span>
                            </span>
                            <span className="rounded border border-white/20 bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-white">
                              {cert.year}
                            </span>
                          </div>
                          <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            {cert.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#e4e4e7]">
                            {cert.issuer} · {cert.credentialNote}
                          </p>
                          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">{cert.summary}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
                        <button
                          type="button"
                          onClick={() => openPreview(cert)}
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#e4e4e7]"
                        >
                          <Eye size={14} aria-hidden="true" />
                          <span>View Credential</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyId(cert.credentialId)}
                          aria-label={`Copy credential ID for ${cert.title}`}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/18 bg-[#050505]/80 px-4 py-2 font-mono text-xs text-[#e4e4e7] transition-colors hover:border-white/45 hover:text-white"
                        >
                          {isCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                          <span>{isCopied ? 'ID Copied' : cert.credentialId}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between gap-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-[#050505]/90 text-[#e4e4e7]">
                            <Award size={17} aria-hidden="true" />
                          </span>
                          <div>
                            <span className="block font-mono text-[11px] text-[#a1a1aa]">{cert.category}</span>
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

                      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                        {cert.credlyBadgeId && (
                          <CredlyBadge
                            badgeId={cert.credlyBadgeId}
                            title={cert.title}
                            className="shrink-0"
                          />
                        )}

                        <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                          <div>
                            <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                              {cert.title}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-[#e4e4e7]">{cert.issuer}</p>
                            <p className="mt-2 font-mono text-xs text-[#a1a1aa]">
                              Issued: {cert.issuedDate}
                              {cert.validUntil ? ` · Valid until ${cert.validUntil}` : ''}
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{cert.summary}</p>
                          </div>

                          <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.1] pt-4">
                            <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#050505]/85 px-3 py-2">
                              <div className="min-w-0">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#a1a1aa]">
                                  Credential ID
                                </span>
                                <span className="block truncate font-mono text-xs text-[#e4e4e7]">
                                  {cert.credentialId}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopyId(cert.credentialId)}
                                aria-label={`Copy credential ID for ${cert.title}`}
                                className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-2.5 font-mono text-[11px] text-[#e4e4e7] transition-colors hover:border-white/40 hover:bg-white/[0.12] hover:text-white"
                              >
                                {isCopied ? (
                                  <Check size={13} aria-hidden="true" />
                                ) : (
                                  <Copy size={13} aria-hidden="true" />
                                )}
                                <span>{isCopied ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>

                            {cert.verifyUrl && (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#e4e4e7]"
                              >
                                <span>Verify Credential</span>
                                <ExternalLink size={14} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </PixelCard>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {copiedId ? `Credential ID ${copiedId} copied to clipboard.` : ''}
          </p>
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
              {photoUnavailable || !preview.photoPath ? (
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
