'use client';

export interface CredlyBadgeProps {
  badgeId: string;
  title: string;
  className?: string;
}

export default function CredlyBadge({ badgeId, title, className = '' }: CredlyBadgeProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-white/12 bg-[#070709]/90 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`}
    >
      <div className="overflow-hidden rounded-lg bg-[#f4f4f5] ring-1 ring-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)]">
        <iframe
          src={`https://www.credly.com/embedded_badge/${badgeId}`}
          width={150}
          height={270}
          title={`Credly verified badge: ${title}`}
          loading="lazy"
          className="block border-0"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    </div>
  );
}
