'use client';

import { useEffect } from 'react';

/**
 * Lightweight, zero-dependency smooth wheel scroller for desktop fine-pointer devices.
 * Mobile / touch devices (`pointer: coarse`) exit immediately with zero listeners
 * so native compositor-thread momentum scrolling stays untouched.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hasFinePointer = window.matchMedia('(pointer: fine)');

    // Never intercept touch/mobile scrolling or when reduced motion is requested
    if (prefersReducedMotion.matches || !hasFinePointer.matches) {
      return;
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let isAnimating = false;

    const clampTarget = (y: number) => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(y, maxScroll));
    };

    const hasScrollableParent = (el: EventTarget | null): boolean => {
      let node = el instanceof HTMLElement ? el : null;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const canScroll =
          (overflowY === 'auto' || overflowY === 'scroll') &&
          node.scrollHeight > node.clientHeight;
        if (canScroll) return true;
        if (node.getAttribute('role') === 'dialog' || node.dataset.nativeScroll !== undefined) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const step = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        window.scrollTo({ top: targetY, behavior: 'instant' });
        currentY = targetY;
        isAnimating = false;
        rafId = null;
        return;
      }

      currentY += diff * 0.16;
      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = window.requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      // Allow browser zoom and horizontal trackpad gestures
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // Do not hijack nested scrollable modals, drawers, or select menus
      if (hasScrollableParent(e.target)) return;

      // Let precision trackpad micro-deltas pass through natively; smooth discrete wheel steps
      if (Math.abs(e.deltaY) < 28 && !isAnimating) return;

      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;

      targetY = clampTarget(targetY + delta);

      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      // Sync when scrollbar, keyboard, or anchor navigation moves the page
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return null;
}
