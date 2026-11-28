'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';
import { SectionPattern } from '@/components/ui/SectionPattern';

const OurStory = () => {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden w-full py-14 md:py-20 bg-[#efe9df] border-b border-[#1f1b16]/8 font-sans"
    >
      <SectionPattern variant="waves" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Clean Two-Photo Composition */}
          <ScrollReveal className="lg:col-span-6 relative h-[380px] sm:h-[460px] w-full group">
            <div className="w-[88%] h-[84%] rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#fdfbf7] shadow-[0_12px_32px_rgba(31,27,22,0.08)]">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop"
                alt="Pahadi lifestyle and pine mountains"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute bottom-0 right-0 w-[56%] h-[52%] rounded-xl overflow-hidden border-4 border-[#efe9df] bg-[#fdfbf7] shadow-[0_12px_28px_rgba(18,21,19,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
              <img
                src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=800&auto=format&fit=crop"
                alt="Rustic mountain cottage"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>

          {/* Right: Editorial Narrative */}
          <ScrollReveal delay={80} className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-2">
              Est. 2020 · Born in the Himalayas
            </p>

            <h2 className="text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] font-medium text-[#1f1b16] mb-5">
              Reconnecting with the rhythm of the hills
              <HeadingUnderline />
            </h2>

            <div className="space-y-4 text-[15px] text-[#5e554a] leading-7 mb-8 max-w-xl">
              <p>
                <span className="text-[#1f1b16] font-medium">Pahadi Basera</span>{' '}
                was built around a simple idea: partner with local families to
                restore slate-roofed stone homestays and cedar cottages across
                quiet Himalayan ridges.
              </p>
              <p>
                Every stay pairs traditional architecture and wood-burning
                bukharis with warm linens, reliable hot water, and home-cooked
                regional kitchens.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#1f1b16]/10 mb-8 max-w-xl">
              <div>
                <span className="block text-2xl font-medium tabular-nums text-[#1f1b16]">
                  12+
                </span>
                <span className="block text-xs text-[#7b7266] mt-0.5">
                  Mountain regions
                </span>
              </div>
              <div className="border-l border-[#1f1b16]/10 pl-4">
                <span className="block text-2xl font-medium tabular-nums text-[#1f1b16]">
                  150+
                </span>
                <span className="block text-xs text-[#7b7266] mt-0.5">
                  Verified stays
                </span>
              </div>
              <div className="border-l border-[#1f1b16]/10 pl-4">
                <span className="inline-flex items-center gap-1.5 text-2xl font-medium tabular-nums text-[#1e5c45]">
                  4.95
                  <Star className="w-4 h-4 fill-[#1e5c45] text-[#1e5c45]" strokeWidth={1.5} />
                </span>
                <span className="block text-xs text-[#7b7266] mt-0.5">
                  Guest rating
                </span>
              </div>
            </div>

            <div>
              <Link
                href="/properties"
                className="group/btn inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#1e5c45] hover:bg-[#164634] active:scale-[0.98] text-[#fdfbf7] text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span>Explore Baseras</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
