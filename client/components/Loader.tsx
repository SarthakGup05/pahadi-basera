'use client';

import React, { useEffect, useState, useRef } from 'react';

const TARGET_ALTITUDE = 2680;

const Loader = () => {
  const [isExiting, setIsExiting] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const progressLineRef = useRef<HTMLDivElement>(null);
  const altitudeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.body.classList.remove('loader-active');
      document.body.classList.add('loader-complete');
      setIsHidden(true);
      return;
    }

    document.body.classList.add('loader-active');

    const duration = 1400;
    const startTime = performance.now();
    let animationFrameId: number;
    let exitTimer: number | undefined;
    let unmountTimer: number | undefined;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      if (progressLineRef.current) {
        progressLineRef.current.style.transform = `scaleX(${eased})`;
      }
      if (altitudeRef.current) {
        const currentAlt = Math.round(eased * TARGET_ALTITUDE);
        altitudeRef.current.textContent = currentAlt.toLocaleString('en-IN');
      }

      if (t < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        exitTimer = window.setTimeout(() => {
          setIsExiting(true);
          document.body.classList.remove('loader-active');
          document.body.classList.add('loader-complete');

          unmountTimer = window.setTimeout(() => {
            setIsHidden(true);
          }, 950);
        }, 180);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
      document.body.classList.remove('loader-active');
    };
  }, []);

  if (isHidden) return null;

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .loader-active {
              overflow: hidden !important;
              height: 100vh !important;
            }

            @keyframes pb-ridge-draw {
              0% {
                stroke-dashoffset: 320;
                opacity: 0.25;
              }
              100% {
                stroke-dashoffset: 0;
                opacity: 1;
              }
            }

            @keyframes pb-wordmark-rise {
              0% {
                opacity: 0;
                transform: translate3d(0, 14px, 0);
              }
              100% {
                opacity: 1;
                transform: translate3d(0, 0, 0);
              }
            }

            @keyframes pb-wave-drift {
              0% {
                transform: translate3d(0, 0, 0);
              }
              50% {
                transform: translate3d(-24px, 0, 0);
              }
              100% {
                transform: translate3d(0, 0, 0);
              }
            }

            @keyframes pb-page-settle {
              0% {
                opacity: 0;
                transform: translate3d(16px, 0, 0);
              }
              100% {
                opacity: 1;
                transform: translate3d(0, 0, 0);
              }
            }

            .pb-ridge-path {
              stroke-dasharray: 320;
              stroke-dashoffset: 320;
              animation: pb-ridge-draw 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }

            .pb-wordmark-in {
              opacity: 0;
              animation: pb-wordmark-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards;
            }

            .pb-meta-in {
              opacity: 0;
              animation: pb-wordmark-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.26s forwards;
            }

            .pb-wave-bg {
              animation: pb-wave-drift 4s ease-in-out infinite;
            }

            body.loader-active main,
            body.loader-active header,
            body.loader-active footer {
              opacity: 0 !important;
              transform: translate3d(16px, 0, 0);
            }

            body.loader-complete main,
            body.loader-complete header,
            body.loader-complete footer {
              animation: pb-page-settle 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
          `,
        }}
      />

      {/* Packed Layered Wave Curtains (Right-to-Left Sweep) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden"
      >
        {/* Back Wave Layer 3 (#1e5c45 deep pine accent edge) */}
        <div
          style={{ transitionDelay: isExiting ? '140ms' : '0ms' }}
          className={`absolute inset-0 bg-[#e3dacb] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isExiting ? '-translate-x-[115%]' : 'translate-x-0'
          }`}
        >
          <svg
            viewBox="0 0 120 1000"
            preserveAspectRatio="none"
            className="absolute top-0 -right-[95px] h-full w-24 text-[#e3dacb]"
            fill="currentColor"
          >
            <path d="M0,0 L40,0 C95,180 15,340 65,520 C110,690 20,840 70,1000 L0,1000 Z" />
          </svg>
        </div>

        {/* Middle Wave Layer 2 (#efe9df warm sand) */}
        <div
          style={{ transitionDelay: isExiting ? '70ms' : '0ms' }}
          className={`absolute inset-0 bg-[#efe9df] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isExiting ? '-translate-x-[115%]' : 'translate-x-0'
          }`}
        >
          <svg
            viewBox="0 0 120 1000"
            preserveAspectRatio="none"
            className="absolute top-0 -right-[95px] h-full w-24 text-[#efe9df]"
            fill="currentColor"
          >
            <path d="M0,0 L55,0 C15,190 105,360 45,540 C-5,710 95,850 40,1000 L0,1000 Z" />
          </svg>
        </div>

        {/* Front Primary Wave Curtain (#f7f4ee) */}
        <div
          className={`absolute inset-0 bg-[#f7f4ee] text-[#1f1b16] flex flex-col items-center justify-center px-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isExiting ? '-translate-x-[115%]' : 'translate-x-0 pointer-events-auto'
          }`}
        >
          {/* Trailing Curved Wave Edge on the Right */}
          <svg
            viewBox="0 0 120 1000"
            preserveAspectRatio="none"
            className="absolute top-0 -right-[95px] h-full w-24 text-[#f7f4ee]"
            fill="currentColor"
          >
            <path d="M0,0 L30,0 C90,210 10,390 75,580 C115,730 25,870 55,1000 L0,1000 Z" />
          </svg>

          {/* Subtle Horizontal Ridge Waves at Bottom of Screen */}
          <div className="absolute inset-x-0 bottom-0 h-44 overflow-hidden pointer-events-none opacity-65">
            <svg
              viewBox="0 0 1440 200"
              preserveAspectRatio="none"
              className="w-[115%] h-full pb-wave-bg"
              fill="none"
            >
              <path
                d="M0,120 C240,60 480,170 720,110 C960,50 1200,160 1440,100 L1440,200 L0,200 Z"
                fill="#efe9df"
              />
              <path
                d="M0,145 C300,95 540,185 840,135 C1080,95 1260,175 1440,130 L1440,200 L0,200 Z"
                fill="#e6dfd2"
              />
              <path
                d="M0,120 C240,60 480,170 720,110 C960,50 1200,160 1440,100"
                stroke="#1e5c45"
                strokeOpacity="0.18"
                strokeWidth="1.25"
              />
            </svg>
          </div>

          {/* Center Brand & Elevation Ascent */}
          <div className="relative z-10 w-full max-w-sm flex flex-col items-center text-center">
            <svg
              width="128"
              height="56"
              viewBox="0 0 128 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-6"
            >
              <path
                d="M8 48 L42 16 L66 36 L88 12 L120 48"
                stroke="#1f1b16"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pb-ridge-path"
              />
              <path
                d="M34 48 L56 26 L78 48"
                stroke="#1e5c45"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pb-ridge-path"
              />
              <line
                x1="4"
                y1="48"
                x2="124"
                y2="48"
                stroke="#1f1b16"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </svg>

            <h1 className="pb-wordmark-in text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1f1b16]">
              Pahadi Basera
            </h1>

            <p className="pb-meta-in text-xs text-[#5e554a] mt-1.5">
              Mountain homestays across Himachal &amp; Uttarakhand
            </p>

            <div className="pb-meta-in w-56 mt-8">
              <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[#7b7266] mb-2">
                <span>Elevation</span>
                <span className="text-[#1f1b16] font-medium">
                  <span ref={altitudeRef}>0</span> m
                </span>
              </div>

              <div className="w-full h-[2px] bg-[#1f1b16]/12 rounded-full overflow-hidden">
                <div
                  ref={progressLineRef}
                  className="w-full h-full bg-[#1e5c45] origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loader;
