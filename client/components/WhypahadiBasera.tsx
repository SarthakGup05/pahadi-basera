'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Compass,
  Calendar,
  Sliders,
  BookOpen,
  Home,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';
import { SectionPattern } from '@/components/ui/SectionPattern';

const AUTO_ADVANCE_MS = 5000;

const PILLARS = [
  {
    id: 0,
    num: '01',
    shortTitle: 'Remote collections',
    title: 'Curated remote & off-beat stays',
    description:
      'Handpicked homestays tucked into quiet valleys, forest-edge hamlets, and high-altitude ridges that mainstream booking platforms overlook.',
    icon: Compass,
    badge: 'Exclusive stays',
    highlight: 'Verified mountain hamlets',
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
    href: '/properties',
    cta: 'Browse stays',
  },
  {
    id: 1,
    num: '02',
    shortTitle: 'Package tours',
    title: 'Complete itineraries & transfers',
    description:
      'Lodging, home-cooked regional meals, local trail guides, and hill transfers unified into a single booking.',
    icon: Calendar,
    badge: 'All-inclusive',
    highlight: 'End-to-end hill logistics',
    img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1000&auto=format&fit=crop',
    href: '/packages',
    cta: 'View packages',
  },
  {
    id: 2,
    num: '03',
    shortTitle: 'Itemised pricing',
    title: 'Transparent, itemised add-ons',
    description:
      'Select or remove kitchen access, native cooks, bukhari setups, or trekking guides with clear per-unit pricing and zero hidden fees.',
    icon: Sliders,
    badge: 'Zero hidden fees',
    highlight: '100% upfront breakdown',
    img: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=1000&auto=format&fit=crop',
    href: '/properties',
    cta: 'Explore quotes',
  },
  {
    id: 3,
    num: '04',
    shortTitle: 'Community journals',
    title: 'Field notes & trail blogs',
    description:
      'Read verified seasonal travel diaries, road condition updates, and ridge guides written by fellow Himalayan travelers.',
    icon: BookOpen,
    badge: 'Travel logs',
    highlight: 'Seasonal trail dispatches',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop',
    href: '/blog',
    cta: 'Read journals',
  },
  {
    id: 4,
    num: '05',
    shortTitle: 'Become a host',
    title: 'Fair local host partnerships',
    description:
      'Community-first tourism where local homeowners keep 90–92% of booking revenue with nominal platform fees and dedicated hospitality support.',
    icon: Home,
    badge: '8–10% commission',
    highlight: '90–92% revenue to hosts',
    img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop',
    href: '/contact',
    cta: 'Partner with us',
  },
];

