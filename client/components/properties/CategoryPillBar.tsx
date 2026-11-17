'use client';

import React, { useRef } from 'react';
import { 
  Mountain, 
  Trees, 
  Flame, 
  Car, 
  Wifi, 
  Dog, 
  Sparkles, 
  Coffee,
  ChevronLeft,
  ChevronRight,
  Compass
} from 'lucide-react';

export interface CategoryItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  tag?: string;
}

export const MOUNTAIN_CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All Stays', icon: <Compass className="w-5 h-5" /> },
  { id: 'forest', label: 'Forest Chalets', icon: <Trees className="w-5 h-5" /> },
  { id: 'snow', label: 'Snow Peaks', icon: <Mountain className="w-5 h-5" /> },
  { id: 'bukhari', label: 'Bukhari & Fire', icon: <Flame className="w-5 h-5" /> },
  { id: 'drivein', label: '4x4 Drive-in', icon: <Car className="w-5 h-5" /> },
  { id: 'workation', label: 'Workation (WiFi)', icon: <Wifi className="w-5 h-5" /> },
  { id: 'pets', label: 'Pet Friendly', icon: <Dog className="w-5 h-5" /> },
  { id: 'orchard', label: 'Apple Orchards', icon: <Coffee className="w-5 h-5" /> },
  { id: 'offgrid', label: 'Stargazing Peaks', icon: <Sparkles className="w-5 h-5" /> },
];

interface CategoryPillBarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export default function CategoryPillBar({
  selectedCategory,
  onSelectCategory
}: CategoryPillBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -240 : 240;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex items-center gap-2">
        {/* Scroll Left Button */}
        <button
          type="button"
          onClick={() => scroll('left')}
          className="hidden sm:flex w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm items-center justify-center text-gray-600 hover:border-gray-900 transition-all shrink-0 hover:scale-105 active:scale-95"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Scrollable Categories Row */}
        <div 
          ref={scrollRef}
          className="flex items-center gap-3 overflow-x-auto scrollbar-none py-2 px-1 scroll-smooth"
        >
          {MOUNTAIN_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 border ${
                  isSelected
                    ? 'bg-zinc-900 text-white border-zinc-900 shadow-md scale-102'
                    : 'bg-white text-gray-600 border-gray-200/90 hover:border-gray-400 hover:bg-gray-50/80 shadow-2xs'
                }`}
              >
                <span className={isSelected ? 'text-emerald-400' : 'text-gray-500'}>
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scroll Right Button */}
        <button
          type="button"
          onClick={() => scroll('right')}
          className="hidden sm:flex w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm items-center justify-center text-gray-600 hover:border-gray-900 transition-all shrink-0 hover:scale-105 active:scale-95"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
