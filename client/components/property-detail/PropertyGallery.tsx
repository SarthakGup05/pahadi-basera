'use client';

import React from 'react';
import { Images } from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface PropertyGalleryProps {
  property: PropertyItem;
  galleryImages: string[];
  onPhotoClick: (idx: number) => void;
}

export default function PropertyGallery({
  property,
  galleryImages,
  onPhotoClick,
}: PropertyGalleryProps) {
  const images = galleryImages.filter(Boolean);
  const count = images.length;

  const getDesktopItemClass = (idx: number): string => {
    if (count === 1) return 'col-span-4 row-span-2';
    if (count === 2) return 'col-span-2 row-span-2';
    if (count === 3) {
      return idx === 0 ? 'col-span-2 row-span-2' : 'col-span-2 row-span-1';
    }
    if (count === 4) {
      if (idx === 0) return 'col-span-2 row-span-2';
      if (idx === 1) return 'col-span-2 row-span-1';
      return 'col-span-1 row-span-1';
    }
    // 5 or more images
    return idx === 0 ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1';
  };

  const desktopImages = images.slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 relative">
      {/* Adaptive Desktop Mosaic Grid (zero empty cells for 1–5+ images) */}
      <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2 h-[400px] lg:h-[440px] rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#efe9df] relative">
        {desktopImages.map((img, idx) => (
          <button
            type="button"
            key={`${img}-${idx}`}
            onClick={() => onPhotoClick(idx)}
            className={`${getDesktopItemClass(idx)} relative overflow-hidden cursor-pointer group text-left`}
          >
            <img
              src={img}
              alt={`${property.title} view ${idx + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#121513]/0 group-hover:bg-[#121513]/10 transition-colors duration-150 pointer-events-none" />
          </button>
        ))}

        {count > 0 && (
          <button
            type="button"
            onClick={() => onPhotoClick(0)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#fdfbf7]/95 hover:bg-[#fdfbf7] text-[#1f1b16] text-xs font-medium border border-[#1f1b16]/15 shadow-[0_2px_8px_rgba(18,21,19,0.12)] transition-colors duration-150 cursor-pointer z-20"
          >
            <Images className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
            <span>
              {count === 1 ? 'View photo' : `View all ${count} photos`}
            </span>
          </button>
        )}
      </div>

      {/* Mobile Swipeable Strip */}
      <div className="flex md:hidden gap-3 overflow-x-auto snap-x snap-mandatory rounded-xl h-[260px]">
        {images.map((img, idx) => (
          <button
            type="button"
            key={`${img}-mobile-${idx}`}
            onClick={() => onPhotoClick(idx)}
            className={`${
              count === 1 ? 'w-full' : 'w-[88%]'
            } shrink-0 snap-center relative overflow-hidden rounded-xl border border-[#1f1b16]/10 cursor-pointer text-left`}
          >
            <img
              src={img}
              alt={`${property.title} view ${idx + 1}`}
              className="w-full h-full object-cover"
            />
            {count > 1 && (
              <span className="absolute bottom-3 right-3 bg-[#121513]/75 text-[#f4f1ea] font-mono text-[11px] tabular-nums px-2.5 py-1 rounded-md">
                {idx + 1} / {count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
