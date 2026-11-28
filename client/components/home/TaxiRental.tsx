'use client';

import React from 'react';
import Link from 'next/link';
import { Car, ShieldCheck, Compass, Star, ArrowUpRight } from 'lucide-react';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';
import { SectionPattern } from '@/components/ui/SectionPattern';

const FEATURES = [
  {
    icon: Compass,
    title: 'Native chauffeurs',
    desc: 'Local drivers who know every mountain switchback, weather shift, and village shortcut.',
  },
  {
    icon: ShieldCheck,
    title: 'Mountain-spec 4x4 fleet',
    desc: 'Regularly serviced AWD vehicles equipped for snow, wet tarmac, and high-altitude passes.',
  },
  {
    icon: Car,
    title: 'Transparent per-km billing',
    desc: 'Clear upfront quotes with no surprise driver allowances or hidden toll markups.',
  },
];

const TaxiRental = () => {
  return (
    <section
      id="transit-preview"
      className="relative overflow-hidden w-full py-14 md:py-20 bg-[#f7f4ee] border-b border-[#1f1b16]/8 font-sans"
    >
      <SectionPattern variant="contour" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Clean Vehicle Showcase */}
          <ScrollReveal className="lg:col-span-6 relative h-[360px] sm:h-[440px] w-full rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#121513] shadow-[0_12px_32px_rgba(31,27,22,0.08)]">
            <img
              src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop"
              alt="Mountain 4x4 transit vehicle"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/85 via-[#121513]/15 to-transparent pointer-events-none" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 z-10">
              <div>
                <p className="font-mono text-xs text-[#f4f1ea]/75 mb-1">
                  High-altitude ready
                </p>
                <h3 className="text-xl sm:text-2xl font-medium text-[#f4f1ea]">
                  Mahindra Thar 4x4 &amp; Hill SUVs
                </h3>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121513]/75 backdrop-blur-sm border border-[#f4f1ea]/15 text-xs font-medium text-[#f4f1ea] tabular-nums shrink-0">
                <Star className="w-3.5 h-3.5 fill-[#4cc38a] text-[#4cc38a]" strokeWidth={1.5} />
                <span>4.95</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Editorial Narrative */}
          <ScrollReveal delay={80} className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-2">
              Hill transit services
            </p>

            <h2 className="text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] font-medium text-[#1f1b16] mb-4">
              Seamless hill navigation
              <HeadingUnderline />
            </h2>

            <p className="text-[15px] text-[#5e554a] leading-7 mb-8 max-w-lg">
              Reserve reliable AWD and 4x4 vehicles driven by certified local
              chauffeurs from Dehradun, Chandigarh, Kathgodam, and Delhi right
              to your homestay gate.
            </p>

            <div className="space-y-5 mb-8 max-w-lg">
              {FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div key={i} className="flex items-start gap-3.5 group">
                    <div className="w-9 h-9 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/10 text-[#1e5c45] flex items-center justify-center shrink-0 group-hover:bg-[#1e5c45] group-hover:text-[#fdfbf7] transition-colors duration-150">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-[#1f1b16] mb-0.5">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-[#5e554a] leading-5">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#1e5c45] hover:bg-[#164634] active:scale-[0.98] text-[#fdfbf7] text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span>Request hill transfer</span>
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

export default TaxiRental;
