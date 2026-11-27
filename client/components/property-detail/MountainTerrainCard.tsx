'use client';

import React from 'react';
import { Compass, Thermometer, Car, CloudSun } from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface MountainTerrainCardProps {
  property: PropertyItem;
}

export default function MountainTerrainCard({ property }: MountainTerrainCardProps) {
  const altitude = property.altitude || 2200;

  return (
    <div className="bg-[#121513] text-[#f4f1ea] rounded-2xl p-6 md:p-8 border border-[#f4f1ea]/10 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#f4f1ea]/10">
        <div>
          <p className="font-mono text-xs text-[#8e8980] mb-1">
            Topography &amp; access
          </p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#f4f1ea] tracking-[-0.015em]">
            Ridge &amp; terrain notes
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a1e1b] border border-[#f4f1ea]/10 self-start sm:self-auto">
          <Compass className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.5} />
          <span className="font-mono text-xs tabular-nums text-[#f4f1ea]">
            {altitude.toLocaleString()} m AMSL
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-[#1a1e1b] border border-[#f4f1ea]/8 flex items-start gap-3">
          <Compass className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#8e8980] block">Elevation</span>
            <p className="text-sm font-medium text-[#f4f1ea] mt-0.5 tabular-nums">
              {altitude.toLocaleString()} meters
            </p>
            <p className="text-xs text-[#c2bdb3] mt-1 leading-5">
              {altitude > 2500
                ? 'High-altitude sub-alpine zone'
                : 'Mid-altitude Himalayan forest belt'}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#1a1e1b] border border-[#f4f1ea]/8 flex items-start gap-3">
          <Car className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#8e8980] block">Road access</span>
            <p className="text-sm font-medium text-[#f4f1ea] mt-0.5">
              All-weather motorable road
            </p>
            <p className="text-xs text-[#c2bdb3] mt-1 leading-5">
              Direct driveway parking for sedans, hatchbacks, and SUVs.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#1a1e1b] border border-[#f4f1ea]/8 flex items-start gap-3">
          <Thermometer className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#8e8980] block">Climate &amp; heating</span>
            <p className="text-sm font-medium text-[#f4f1ea] mt-0.5">
              Crisp summers, cold winters
            </p>
            <p className="text-xs text-[#c2bdb3] mt-1 leading-5">
              Wood-burning bukhari and bed warmers available on request.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#1a1e1b] border border-[#f4f1ea]/8 flex items-start gap-3">
          <CloudSun className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#8e8980] block">Best seasons</span>
            <p className="text-sm font-medium text-[#f4f1ea] mt-0.5">
              Year-round ridge access
            </p>
            <p className="text-xs text-[#c2bdb3] mt-1 leading-5">
              Clear mountain skies Oct–May; lush pine valley Jun–Sep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
