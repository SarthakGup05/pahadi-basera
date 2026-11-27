'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Banner from '@/components/ui/Banner';
import { regionsList } from '@/lib/regionsData';
import { ArrowRight, Sun, ThermometerSnowflake, Home, ArrowLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RegionsHubPage() {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('all');

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Regions', isCurrent: true }
  ];

  const visibleRegions =
    selectedRegionId === 'all'
      ? regionsList
      : regionsList.filter((r) => r.id === selectedRegionId);

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-24 font-sans text-[#1f1b16] selection:bg-[#1e5c45]/15 selection:text-[#1e5c45]">
      {/* Banner Header */}
      <Banner
        title="Himalayan Regions"
        subtitle="Explore the high-elevation valleys and quiet sanctuaries across Kumaon and Garhwal. Each region pairs ancient stone trails with locally hosted stays."
        badge="Alpine exploration"
        bgImage="/images/hero-himalayas.jpg"
        height="md"
        overlayOpacity="dark"
        breadcrumbItems={breadcrumbs}
      >
        <Button
          asChild
          variant="outline"
          className="rounded-[10px] bg-[#fdfbf7]/10 hover:bg-[#fdfbf7]/20 text-[#fdfbf7] border border-[#fdfbf7]/25 px-5 h-10 text-sm font-medium transition-colors duration-150 pointer-events-auto"
        >
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to home</span>
          </Link>
        </Button>
      </Banner>

      {/* Regions Catalog */}
      <div className="max-w-[1250px] mx-auto px-4 sm:px-6 mt-12">
        {/* Section Header & Quick Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1f1b16]/10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-medium text-[#1e5c45] block">
              Uttarakhand valleys
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#1f1b16] tracking-[-0.02em] leading-[1.15]">
              High-elevation sanctuaries
            </h2>
            <p className="text-sm sm:text-base text-[#5e554a] leading-relaxed">
              Four distinct mountain valleys defined by stone trails, cedar forests, organic tea gardens, and clear night skies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedRegionId('all')}
              className={`px-3.5 h-9 rounded-[8px] text-xs font-medium transition-colors duration-150 cursor-pointer border ${
                selectedRegionId === 'all'
                  ? 'bg-[#1f1b16] text-[#fdfbf7] border-[#1f1b16]'
                  : 'bg-[#fdfbf7] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25 hover:text-[#1f1b16]'
              }`}
            >
              All valleys ({regionsList.length})
            </button>
            {regionsList.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRegionId(r.id)}
                className={`px-3.5 h-9 rounded-[8px] text-xs font-medium transition-colors duration-150 cursor-pointer border ${
                  selectedRegionId === r.id
                    ? 'bg-[#1e5c45] text-[#fdfbf7] border-[#1e5c45]'
                    : 'bg-[#fdfbf7] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25 hover:text-[#1f1b16]'
                }`}
              >
                {r.title}
              </button>
            ))}
          </div>
        </div>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          {visibleRegions.map((region) => (
            <Link
              key={region.id}
              href={`/regions/${region.id}`}
              className="group flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 overflow-hidden shadow-[0_2px_8px_rgba(31,27,22,0.04)] hover:border-[#1f1b16]/25 transition-colors duration-200 cursor-pointer text-left"
            >
              {/* Region Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#efe9df]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f1b16]/80 via-[#1f1b16]/20 to-transparent z-10" />
                <img
                  src={region.bannerImage || '/images/hero-himalayas.jpg'}
                  alt={`${region.title} Himalayan valley`}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = 'true';
                      img.src = '/images/hero-himalayas.jpg';
                    }
                  }}
                  className="w-full h-full object-cover"
                />

                {/* Top Meta Tags */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
                  <span className="px-2.5 py-1 bg-[#fdfbf7]/95 text-[#1f1b16] font-mono text-xs font-medium rounded-md border border-[#1f1b16]/10 tabular-nums">
                    {region.elevation}
                  </span>
                  <span className="px-2.5 py-1 bg-[#1f1b16]/75 text-[#fdfbf7] text-xs font-medium rounded-md flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {region.featuredStayIds.length} {region.featuredStayIds.length === 1 ? 'stay' : 'stays'}
                  </span>
                </div>

                {/* Regional Title */}
                <div className="absolute bottom-5 left-5 right-5 z-20">
                  <span className="font-mono text-xs text-[#fdfbf7]/80 block mb-1">
                    Region {region.num}
                  </span>
                  <h3 className="text-[#fdfbf7] font-medium text-2xl sm:text-[28px] leading-tight tracking-[-0.01em]">
                    {region.title}
                  </h3>
                  <p className="text-xs text-[#fdfbf7]/80 mt-0.5">
                    {region.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Contents */}
              <div className="p-6 flex flex-col flex-1 gap-5">
                <p className="text-[#5e554a] text-sm leading-relaxed">
                  {region.description}
                </p>

                {/* Climate & Season Grid */}
                <div className="grid grid-cols-2 gap-4 border-y border-[#1f1b16]/8 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                      <Sun className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#7b7266]">Best season</span>
                      <span className="text-sm font-medium text-[#1f1b16] leading-tight">{region.bestTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                      <ThermometerSnowflake className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#7b7266]">Winter climate</span>
                      <span className="text-sm font-medium text-[#1f1b16] leading-tight tabular-nums">{region.temperature.winter}</span>
                    </div>
                  </div>
                </div>

                {/* Notable Sights */}
                <div className="space-y-2">
                  <span className="block text-xs text-[#7b7266]">Notable sights</span>
                  <div className="space-y-1.5">
                    {region.hiddenGems.slice(0, 2).map((gem, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-[#1f1b16]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1e5c45] shrink-0" />
                        <span>{gem.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer & Action */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#1f1b16]/8">
                  <span className="text-xs text-[#7b7266] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#5e554a]" strokeWidth={1.5} />
                    {region.closestHub.name}
                  </span>

                  <span className="inline-flex items-center gap-1.5 bg-[#1e5c45] group-hover:bg-[#174836] text-[#fdfbf7] rounded-[10px] px-4 h-10 text-sm font-medium transition-colors duration-150">
                    <span>Explore valley</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
