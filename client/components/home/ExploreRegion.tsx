'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';
import { SectionPattern } from '@/components/ui/SectionPattern';

const REGIONS = [
  {
    id: 'munsiyari',
    num: '01',
    altitude: '2,200 m',
    title: 'Munsiyari',
    subtitle: 'Sunset over the Panchachuli peaks',
    properties: 24,
    image: '/images/regions/munsiyari.jpg',
  },
  {
    id: 'chopta',
    num: '02',
    altitude: '2,680 m',
    title: 'Chopta',
    subtitle: 'Alpine meadows and Tungnath ridge',
    properties: 18,
    image: '/images/regions/chopta-card.jpg',
  },
  {
    id: 'auli',
    num: '03',
    altitude: '2,800 m',
    title: 'Auli',
    subtitle: 'Snow-draped oak forests and slopes',
    properties: 15,
    image: '/images/regions/auli.jpg',
  },
  {
    id: 'kausani',
    num: '04',
    altitude: '1,890 m',
    title: 'Kausani',
    subtitle: 'Wide Himalayan ridge panoramas',
    properties: 12,
    image: '/images/regions/kausani.jpg',
  },
];

const ExploreRegion = () => {
  return (
    <section
      id="regions"
      className="relative overflow-hidden w-full py-12 md:py-16 bg-[#f7f4ee] border-b border-[#1f1b16]/8 font-sans"
    >
      <SectionPattern variant="ridge" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
              Uttarakhand &amp; Himachal
            </p>
            <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
              Explore by region
            </h2>
            <HeadingUnderline />
          </div>

          <Link
            href="/regions"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] self-start sm:self-auto transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            <span>All regions</span>
            <ArrowRight className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
          </Link>
        </ScrollReveal>

        {/* 4-Column Region Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REGIONS.map((region, idx) => (
            <ScrollReveal key={region.id} delay={idx * 60}>
              <Link
                href={`/regions/${region.id}`}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-[#121513] border border-[#1f1b16]/12 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_12px_28px_rgba(18,21,19,0.16)] transition-shadow duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] block cursor-pointer"
              >
              <img
                src={region.image}
                alt={`${region.title} valley`}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallbackApplied) {
                    img.dataset.fallbackApplied = 'true';
                    img.src = '/images/hero-himalayas.jpg';
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                loading="lazy"
              />

              {/* Directional Dark Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/90 via-[#121513]/25 to-[#121513]/35 pointer-events-none" />

              {/* Top Metadata */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="font-mono text-xs tabular-nums text-[#f4f1ea]/80">
                  {region.num} · {region.altitude}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#f4f1ea]/85">
                  {region.properties} stays
                </span>
              </div>

              {/* Bottom Editorial Content */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl leading-tight font-medium text-[#f4f1ea]">
                    {region.title}
                  </h3>
                  <p className="text-xs text-[#f4f1ea]/80 leading-5 mt-1 line-clamp-2">
                    {region.subtitle}
                  </p>
                </div>

                <span className="w-9 h-9 rounded-lg bg-[#f4f1ea]/15 group-hover:bg-[#1e5c45] border border-[#f4f1ea]/20 text-[#f4f1ea] flex items-center justify-center shrink-0 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </span>
              </div>
            </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreRegion;
