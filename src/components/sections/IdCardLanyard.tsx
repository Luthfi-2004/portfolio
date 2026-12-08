'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { profile } from '@/data/hero';

const Lanyard = dynamic(() => import('@/components/reactbits/Lanyard'), {
  ssr: false,
  loading: () => null,
});

interface CardTextures {
  front: string;
  back: string;
  strap: string;
}

export interface IdCardLanyardProps {
  anchor?: 'left' | 'center' | 'right';
  size?: number;
  strapLength?: number;
  className?: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  focalY = 0.16
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxRatio = w / h;

  let drawW = w;
  let drawH = h;
  let offsetX = x;
  let offsetY = y;

  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
    offsetX = x - (drawW - w) / 2;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    offsetY = y - (drawH - h) * focalY;
  }

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.clip();
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  const vignette = ctx.createLinearGradient(0, y + h * 0.72, 0, y + h);
  vignette.addColorStop(0, 'rgba(5, 8, 20, 0)');
  vignette.addColorStop(1, 'rgba(5, 8, 20, 0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

function createFrontTexture(avatarImg: HTMLImageElement | null): string {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const w = canvas.width;
  const h = canvas.height;

  // Clean obsidian-slate card surface.
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0d1324');
  bg.addColorStop(0.5, '#090b12');
  bg.addColorStop(1, '#050508');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle metallic sheen.
  const streak = ctx.createLinearGradient(0, 0, w, h * 0.72);
  streak.addColorStop(0, 'rgba(165, 216, 255, 0.12)');
  streak.addColorStop(0.45, 'rgba(56, 189, 248, 0.03)');
  streak.addColorStop(1, 'rgba(30, 63, 216, 0.06)');
  ctx.fillStyle = streak;
  ctx.fillRect(0, 0, w, h);

  // Outer card frame.
  drawRoundedRect(ctx, 28, 28, w - 56, h - 56, 26);
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle header line.
  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('LRN.', 68, 168);

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('2026', w - 68, 168);
  ctx.textAlign = 'left';

  // Centered portrait photo.
  const photoW = 310;
  const photoH = 378;
  const photoX = (w - photoW) / 2;
  const photoY = 200;

  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 22);
  ctx.fillStyle = '#0f172a';
  ctx.fill();

  if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
    drawCoverImage(ctx, avatarImg, photoX, photoY, photoW, photoH, 22, 0.16);
  } else {
    const cx = w / 2;
    const cy = photoY + photoH / 2;
    ctx.strokeStyle = 'rgba(165, 216, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 68, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f6f8ff';
    ctx.font = '800 34px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LRN', cx, cy + 12);
  }

  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 22);
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.42)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Name & role.
  ctx.textAlign = 'center';

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 42px system-ui, -apple-system, sans-serif';
  ctx.fillText('Luthfi Rafananda', w / 2, 646);

  ctx.fillStyle = '#e4e4e7';
  ctx.font = '700 32px system-ui, -apple-system, sans-serif';
  ctx.fillText('Naufal', w / 2, 690);

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('AI & Full-Stack Engineer', w / 2, 738);

  // Clean 2-column info bar.
  ctx.textAlign = 'left';
  const boxY = 776;
  const boxH = 112;
  drawRoundedRect(ctx, 68, boxY, w - 136, boxH, 14);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Vertical divider inside info bar.
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.16)';
  ctx.beginPath();
  ctx.moveTo(w / 2, boxY + 20);
  ctx.lineTo(w / 2, boxY + boxH - 20);
  ctx.stroke();

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '600 14px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('FOCUS', 96, boxY + 42);
  ctx.fillText('LOCATION', w / 2 + 28, boxY + 42);

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('CV · ML · Web', 96, boxY + 78);
  ctx.fillText('Karawang, ID', w / 2 + 28, boxY + 78);

  // Footer handle.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#a1a1aa';
  ctx.font = '500 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('github.com/Luthfi-2004', w / 2, 946);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/jpeg', 0.88);
}

function createBackTexture(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const w = canvas.width;
  const h = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0d1324');
  bg.addColorStop(0.5, '#090b12');
  bg.addColorStop(1, '#050508');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  drawRoundedRect(ctx, 28, 28, w - 56, h - 56, 26);
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 32px system-ui, -apple-system, sans-serif';
  ctx.fillText('LRN.', w / 2, 236);

  // Clean centered QR code.
  const qrSize = 264;
  const qrX = (w - qrSize) / 2;
  const qrY = 360;
  drawRoundedRect(ctx, qrX - 22, qrY - 22, qrSize + 44, qrSize + 44, 18);
  ctx.fillStyle = '#f6f8ff';
  ctx.fill();

  const cells = 15;
  const cell = qrSize / cells;
  ctx.fillStyle = '#050814';
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const inTopLeft = r < 4 && c < 4;
      const inTopRight = r < 4 && c >= cells - 4;
      const inBottomLeft = r >= cells - 4 && c < 4;
      let fill = false;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r < 4 ? r : r - (cells - 4);
        const lc = c < 4 ? c : c - (cells - 4);
        fill = lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr === 1 && lc === 1) || (lr === 2 && lc === 2);
      } else {
        fill = (r * 7 + c * 13 + r * c) % 3 === 0 || (r + c) % 5 === 0;
      }
      if (fill) {
        ctx.fillRect(qrX + c * cell, qrY + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  ctx.fillStyle = '#e4e4e7';
  ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('github.com/Luthfi-2004', w / 2, 742);

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '500 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('luthfi.rafanandanaufal@gmail.com', w / 2, 784);

  ctx.textAlign = 'left';

  return canvas.toDataURL('image/jpeg', 0.88);
}

function createStrapTexture(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#0c1020';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.lineTo(w, 18);
  ctx.moveTo(0, h - 18);
  ctx.lineTo(w, h - 18);
  ctx.stroke();

  ctx.fillStyle = '#e4e4e7';
  ctx.font = '700 32px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textBaseline = 'middle';
  const phrase = 'LUTHFI RAFANANDA   ·   ';
  const textWidth = ctx.measureText(phrase).width;
  for (let x = 0; x < w + textWidth; x += textWidth) {
    ctx.fillText(phrase, x, h / 2);
  }

  return canvas.toDataURL('image/jpeg', 0.88);
}

export default function IdCardLanyard({
  anchor = 'right',
  size = 0.56,
  strapLength = 0.48,
  className = 'relative h-[520px] w-full md:h-[620px]',
}: IdCardLanyardProps) {
  const [textures, setTextures] = useState<CardTextures | null>(null);

  useEffect(() => {
    let cancelled = false;

    const buildTextures = (avatarImg: HTMLImageElement | null) => {
      if (cancelled) return;
      setTextures({
        front: createFrontTexture(avatarImg),
        back: createBackTexture(),
        strap: createStrapTexture(),
      });
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => buildTextures(img);
    img.onerror = () => buildTextures(null);
    img.src = profile.avatar;

    return () => {
      cancelled = true;
    };
  }, []);

  if (!textures) return null;

  return (
    <div className={className}>
      <Lanyard
        frontImage={textures.front}
        backImage={textures.back}
        strapImage={textures.strap}
        cardColor="#090b12"
        orientation="portrait"
        finish="metallic"
        metal="silver"
        strapColor="#0c1020"
        anchor={anchor}
        strapLength={strapLength}
        size={size}
        gravity={0.95}
        damping={0.28}
        elasticity={0.65}
        breeze={0.85}
        interactive
        intro
      />
    </div>
  );
}
