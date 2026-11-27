'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, PhoneCall, ArrowUp } from 'lucide-react';

export default function UtilityRail() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname?.startsWith('/admin')) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const items = [
    {
      label: 'WhatsApp concierge',
      href: 'https://wa.me/919876543210?text=Hello%20Pahadi%20Basera%2C%20I%20would%20like%20help%20planning%20a%20stay.',
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Contact us',
      href: '/contact',
      icon: PhoneCall,
      external: false,
    },
  ];

  return (
    <>
      {/* Desktop Right-Edge Utility Rail */}
      <nav
        aria-label="Quick utilities"
        className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-1 p-1.5 rounded-xl bg-[#fdfbf7]/92 backdrop-blur-md border border-[#1f1b16]/12 shadow-[0_8px_24px_rgba(31,27,22,0.08)]"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const inner = (
            <>
              <Icon className="w-4 h-4" strokeWidth={1.5} />
              <span className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-md bg-[#121513] text-[#f4f1ea] text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm">
                {item.label}
              </span>
            </>
          );

          const baseClass =
            'group relative w-9 h-9 rounded-lg flex items-center justify-center text-[#5e554a] hover:text-[#fdfbf7] hover:bg-[#1e5c45] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]';

          return item.external ? (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={baseClass}
            >
              {inner}
            </a>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className={baseClass}
            >
              {inner}
            </Link>
          );
        })}

        {/* Smoothly revealed Back-to-Top slot */}
        <div
          className={`overflow-hidden transition-[max-height,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showTop
              ? 'max-h-14 opacity-100 translate-y-0'
              : 'max-h-0 opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div className="h-px bg-[#1f1b16]/10 mx-1 my-1" />
          <button
            type="button"
            onClick={scrollToTop}
            tabIndex={showTop ? 0 : -1}
            aria-label="Back to top"
            className="group relative w-9 h-9 rounded-lg flex items-center justify-center text-[#5e554a] hover:text-[#fdfbf7] hover:bg-[#1f1b16] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
            <span className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-md bg-[#121513] text-[#f4f1ea] text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm">
              Back to top
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Back-to-Top Button with Smooth Reveal */}
      <button
        type="button"
        onClick={scrollToTop}
        tabIndex={showTop ? 0 : -1}
        aria-label="Back to top"
        className={`md:hidden fixed right-4 bottom-20 z-30 w-10 h-10 rounded-lg bg-[#fdfbf7]/95 backdrop-blur-md border border-[#1f1b16]/15 text-[#1f1b16] shadow-[0_6px_20px_rgba(31,27,22,0.12)] flex items-center justify-center active:scale-[0.97] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
          showTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
      </button>
    </>
  );
}
