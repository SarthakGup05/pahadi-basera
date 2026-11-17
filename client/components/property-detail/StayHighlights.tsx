'use client';

import React from 'react';
import { 
  Mountain, 
  Flame, 
  Car, 
  Wifi, 
  ShieldCheck, 
  Award,
  Sparkles,
  TreePine
} from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface StayHighlightsProps {
  property: PropertyItem;
}

export default function StayHighlights({ property }: StayHighlightsProps) {
  const highlights = [
    {
      icon: <Mountain className="w-5 h-5 text-emerald-600" />,
      title: 'Panoramic Himalayan Vistas',
      description: 'Unobstructed mountain valley views from the private balcony and living area.'
    },
    {
      icon: <Flame className="w-5 h-5 text-amber-600" />,
      title: 'Traditional Bukhari & Fireplace',
      description: 'Cozy, authentic wood-stove heating keeping the chalet warm even in sub-zero winters.'
    },
    {
      icon: <Car className="w-5 h-5 text-sky-600" />,
      title: 'Drive-in Road Accessibility',
      description: 'Direct vehicle access with private on-premises parking for all car types.'
    },
    {
      icon: <Wifi className="w-5 h-5 text-emerald-600" />,
      title: 'Starlink High-Speed WiFi',
      description: 'Seamless 80+ Mbps connectivity ready for remote mountain workations.'
    },
    {
      icon: <Award className="w-5 h-5 text-amber-500" />,
      title: 'Experienced Mountain Host',
      description: `${property.hostName || 'Local host'} has 100% 5-star ratings for guest communication.`
    }
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs text-left">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-4 h-4 text-emerald-600" />
        <h3 className="text-lg font-bold text-gray-900 tracking-tight uppercase tracking-wider text-xs">
          Stay Highlights
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {highlights.slice(0, 4).map((item, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
              {item.icon}
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-0.5">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
