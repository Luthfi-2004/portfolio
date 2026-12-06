'use client';

import { useEffect } from 'react';

export default function ContentProtection() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'IMG' || target.tagName === 'CANVAS')) {
        e.preventDefault();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block F12
      if (e.key === 'F12') {
        e.preventDefault();
        return;
      }

      // Block DevTools shortcuts: Ctrl/Cmd + Shift + I / J / C, or Cmd + Option + I / J / C
      if (ctrlOrMeta && (e.shiftKey || e.altKey) && (key === 'i' || key === 'j' || key === 'c')) {
        e.preventDefault();
        return;
      }

      // Block View Source (Ctrl/Cmd + U) and Save Page (Ctrl/Cmd + S)
      if (ctrlOrMeta && (key === 'u' || key === 's')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return null;
}
