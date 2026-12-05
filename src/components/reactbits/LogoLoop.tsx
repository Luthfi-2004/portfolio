'use client';

import React, { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './LogoLoop.css';

export type LogoItem =
  | {
      node: React.ReactNode;
      href?: string;
      title?: string;
      ariaLabel?: string;
      hoverColor?: string;
    }
  | {
      src: string;
      alt?: string;
      href?: string;
      title?: string;
      srcSet?: string;
      sizes?: string;
      width?: number;
      height?: number;
      hoverColor?: string;
    };

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  labels?: 'none' | 'inline' | 'below';
  draggable?: boolean;
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const toCssLength = (value?: number | string): string | undefined =>
  typeof value === 'number' ? `${value}px` : (value ?? undefined);

export const LogoLoop = memo<LogoLoopProps>(
  ({
    logos,
    speed = 65,
    direction = 'left',
    width = '100%',
    logoHeight = 26,
    gap = 44,
    pauseOnHover = true,
    hoverSpeed,
    fadeOut = true,
    fadeOutColor = '#050505',
    scaleOnHover = true,
    labels = 'inline',
    draggable = true,
    renderItem,
    ariaLabel = 'Technology stack',
    className,
    style,
  }) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [copies, setCopies] = useState(3);
    const vertical = direction === 'up' || direction === 'down';

    const configRef = useRef({
      speed,
      dirSign: (vertical ? direction === 'up' : direction !== 'right') ? 1 : -1,
      hoverValue: hoverSpeed !== undefined ? hoverSpeed : pauseOnHover ? 0 : undefined,
      vertical,
      draggable,
    });
    configRef.current = {
      speed,
      dirSign: (vertical ? direction === 'up' : direction !== 'right') ? 1 : -1,
      hoverValue: hoverSpeed !== undefined ? hoverSpeed : pauseOnHover ? 0 : undefined,
      vertical,
      draggable,
    };

    useIsomorphicLayoutEffect(() => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) return;

      const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      let reduced = Boolean(media?.matches);
      let period = 0;
      let offset = 0;
      let velocity = 0;
      let hovered = false;
      let focused = false;
      let visible = true;
      let raf = 0;
      let last = 0;
      let dragStart = 0;
      let dragOffset = 0;
      let dragging = false;
      let destroyed = false;

      const measure = () => {
        const lists = track.children;
        if (!lists.length) return;
        const firstRect = lists[0].getBoundingClientRect();
        const secondRect = lists[1]?.getBoundingClientRect();
        const span = secondRect
          ? configRef.current.vertical
            ? secondRect.top - firstRect.top
            : secondRect.left - firstRect.left
          : configRef.current.vertical
            ? firstRect.height
            : firstRect.width;
        period = Math.max(0, span);
        const viewport = configRef.current.vertical ? root.clientHeight : root.clientWidth;
        if (period > 0 && viewport > 0) {
          const needed = Math.max(3, Math.ceil(viewport / period) + 2);
          setCopies(prev => (prev === needed ? prev : needed));
        }
      };

      const render = () => {
        if (period <= 0) return;
        const t = -offset;
        track.style.transform = configRef.current.vertical
          ? `translate3d(0px, ${t.toFixed(2)}px, 0px)`
          : `translate3d(${t.toFixed(2)}px, 0px, 0px)`;
      };

      const frame = (now: number) => {
        raf = 0;
        if (destroyed || period <= 0) return;
        const dt = last ? clamp((now - last) / 1000, 0, 0.08) : 0;
        last = now;
        const cfg = configRef.current;
        const paused = focused || (hovered && cfg.hoverValue !== undefined);
        const target = reduced || dragging ? 0 : paused ? (cfg.hoverValue ?? 0) * cfg.dirSign : cfg.speed * cfg.dirSign;
        velocity += (target - velocity) * (1 - Math.exp(-dt / 0.2));
        if (Math.abs(velocity - target) < 0.05) velocity = target;
        if (!dragging) {
          offset = ((offset + velocity * dt) % period + period) % period;
        }
        render();
        if (visible && (!reduced || dragging || Math.abs(velocity) > 0.05)) {
          raf = requestAnimationFrame(frame);
        }
      };

      const wake = () => {
        if (raf || destroyed || !visible) return;
        last = 0;
        raf = requestAnimationFrame(frame);
      };

      const onEnter = () => {
        hovered = true;
        wake();
      };
      const onLeave = () => {
        hovered = false;
        wake();
      };
      const onFocusIn = () => {
        focused = true;
        wake();
      };
      const onFocusOut = (e: FocusEvent) => {
        if (root.contains(e.relatedTarget as Node | null)) return;
        focused = false;
        wake();
      };
      const onDown = (e: PointerEvent) => {
        if (!configRef.current.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
        dragging = true;
        dragStart = configRef.current.vertical ? e.clientY : e.clientX;
        dragOffset = offset;
        root.setAttribute('data-dragging', '');
        try {
          root.setPointerCapture(e.pointerId);
        } catch {}
        wake();
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging || period <= 0) return;
        const pos = configRef.current.vertical ? e.clientY : e.clientX;
        offset = ((dragOffset - (pos - dragStart)) % period + period) % period;
        render();
      };
      const onUp = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        root.removeAttribute('data-dragging');
        try {
          root.releasePointerCapture(e.pointerId);
        } catch {}
        wake();
      };
      const onMotionChange = () => {
        reduced = Boolean(media?.matches);
        wake();
      };

      const ro = new ResizeObserver(() => {
        measure();
        render();
        wake();
      });
      ro.observe(root);
      if (track.children[0]) ro.observe(track.children[0]);

      const io = new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting);
        if (visible) wake();
      });
      io.observe(root);

      root.addEventListener('pointerenter', onEnter);
      root.addEventListener('pointerleave', onLeave);
      root.addEventListener('focusin', onFocusIn);
      root.addEventListener('focusout', onFocusOut);
      root.addEventListener('pointerdown', onDown);
      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerup', onUp);
      root.addEventListener('pointercancel', onUp);
      media?.addEventListener?.('change', onMotionChange);

      measure();
      render();
      wake();

      return () => {
        destroyed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        root.removeEventListener('pointerenter', onEnter);
        root.removeEventListener('pointerleave', onLeave);
        root.removeEventListener('focusin', onFocusIn);
        root.removeEventListener('focusout', onFocusOut);
        root.removeEventListener('pointerdown', onDown);
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerup', onUp);
        root.removeEventListener('pointercancel', onUp);
        media?.removeEventListener?.('change', onMotionChange);
      };
    }, [logos.length, gap, logoHeight, vertical, copies]);

    const lists = useMemo(
      () =>
        Array.from({ length: copies }, (_, copyIndex) => {
          const isPrimary = copyIndex === 0;
          return (
            <ul className="logoloop__list" key={copyIndex} aria-hidden={isPrimary ? undefined : true}>
              {logos.map((item, itemIndex) => {
                const key = `${copyIndex}-${itemIndex}`;
                const isNode = 'node' in item;
                const visual = renderItem ? (
                  renderItem(item, key)
                ) : isNode ? (
                  <span className="logoloop__node" aria-hidden="true">
                    {item.node}
                  </span>
                ) : (
                  <img
                    src={item.src}
                    srcSet={item.srcSet}
                    sizes={item.sizes}
                    width={item.width}
                    height={item.height}
                    alt={item.alt ?? ''}
                    title={item.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                );
                const text = (labels === 'inline' || labels === 'below') && item.title ? item.title : null;
                return (
                  <li className="logoloop__item" key={key}>
                    <div className="logoloop__content">
                      {visual}
                      {text && <span className="logoloop__label">{text}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          );
        }),
      [copies, logos, renderItem, labels]
    );

    const containerStyle = {
      width: toCssLength(width) ?? '100%',
      '--logoloop-gap': `${gap}px`,
      '--logoloop-logoHeight': `${logoHeight}px`,
      ...style,
    } as React.CSSProperties;

    const rootClassName = [
      'logoloop',
      vertical ? 'logoloop--vertical' : 'logoloop--horizontal',
      scaleOnHover && 'logoloop--scale-hover',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        ref={rootRef}
        className={rootClassName}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
        data-draggable={draggable ? '' : undefined}
        data-labels={labels !== 'none' ? labels : undefined}
      >
        {fadeOut && !vertical && (
          <>
            <span
              className="logoloop__fade logoloop__fade--left"
              style={{ background: `linear-gradient(to right, ${fadeOutColor}, transparent)` }}
              aria-hidden="true"
            />
            <span
              className="logoloop__fade logoloop__fade--right"
              style={{ background: `linear-gradient(to left, ${fadeOutColor}, transparent)` }}
              aria-hidden="true"
            />
          </>
        )}
        <div className="logoloop__track" ref={trackRef}>
          {lists}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';
export default LogoLoop;
