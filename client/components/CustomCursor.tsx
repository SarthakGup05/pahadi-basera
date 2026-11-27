'use client';

import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const dotScale = useRef(1);
  const targetScale = useRef(1);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isDesktopPointer = window.matchMedia(
      '(min-width: 1024px) and (hover: hover)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isDesktopPointer || reducedMotion) return;

    const dot = dotRef.current;
    if (!dot) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!dot.classList.contains('is-visible')) {
        dotPos.current.x = e.clientX;
        dotPos.current.y = e.clientY;
        dot.classList.add('is-visible');
      }
    };

    const handleMouseDown = () => {
      targetScale.current = 0.75;
    };

    const handleMouseUp = () => {
      targetScale.current = dot.classList.contains('is-hovered') ? 2.1 : 1;
    };

    const handleMouseLeave = () => {
      dot.classList.remove('is-visible');
    };

    const handleMouseEnter = () => {
      dot.classList.add('is-visible');
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isTextField =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      if (isTextField) {
        dot.classList.add('is-hidden-input');
        return;
      }

      dot.classList.remove('is-hidden-input');

      const isInteractive = Boolean(
        target.closest(
          'a, button, [role="button"], label[class*="cursor-pointer"], .cursor-pointer'
        )
      );

      if (isInteractive) {
        targetScale.current = 2.1;
        dot.classList.add('is-hovered');
      } else {
        targetScale.current = 1;
        dot.classList.remove('is-hovered');
      }
    };

    const tick = () => {
      const lerp = 0.24;
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * lerp;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * lerp;
      dotScale.current += (targetScale.current - dotScale.current) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%) scale(${dotScale.current})`;
      }

      animationFrameId.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    document.body.classList.add('custom-cursor-active');
    tick();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove('custom-cursor-active');
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .pb-cursor-dot {
              display: none !important;
            }

            @media (min-width: 1024px) and (hover: hover) {
              .custom-cursor-active,
              .custom-cursor-active a,
              .custom-cursor-active button,
              .custom-cursor-active [role="button"] {
                cursor: none !important;
              }

              .custom-cursor-active input,
              .custom-cursor-active textarea,
              .custom-cursor-active select {
                cursor: text !important;
              }

              .pb-cursor-dot {
                display: block !important;
              }
            }

            .pb-cursor-dot {
              opacity: 0;
              pointer-events: none !important;
              transition: opacity 0.18s ease, background-color 0.18s ease;
              will-change: transform, opacity;
            }

            .pb-cursor-dot.is-visible {
              opacity: 1;
            }

            .pb-cursor-dot.is-hidden-input {
              opacity: 0 !important;
            }

            .pb-cursor-dot.is-hovered {
              background-color: rgba(30, 92, 69, 0.35);
            }
          `,
        }}
      />

      <div
        ref={dotRef}
        aria-hidden="true"
        className="pb-cursor-dot fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#1e5c45] ring-1 ring-[#f4f1ea]/80 z-[99999] pointer-events-none"
      />
    </>
  );
};

export default CustomCursor;
