'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Utensils, Car, ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const FEATURES = [
  {
    id: 'verified',
    num: '01',
    tag: 'Verified havens',
    title: 'Inspected mountain homestays',
    description:
      'Every stone chalet and timber cottage is vetted in person for heating, clean spring water, and host reliability.',
    icon: ShieldCheck,
    href: '/properties',
  },
  {
    id: 'kitchen',
    num: '02',
    tag: 'Regional kitchens',
    title: 'Traditional Pahadi meals',
    description:
      'Seasonal, locally sourced recipes cooked fresh by resident hosts over wood-fired hearths.',
    icon: Utensils,
    href: '/packages',
  },
  {
    id: 'taxi',
    num: '03',
    tag: 'Hill transit',
    title: 'Mountain-ready transfers',
    description:
      'Point-to-point pickups across winding ridge roads with experienced local drivers and transparent fares.',
    icon: Car,
    href: '/#transit-preview',
  },
];

const FeaturesBadges = () => {
  return (
    <section className="w-full bg-[#f7f4ee] py-12 md:py-16 border-b border-[#1f1b16]/8 font-sans">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.id} delay={idx * 65}>
                <Link
                  href={item.href}
                  className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-[#fdfbf7] border border-[#1f1b16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_8px_24px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs tabular-nums text-[#7b7266]">
                      {item.num} · {item.tag}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/8 flex items-center justify-center text-[#1e5c45] group-hover:bg-[#1e5c45] group-hover:text-[#fdfbf7] transition-colors duration-150">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3 className="text-lg font-medium text-[#1f1b16] tracking-[-0.01em] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5e554a] leading-6">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1f1b16]/8 flex items-center justify-between text-xs font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors duration-150">
                  <span>Explore</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesBadges;
