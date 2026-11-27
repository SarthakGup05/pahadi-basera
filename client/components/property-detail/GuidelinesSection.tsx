'use client';

import React from 'react';
import { PropertyItem } from '@/lib/propertiesData';

interface GuidelinesSectionProps {
  property: PropertyItem;
}

export default function GuidelinesSection({ property }: GuidelinesSectionProps) {
  const items = [
    {
      title: 'Check-in & check-out',
      body: `Check-in from ${property.checkInTime || '2:00 PM'}. Check-out by ${property.checkOutTime || '11:00 AM'}.`,
    },
    {
      title: 'Arrival & self check-in',
      body: property.selfCheckIn || 'Caretaker meets guests on arrival.',
    },
    {
      title: 'Pets & smoking',
      body: `${property.petsAllowed ? 'Pets are welcome.' : 'Pets are not permitted.'} ${property.smokingPolicy || 'Designated outdoor smoking areas only.'}`,
    },
    {
      title: 'Cancellation tier',
      body: property.cancellationPolicy || 'Flexible 48-hour cancellation policy.',
    },
  ];

  return (
    <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 text-left">
      <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em] mb-5">
        House guidelines
      </h2>
      <div className="divide-y divide-[#1f1b16]/8">
        {items.map((item, idx) => (
          <div key={idx} className="py-4 first:pt-0 last:pb-0">
            <h3 className="text-sm font-medium text-[#1f1b16] mb-1">
              {item.title}
            </h3>
            <p className="text-sm text-[#5e554a] leading-6">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
