'use client';

import React from 'react';
import { 
  Compass, 
  Thermometer, 
  Navigation, 
  CloudSun, 
  ShieldAlert,
  Car
} from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface MountainTerrainCardProps {
  property: PropertyItem;
}

export default function MountainTerrainCard({ property }: MountainTerrainCardProps) {
  const altitude = property.altitude || 2200;

  return (
    <div className="bg-gradient-to-br from-stone-900 to-zinc-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl text-left relative overflow-hidden">
      
      {/* Decorative mountain contours backdrop */}
      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-10 translate-y-10">
        <Compass className="w-64 h-64 text-white" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 block mb-1">
              Topography & Mountain Log
            </span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Himalayan Terrain Context
            </h3>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <Compass className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-white">{altitude.toLocaleString()}m AMSL</span>
          </div>
        </div>

        {/* 4 Feature Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* 1. Altitude Gauge */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Elevation Index
              </span>
              <p className="text-sm font-bold text-white mt-0.5">
                {altitude.toLocaleString()} meters
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                {altitude > 2500 ? 'High-altitude sub-alpine zone' : 'Mild Himalayan mid-altitude sanctuary'}
              </p>
            </div>
          </div>

          {/* 2. Road Connectivity */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Drive-In Access
              </span>
              <p className="text-sm font-bold text-white mt-0.5">
                All-weather vehicle road
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Direct driveway parking suitable for sedans, hatchbacks, and SUVs.
              </p>
            </div>
          </div>

          {/* 3. Climate & Winter Guide */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Thermometer className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Seasonal Climate
              </span>
              <p className="text-sm font-bold text-white mt-0.5">
                Cool summers & frosty winters
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Bukhari wood heating and electric bed warmers provided throughout.
              </p>
            </div>
          </div>

          {/* 4. Connectivity Advice */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Arrival Guide
              </span>
              <p className="text-sm font-bold text-white mt-0.5">
                {property.location.split(',')[0]} Region
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Host shares exact GPS coordinates and WhatsApp live guide upon booking.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
