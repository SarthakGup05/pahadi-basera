'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Calendar,
  Sliders,
  BookOpen,
  Home,
  ArrowUpRight,
} from 'lucide-react';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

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
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop',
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
    img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop',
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
    img: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=800&auto=format&fit=crop',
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
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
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
    img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
    href: '/contact',
    cta: 'Partner with us',
  },
];

const WhyPahadiBasera = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activePillar = PILLARS[activeTab];
  const ActiveIcon = activePillar.icon;

  return (
    <section
      id="experiences"
      className="w-full py-14 md:py-20 bg-[#efe9df] border-b border-[#1f1b16]/8 font-sans"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <ScrollReveal className="max-w-xl mb-8">
          <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
            The Basera standard
          </p>
          <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
            Built for unhurried mountain travel
          </h2>
          <HeadingUnderline />
          <p className="text-sm text-[#5e554a] mt-2 leading-6">
            Transparent pricing, fair local host partnerships, and verified mountain stays across Himachal and Uttarakhand.
          </p>
        </ScrollReveal>

        {/* Interactive Showcase */}
        <ScrollReveal delay={70} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Pillar Tabs */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-2 lg:pb-0">
            {PILLARS.map((pillar, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  onMouseEnter={() => setActiveTab(idx)}
                  className={`shrink-0 w-[220px] lg:w-full text-left px-4 py-3 rounded-xl border transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#fdfbf7] border-[#1f1b16]/15 shadow-[0_2px_8px_rgba(31,27,22,0.06)] text-[#1f1b16]'
                      : 'bg-transparent border-transparent text-[#5e554a] hover:bg-[#fdfbf7]/60 hover:text-[#1f1b16]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#1e5c45] text-[#fdfbf7]'
                        : 'bg-[#fdfbf7] border border-[#1f1b16]/10 text-[#7b7266]'
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <span className="text-sm font-medium truncate">
                    {pillar.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Pillar Card */}
          <div className="lg:col-span-8">
            <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 shadow-[0_8px_24px_rgba(31,27,22,0.05)]">
              <div
                key={activeTab}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center animate-in fade-in duration-300"
              >
                <div className="md:col-span-6 flex flex-col justify-between order-2 md:order-1">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/8 flex items-center justify-center text-[#1e5c45]">
                        <ActiveIcon className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <span className="text-xs font-medium text-[#5e554a] bg-[#f7f4ee] border border-[#1f1b16]/8 px-2.5 py-1 rounded-md">
                        {activePillar.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-medium text-[#1f1b16] leading-snug mb-3">
                      {activePillar.title}
                    </h3>

                    <p className="text-sm text-[#5e554a] leading-6 mb-6">
                      {activePillar.description}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={activePillar.href}
                      className="group/link inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium transition-colors duration-150"
                    >
                      <span>{activePillar.cta}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-6 w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#1f1b16]/10 bg-[#e5dfd3] order-1 md:order-2">
                  <img
                    src={activePillar.img}
                    alt={activePillar.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WhyPahadiBasera;
