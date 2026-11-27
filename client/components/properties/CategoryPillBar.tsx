'use client';

import React, { useRef } from 'react';
import {
  Mountain,
  Trees,
  Flame,
  Car,
  Wifi,
  Dog,
  Moon,
  Coffee,
  ChevronLeft,
  ChevronRight,
  Compass,
} from 'lucide-react';

export interface CategoryItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  tag?: string;
}

export const MOUNTAIN_CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All stays', icon: <Compass className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'forest', label: 'Forest chalets', icon: <Trees className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'snow', label: 'Snow peaks', icon: <Mountain className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'bukhari', label: 'Bukhari & fire', icon: <Flame className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'drivein', label: '4x4 drive-in', icon: <Car className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'workation', label: 'Workation WiFi', icon: <Wifi className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'pets', label: 'Pet friendly', icon: <Dog className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'orchard', label: 'Apple orchards', icon: <Coffee className="w-4 h-4" strokeWidth={1.5} /> },
  { id: 'offgrid', label: 'Stargazing peaks', icon: <Moon className="w-4 h-4" strokeWidth={1.5} /> },
];

interface CategoryPillBarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export default function CategoryPillBar({
  selectedCategory,
  onSelectCategory,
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
        <button
          type="button"
          onClick={() => scroll('left')}
          className="hidden sm:flex w-8 h-8 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] items-center justify-center text-[#5e554a] hover:text-[#1f1b16] hover:bg-[#efe9df] transition-colors duration-150 shrink-0 cursor-pointer"
          aria-label="Scroll categories left"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div
          ref={scrollRef}
          className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 px-0.5 scroll-smooth"
        >
          {MOUNTAIN_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer shrink-0 border ${
                  isSelected
                    ? 'bg-[#1f1b16] text-[#fdfbf7] border-[#1f1b16]'
                    : 'bg-[#fdfbf7] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25 hover:text-[#1f1b16]'
                }`}
              >
                <span className={isSelected ? 'text-[#fdfbf7]' : 'text-[#7b7266]'}>
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scroll('right')}
          className="hidden sm:flex w-8 h-8 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] items-center justify-center text-[#5e554a] hover:text-[#1f1b16] hover:bg-[#efe9df] transition-colors duration-150 shrink-0 cursor-pointer"
          aria-label="Scroll categories right"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