const WhyPahadiBasera = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isAutoPlaying = !isHovered;

  const goToNext = useCallback(() => {
    setActiveTab((prev) => (prev + 1) % PILLARS.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveTab((prev) => (prev - 1 + PILLARS.length) % PILLARS.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveTab((prev) => (prev + 1) % PILLARS.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, activeTab]);

  const activePillar = PILLARS[activeTab];
  const ActiveIcon = activePillar.icon;

  return (
    <section
      id="experiences"
      className="relative overflow-hidden w-full py-14 md:py-20 bg-[#efe9df] border-b border-[#1f1b16]/8 font-sans"
    >
      <SectionPattern variant="contour" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <ScrollReveal className="max-w-2xl mb-8">
          <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
            The Basera standard
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
            Built for unhurried mountain travel
          </h2>
          <HeadingUnderline />
          <p className="text-sm sm:text-[15px] text-[#5e554a] mt-2.5 leading-6">
            Transparent pricing, fair local host partnerships, and verified mountain stays across Himachal and Uttarakhand.
          </p>
        </ScrollReveal>

        {/* Interactive Showcase */}
        <ScrollReveal
          delay={70}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Left: Pillar Tabs */}
          <div
            className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2.5 pb-2 lg:pb-0 justify-between"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {PILLARS.map((pillar, idx) => {
              const isSelected = activeTab === idx;
              const TabIcon = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  onMouseEnter={() => setActiveTab(idx)}
                  className={`relative overflow-hidden shrink-0 w-[236px] lg:w-full text-left px-4 py-3.5 lg:px-5 lg:py-4 rounded-xl border transition-[background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e5c45] ${
                    isSelected
                      ? 'bg-[#fdfbf7] border-[#1f1b16]/15 shadow-[0_4px_14px_rgba(31,27,22,0.06)] text-[#1f1b16]'
                      : 'bg-[#fdfbf7]/40 border-transparent text-[#5e554a] hover:bg-[#fdfbf7]/75 hover:text-[#1f1b16]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#1e5c45] text-[#fdfbf7]'
                          : 'bg-[#fdfbf7] border border-[#1f1b16]/10 text-[#7b7266]'
                      }`}
                    >
                      {pillar.num}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm lg:text-[15px] font-medium truncate">
                        {pillar.shortTitle}
                      </span>
                      <span className="hidden lg:block text-xs text-[#7b7266] truncate mt-0.5">
                        {pillar.badge}
                      </span>
                    </div>
                  </div>

                  <TabIcon
                    className={`w-4 h-4 shrink-0 transition-opacity duration-200 ${
                      isSelected ? 'text-[#1e5c45] opacity-100' : 'text-[#7b7266] opacity-0'
                    }`}
                    strokeWidth={1.5}
                  />

                  {isSelected && (
                    <span
                      key={`tab-progress-${activeTab}`}
                      style={{
                        animationPlayState: isAutoPlaying ? 'running' : 'paused',
                      }}
                      className="pb-progress-fill absolute bottom-0 left-0 right-0 h-[2px] bg-[#1e5c45]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Active Pillar Card */}
          <div
            className="lg:col-span-8 flex"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="w-full bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 lg:p-10 min-h-[420px] lg:min-h-[468px] shadow-[0_8px_28px_rgba(31,27,22,0.06)] flex flex-col justify-between">
              <div
                key={activeTab}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center my-auto pb-pillar-enter"
              >
                {/* Left Content */}
                <div className="md:col-span-6 flex flex-col justify-between order-2 md:order-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/8 flex items-center justify-center text-[#5e554a]">
                          <ActiveIcon className="w-4 h-4" strokeWidth={1.5} />
                        </div>
                        <span className="text-xs font-medium text-[#5e554a] bg-[#f7f4ee] border border-[#1f1b16]/8 px-2.5 py-1 rounded-md">
                          {activePillar.badge}
                        </span>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#7b7266]">
                        {activePillar.num} / 0{PILLARS.length}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-[28px] font-medium text-[#1f1b16] leading-[1.2] tracking-[-0.015em] mb-3.5">
                      {activePillar.title}
                    </h3>

                    <p className="text-[15px] text-[#5e554a] leading-7 mb-7">
                      {activePillar.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={activePillar.href}
                      className="group/link inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#1e5c45] hover:bg-[#164634] active:scale-[0.98] text-[#fdfbf7] text-sm font-medium transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e5c45]"
                    >
                      <span>{activePillar.cta}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>

                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={goToPrev}
                        aria-label="Previous pillar"
                        className="w-9 h-9 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] hover:bg-[#efe9df] active:scale-[0.97] text-[#5e554a] hover:text-[#1f1b16] flex items-center justify-center transition-[background-color,color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e5c45]"
                      >
                        <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={goToNext}
                        aria-label="Next pillar"
                        className="w-9 h-9 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] hover:bg-[#efe9df] active:scale-[0.97] text-[#5e554a] hover:text-[#1f1b16] flex items-center justify-center transition-[background-color,color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e5c45]"
                      >
                        <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Image */}
                <div className="md:col-span-6 w-full aspect-[4/3] md:aspect-[4/3.5] lg:min-h-[360px] rounded-xl overflow-hidden border border-[#1f1b16]/10 bg-[#e5dfd3] order-1 md:order-2 relative">
                  <img
                    src={activePillar.img}
                    alt={activePillar.title}
                    className="w-full h-full object-cover pb-ken-burns"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f1b16]/35 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/10 text-xs font-medium text-[#1f1b16] shadow-[0_2px_8px_rgba(31,27,22,0.08)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1e5c45]" />
                      {activePillar.highlight}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom step indicators */}
              <div className="flex items-center justify-center md:justify-start gap-1.5 mt-6 pt-4 border-t border-[#1f1b16]/8">
                {PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    aria-label={`Show ${pillar.shortTitle}`}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                      activeTab === idx
                        ? 'w-7 bg-[#1e5c45]'
                        : 'w-1.5 bg-[#1f1b16]/20 hover:bg-[#1f1b16]/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WhyPahadiBasera;
