'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { profile } from '@/data/portfolio';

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
  focalY = 0.18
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

  // Subtle dark-ice vignette at the bottom edge so the portrait blends naturally with the obsidian pass.
  const vignette = ctx.createLinearGradient(0, y + h * 0.65, 0, y + h);
  vignette.addColorStop(0, 'rgba(5, 8, 20, 0)');
  vignette.addColorStop(1, 'rgba(5, 8, 20, 0.35)');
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

  // Deep obsidian-slate base harmonized with the GradientASCII cobalt/ice horizon.
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0d1324');
  bg.addColorStop(0.45, '#090b12');
  bg.addColorStop(1, '#050508');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle ice-blue metallic diagonal sheen.
  const streak = ctx.createLinearGradient(0, 0, w, h * 0.72);
  streak.addColorStop(0, 'rgba(165, 216, 255, 0.14)');
  streak.addColorStop(0.42, 'rgba(56, 189, 248, 0.04)');
  streak.addColorStop(1, 'rgba(30, 63, 216, 0.08)');
  ctx.fillStyle = streak;
  ctx.fillRect(0, 0, w, h);

  // Outer silver-ice technical frame.
  drawRoundedRect(ctx, 28, 28, w - 56, h - 56, 26);
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.34)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner hairline accent.
  drawRoundedRect(ctx, 44, 44, w - 88, h - 88, 18);
  ctx.strokeStyle = 'rgba(246, 248, 255, 0.09)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Header bar.
  ctx.fillStyle = '#a5d8ff';
  ctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('PORTFOLIO PASS // 2026', 68, 178);

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('LRN.', w - 68, 178);
  ctx.textAlign = 'left';

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 206);
  ctx.lineTo(w - 68, 206);
  ctx.stroke();

  // Profile portrait frame (or monogram fallback).
  const photoX = 68;
  const photoY = 228;
  const photoW = 192;
  const photoH = 236;

  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 18);
  ctx.fillStyle = '#0f172a';
  ctx.fill();

  if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
    drawCoverImage(ctx, avatarImg, photoX, photoY, photoW, photoH, 18, 0.16);
  } else {
    const cx = photoX + photoW / 2;
    const cy = photoY + photoH / 2;
    ctx.strokeStyle = 'rgba(165, 216, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f6f8ff';
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LRN', cx, cy + 10);
    ctx.textAlign = 'left';
  }

  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 18);
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.48)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const metaX = photoX + photoW + 28;
  ctx.fillStyle = '#a5d8ff';
  ctx.font = '600 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('CLASSIFICATION', metaX, 266);

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '700 23px system-ui, -apple-system, sans-serif';
  ctx.fillText('INDUSTRIAL', metaX, 300);
  ctx.fillText('ENGINEERING', metaX, 330);

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '500 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('ID: LRN-CV-2026', metaX, 372);
  ctx.fillText('KARAWANG, ID', metaX, 400);

  drawRoundedRect(ctx, metaX, 420, 220, 38, 8);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.3)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.fillStyle = '#e0f2fe';
  ctx.font = '600 15px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('VERIFIED PROFILE', metaX + 18, 444);

  // Main Name typography.
  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 54px system-ui, -apple-system, sans-serif';
  ctx.fillText('LUTHFI', 68, 536);
  ctx.fillText('RAFANANDA', 68, 598);

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '700 40px system-ui, -apple-system, sans-serif';
  ctx.fillText('NAUFAL', 68, 650);

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 680);
  ctx.lineTo(w - 68, 680);
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('AI & Computer Vision', 68, 722);
  ctx.fillStyle = '#a5d8ff';
  ctx.font = '500 21px system-ui, -apple-system, sans-serif';
  ctx.fillText('Full-Stack Engineer · Industrial Digitalizer', 68, 756);

  // Technical readout box.
  drawRoundedRect(ctx, 68, 788, w - 136, 86, 12);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '700 26px system-ui, -apple-system, sans-serif';
  ctx.fillText('70% ERROR REDUCED', 92, 826);
  ctx.fillStyle = '#a5d8ff';
  ctx.font = '500 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('QA AUTOMATION · MANUFACTURING TRACEABILITY', 92, 854);

  // Bottom badge.
  drawRoundedRect(ctx, 68, 898, w - 136, 68, 12);
  ctx.fillStyle = '#f6f8ff';
  ctx.fill();

  ctx.fillStyle = '#050814';
  ctx.font = '800 23px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('1ST TECHNOVISION 2025', w / 2, 940);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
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
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '600 19px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('VERIFIED ENGINEERING PROFILE', 68, 174);

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 36px system-ui, -apple-system, sans-serif';
  ctx.fillText('PROOF OF WORK &', 68, 230);
  ctx.fillText('CREDENTIALS', 68, 276);

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 306);
  ctx.lineTo(w - 68, 306);
  ctx.stroke();

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '600 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('CORE ENGINEERING STACK', 68, 352);

  const stack = ['Python', 'YOLO', 'OpenCV', 'Laravel', 'Next.js', 'Go'];
  const pillW = 182;
  const pillH = 54;
  stack.forEach((skill, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const px = 68 + col * (pillW + 18);
    const py = 376 + row * (pillH + 16);

    drawRoundedRect(ctx, px, py, pillW, pillH, 10);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(165, 216, 255, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#f6f8ff';
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(skill, px + pillW / 2, py + 35);
  });
  ctx.textAlign = 'left';

  const qrSize = 236;
  const qrX = (w - qrSize) / 2;
  const qrY = 556;
  drawRoundedRect(ctx, qrX - 18, qrY - 18, qrSize + 36, qrSize + 36, 16);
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

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.18)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 868);
  ctx.lineTo(w - 68, 868);
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('DRAG TO SWING · CLICK TO FLIP', w / 2, 916);

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '500 16px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('github.com/Luthfi-2004', w / 2, 952);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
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

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.lineTo(w, 18);
  ctx.moveTo(0, h - 18);
  ctx.lineTo(w, h - 18);
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '700 32px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textBaseline = 'middle';
  const phrase = 'LUTHFI RAFANANDA · INDUSTRIAL DIGITALIZER · ';
  const textWidth = ctx.measureText(phrase).width;
  for (let x = 0; x < w + textWidth; x += textWidth) {
    ctx.fillText(phrase, x, h / 2);
  }

  return canvas.toDataURL('image/png');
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
