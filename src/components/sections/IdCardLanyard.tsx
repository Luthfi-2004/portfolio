'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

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

function createFrontTexture(): string {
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

  // Geometric monogram emblem.
  const cx = 132;
  const cy = 310;
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 26px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LRN', cx, cy + 9);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '500 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('CLASSIFICATION', 222, 286);
  ctx.fillStyle = '#f6f8ff';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('INDUSTRIAL ENGINEERING', 222, 318);
  ctx.fillStyle = '#a1a1aa';
  ctx.font = '500 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('ID: LRN-CV-2026', 222, 350);

  // Main Name typography.
  ctx.fillStyle = '#f6f8ff';
  ctx.font = '800 56px system-ui, -apple-system, sans-serif';
  ctx.fillText('LUTHFI', 68, 488);
  ctx.fillText('RAFANANDA', 68, 554);

  ctx.fillStyle = '#a5d8ff';
  ctx.font = '700 44px system-ui, -apple-system, sans-serif';
  ctx.fillText('NAUFAL', 68, 612);

  ctx.strokeStyle = 'rgba(165, 216, 255, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 650);
  ctx.lineTo(w - 68, 650);
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('AI & Computer Vision', 68, 696);
  ctx.fillStyle = '#a5d8ff';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('Full-Stack Engineer · Industrial Digitalizer', 68, 732);

  // Technical readout box.
  drawRoundedRect(ctx, 68, 774, w - 136, 92, 12);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(165, 216, 255, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#f6f8ff';
  ctx.font = '700 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('70% ERROR REDUCED', 92, 816);
  ctx.fillStyle = '#a5d8ff';
  ctx.font = '500 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('QA AUTOMATION · MANUFACTURING TRACEABILITY', 92, 846);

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
    const id = requestAnimationFrame(() => {
      setTextures({
        front: createFrontTexture(),
        back: createBackTexture(),
        strap: createStrapTexture(),
      });
    });
    return () => cancelAnimationFrame(id);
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
