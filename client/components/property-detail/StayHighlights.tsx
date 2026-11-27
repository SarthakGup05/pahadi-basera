'use client';

import React from 'react';
import { Mountain, Flame, Car, Wifi } from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface StayHighlightsProps {
  property: PropertyItem;
}

export default function StayHighlights({ property }: StayHighlightsProps) {
  const highlights = [
    {
      icon: Mountain,
      title: 'Open Himalayan vistas',
      description: 'Unobstructed valley and ridge views from the private verandah and living area.',
    },
    {
      icon: Flame,
      title: 'Wood-burning bukhari',
      description: 'Traditional cast-iron stove heating to keep interiors warm through winter nights.',
    },
    {
      icon: Car,
      title: 'Drive-in road access',
      description: 'All-weather mountain road access with private on-site parking.',
    },
    {
      icon: Wifi,
      title: 'Reliable workation WiFi',
      description: `High-speed connectivity hosted by ${property.hostName || 'your local host'}.`,
    },
  ];

  return (
    <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 text-left">
      <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em] mb-5">
        What makes this stay stand out
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-start gap-3 p-4 rounded-xl bg-[#f7f4ee] border border-[#1f1b16]/8"
            >
              <div className="w-9 h-9 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/10 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-medium text-[#1f1b16] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5e554a] leading-5">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
