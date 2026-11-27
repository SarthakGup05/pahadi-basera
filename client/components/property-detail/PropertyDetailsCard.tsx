'use client';

import React from 'react';
import { Users, Bed, Bath } from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface PropertyDetailsCardProps {
  property: PropertyItem;
}

export default function PropertyDetailsCard({ property }: PropertyDetailsCardProps) {
  return (
    <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 text-left">
      <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em] mb-3">
        About this stay
      </h2>
      <p className="text-[15px] text-[#5e554a] leading-7 mb-5">
        {property.about || property.description}
      </p>

      {property.space && (
        <>
          <h3 className="text-sm font-medium text-[#1f1b16] mb-2">Living spaces</h3>
          <p className="text-sm text-[#5e554a] leading-6 mb-6">
            {property.space}
          </p>
        </>
      )}

      <div className="grid grid-cols-3 gap-3 border-t border-[#1f1b16]/8 pt-5">
        <div className="flex flex-col gap-1 bg-[#f7f4ee] border border-[#1f1b16]/8 rounded-xl p-4">
          <Users className="w-4 h-4 text-[#1e5c45] mb-1" strokeWidth={1.5} />
          <span className="text-xs text-[#7b7266]">Capacity</span>
          <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
            {property.maxGuests} guests
          </span>
        </div>
        <div className="flex flex-col gap-1 bg-[#f7f4ee] border border-[#1f1b16]/8 rounded-xl p-4">
          <Bed className="w-4 h-4 text-[#1e5c45] mb-1" strokeWidth={1.5} />
          <span className="text-xs text-[#7b7266]">Bedrooms</span>
          <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
            {property.bedrooms || 1} {(property.bedrooms || 1) === 1 ? 'bedroom' : 'bedrooms'}
          </span>
        </div>
        <div className="flex flex-col gap-1 bg-[#f7f4ee] border border-[#1f1b16]/8 rounded-xl p-4">
          <Bath className="w-4 h-4 text-[#1e5c45] mb-1" strokeWidth={1.5} />
          <span className="text-xs text-[#7b7266]">Bathrooms</span>
          <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
            {property.bathrooms || 1} {(property.bathrooms || 1) === 1 ? 'bath' : 'baths'}
          </span>
        </div>
      </div>
    </div>
  );
}
