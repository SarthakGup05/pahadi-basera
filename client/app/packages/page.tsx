'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import PackageFilter from '@/components/packages/PackageFilter';
import PackageGrid from '@/components/packages/PackageGrid';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { HeadingUnderline } from '@/components/ui/ScrollReveal';

export default function PackagesPage() {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('Any');
  const [selectedGuests, setSelectedGuests] = useState(1);
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedVibe, setSelectedVibe] = useState('All');

  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    setIsFiltering(true);
    const timer = setTimeout(() => setIsFiltering(false), 250);
    return () => clearTimeout(timer);
  }, [selectedRegion, selectedDuration, selectedGuests, selectedDifficulty, selectedVibe]);

  const handleResetFilters = () => {
    setSelectedRegion('All');
    setSelectedDuration('Any');
    setSelectedGuests(1);
    setSelectedDifficulty('All');
    setSelectedVibe('All');
  };

  const hasActiveFilters =
    selectedRegion !== 'All' ||
    selectedDuration !== 'Any' ||
    selectedDifficulty !== 'All' ||
    selectedVibe !== 'All' ||
    selectedGuests > 1;

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-20 font-sans text-[#1f1b16] antialiased relative">
      {/* 1. Compact Editorial Header */}
      <section className="relative z-30 w-full bg-[#121513]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/hero-himalayas.jpg"
            alt="Himalayan mountain ridges and timber stay"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121513] via-[#121513]/70 to-[#121513]/50 pointer-events-none" />
        </div>

        <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-8 sm:pb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#f4f1ea]/75 hover:text-[#f4f1ea] mb-4 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to home</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.02em] font-medium text-[#f4f1ea]">
            Experiential journeys
          </h1>
          <HeadingUnderline tone="light" />
          <p className="mt-3 text-sm sm:text-base text-[#f4f1ea]/80 max-w-xl leading-relaxed">
            Wood-fired homestays, seasonal Pahadi meals, local trail guides, and mountain transfers bundled into one itinerary.
          </p>

          {/* Responsive Filter Bar */}
          <div className="mt-6">
            <PackageFilter
              selectedRegion={selectedRegion}
              setSelectedRegion={setSelectedRegion}
              selectedDuration={selectedDuration}
              setSelectedDuration={setSelectedDuration}
              selectedGuests={selectedGuests}
              setSelectedGuests={setSelectedGuests}
              selectedDifficulty={selectedDifficulty}
              setSelectedDifficulty={setSelectedDifficulty}
              selectedVibe={selectedVibe}
              setSelectedVibe={setSelectedVibe}
            />
          </div>
        </div>
      </section>

      {/* 2. Packages Grid Section */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 pt-10 md:pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
              All-inclusive itineraries
            </p>
            <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
              Curated Himalayan expeditions
            </h2>
            <HeadingUnderline />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] self-start sm:self-auto transition-colors duration-150 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#5e554a]" strokeWidth={1.5} />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        <div
          className={`transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFiltering ? 'opacity-60' : 'opacity-100'
          }`}
        >
          <PackageGrid
            region={selectedRegion}
            duration={selectedDuration}
            guests={selectedGuests}
            difficulty={selectedDifficulty}
            vibe={selectedVibe}
            onReset={handleResetFilters}
          />
        </div>
      </div>
    </div>
  );
}
