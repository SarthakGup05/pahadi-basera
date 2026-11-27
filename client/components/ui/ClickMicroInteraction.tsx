'use client';

import React, { useEffect, useState } from 'react';

interface PulseItem {
  id: number;
  x: number;
  y: number;
  isDarkSurface: boolean;
}

function isDarkBackground(el: HTMLElement): boolean {
  const bg = window.getComputedStyle(el).backgroundColor;
  const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return false;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.2) return false;
  const r = parseInt(match[1], 10);
  const g = parseInt(match[2], 10);
  const b = parseInt(match[3], 10);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

export default function ClickMicroInteraction() {
  const [pulses, setPulses] = useState<PulseItem[]>([]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let nextId = 1;

    const spawnPulse = (x: number, y: number, target: HTMLElement) => {
      const id = nextId++;
      const isDarkSurface = isDarkBackground(target);
      setPulses((prev) => [...prev.slice(-5), { id, x, y, isDarkSurface }]);
      window.setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 420);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const el = (e.target as HTMLElement | null)?.closest(
        'button, [role="button"], a[class*="rounded-lg"], a[class*="rounded-xl"]'
      ) as HTMLElement | null;
      if (!el || el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') {
        return;
      }
      spawnPulse(e.clientX, e.clientY, el);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = (e.target as HTMLElement | null)?.closest(
        'button, [role="button"]'
      ) as HTMLElement | null;
      if (!el || el.hasAttribute('disabled')) return;
      const rect = el.getBoundingClientRect();
      spawnPulse(rect.left + rect.width / 2, rect.top + rect.height / 2, el);
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKeyDown, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (pulses.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {pulses.map((pulse) => (
        <span
          key={pulse.id}
          style={{
            left: `${pulse.x}px`,
            top: `${pulse.y}px`,
          }}
          className={`pb-click-pulse absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] ${
            pulse.isDarkSurface
              ? 'border-[#f4f1ea]/55'
              : 'border-[#1e5c45]/45'
          }`}
        />
      ))}
    </div>
  );
}
