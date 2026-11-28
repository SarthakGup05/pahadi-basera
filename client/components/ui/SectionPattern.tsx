import React, { useId } from 'react';

interface SectionPatternProps {
  variant?: 'waves' | 'contour' | 'ridge';
  className?: string;
}

/**
 * Barely-there organic SVG background patterns tuned to Pahadi Basera's
 * warm paper and mountain contour aesthetic.
 */
export function SectionPattern({
  variant = 'waves',
  className = '',
}: SectionPatternProps) {
  const wavePatternId = useId();
  if (variant === 'contour') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${className}`}
      >
        <svg
          className="w-full h-full text-[#1f1b16] opacity-[0.045]"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 440 C 220 340, 440 520, 740 410 C 1020 310, 1240 460, 1500 360"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 485 C 240 385, 460 565, 760 455 C 1040 355, 1260 505, 1500 405"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <path
            d="M-60 395 C 200 295, 420 475, 720 365 C 1000 265, 1220 415, 1500 315"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <path
            d="M-60 190 C 260 110, 520 250, 820 150 C 1100 60, 1280 200, 1500 120"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M-60 230 C 280 150, 540 290, 840 190 C 1120 100, 1300 240, 1500 160"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="4 6"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'ridge') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${className}`}
      >
        <svg
          className="w-full h-full text-[#1e5c45] opacity-[0.045]"
          viewBox="0 0 1440 560"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 420 Q 180 350 360 400 T 720 380 T 1080 410 T 1440 370"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M0 455 Q 180 385 360 435 T 720 415 T 1080 445 T 1440 405"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M0 490 Q 180 420 360 470 T 720 450 T 1080 480 T 1440 440"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="5 7"
          />
          <path
            d="M0 140 Q 240 90 480 135 T 960 115 T 1440 145"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </svg>
      </div>
    );
  }

  // Default: 'waves' — subtle repeating SVG wave tile
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden z-0 ${className}`}
    >
      <svg className="w-full h-full text-[#1f1b16] opacity-[0.038]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={wavePatternId}
            width="160"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 24 Q 40 8 80 24 T 160 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M0 40 Q 40 24 80 40 T 160 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="3 5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${wavePatternId})`} />
      </svg>
    </div>
  );
}
