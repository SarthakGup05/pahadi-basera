'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SearchBox from './Searchbox';

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[100svh] bg-[#121513] overflow-hidden flex flex-col justify-between">
      {/* Background Scene */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-himalayas.jpg"
          alt="Timber and stone Himalayan homestay cottage on a deodar pine ridge at dawn overlooking snow-dusted peaks"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        {/* Directional scrims for calm text contrast on the left and grounded search bar below */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#121513]/85 via-[#121513]/45 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/90 via-[#121513]/20 to-[#121513]/45 pointer-events-none" />
      </div>

      {/* Hero Copy & Actions */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-6 md:px-8 pt-28 md:pt-36 flex-1 flex flex-col justify-between pb-8 md:pb-12">
        <div className="max-w-xl animate-in fade-in slide-in-from-bottom-2 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <p className="font-mono text-xs tabular-nums text-[#f4f1ea]/75 mb-4">
            Himachal &amp; Uttarakhand · 1,450–2,680 m
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.025em] font-medium text-[#f4f1ea]">
            Timber and stone stays across the high Himalayas
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-7 font-normal text-[#f4f1ea]/80 max-w-lg">
            Verified mountain cottages, cedar chalets, and family-run homestays in Chopta, Jibhi, Manali, and Munsiyari.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#f4f1ea] hover:bg-[#e5dfd3] active:scale-[0.98] text-[#121513] text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <span>Explore stays</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/regions"
              className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#121513]/55 hover:bg-[#121513]/75 active:scale-[0.98] text-[#f4f1ea] border border-[#f4f1ea]/20 text-sm font-medium backdrop-blur-sm transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              Browse regions
            </Link>
          </div>
        </div>

        {/* Search & Ridge Conditions */}
        <div className="mt-12 lg:mt-16 w-full">
          <SearchBox />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
