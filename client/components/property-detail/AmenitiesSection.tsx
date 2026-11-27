'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface AmenitiesSectionProps {
  property: PropertyItem;
}

export default function AmenitiesSection({ property }: AmenitiesSectionProps) {
  return (
    <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 text-left">
      <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em] mb-5">
        What this stay offers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {property.amenities.map((amenity, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 text-sm text-[#1f1b16] bg-[#f7f4ee] border border-[#1f1b16]/8 rounded-xl px-4 py-3"
          >
            <Check className="w-4 h-4 text-[#1e5c45] shrink-0" strokeWidth={1.75} />
            <span>{amenity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
