'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Star, Heart } from 'lucide-react';
import { type PropertyItem } from '@/lib/propertiesData';

export const FALLBACK_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80';

export const SUPPLEMENTAL_GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
];

export function ensureGalleryImages(images: string[], seedKey = ''): string[] {
  const unique = Array.from(new Set(images.filter(Boolean)));
  if (unique.length === 0) {
    unique.push(FALLBACK_PROPERTY_IMAGE);
  }
  if (unique.length === 1) {
    const offset = seedKey
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % SUPPLEMENTAL_GALLERY_IMAGES.length;
    for (let i = 0; i < 3; i++) {
      const candidate =
        SUPPLEMENTAL_GALLERY_IMAGES[(offset + i) % SUPPLEMENTAL_GALLERY_IMAGES.length];
      if (!unique.includes(candidate)) {
        unique.push(candidate);
      }
    }
  }
  return unique.slice(0, 5);
}

export function mapApiProperty(p: Record<string, any>): PropertyItem {
  const imageList: string[] = Array.isArray(p.images)
    ? p.images
        .map((img: { url?: string } | string) =>
          typeof img === 'string' ? img : img?.url || ''
        )
        .filter(Boolean)
    : [];
  const primaryImage = imageList[0] || FALLBACK_PROPERTY_IMAGE;

  return {
    id: p.id,
    title: p.title,
    description: p.description || '',
    location: p.location || 'Himalayan Ridge',
    pricePerNight: p.basePrice || 0,
    rating: p.rating || '4.95',
    reviewsCount: p.reviews?.length || p.reviewsCount || 28,
    badge: p.isFeatured ? 'Featured' : 'Verified',
    image: primaryImage,
    images: imageList.length > 0 ? imageList : [primaryImage],
    altitude: p.altitude || 2200,
    maxGuests: p.maxGuests || 4,
    bedrooms: p.bedrooms || 2,
    bathrooms: p.bathrooms || 2,
    type: p.type || 'COTTAGE',
    isActive: p.isActive,
    isFeatured: p.isFeatured,
    isPopular: p.isPopular,
    amenities: p.amenities || ['Fireplace', 'Mountain View', 'WiFi'],
    services: p.services || [],
  };
}

interface PropertyCardProps {
  property: PropertyItem;
  isLiked: boolean;
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  rankLabel?: string;
}

const PropertyCard = ({
  property,
  isLiked,
  onToggleFavorite,
  rankLabel,
}: PropertyCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const gallery = useMemo(() => {
    const list = [
      ...(property.images || []),
      ...(property.image ? [property.image] : []),
    ].filter(Boolean);
    return ensureGalleryImages(list, property.id || property.title);
  }, [property.id, property.title, property.image, property.images]);

  const hasMultiple = gallery.length > 1;

  useEffect(() => {
    if (!isHovered || !hasMultiple) return;

    const initialTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % gallery.length);
    }, 450);

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % gallery.length);
    }, 1800);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isHovered, hasMultiple, gallery.length]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setActiveIndex(0);
  };

  return (
    <Link
      href={`/properties/${property.id}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className="group flex flex-col rounded-xl bg-[#fdfbf7] border border-[#1f1b16]/10 p-2.5 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_8px_24px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
    >
      <div className="w-full aspect-[4/3] rounded-lg overflow-hidden relative bg-[#efe9df]">
        {gallery.map((src, idx) => (
          <img
            key={`${property.id}-img-${idx}`}
            src={src}
            alt={`${property.title} — view ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
            loading={idx === 0 ? 'lazy' : 'eager'}
          />
        ))}

        {hasMultiple && (
          <div
            className={`absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#121513]/45 to-transparent pointer-events-none flex items-end justify-center pb-2 gap-1 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {gallery.map((_, idx) => (
              <span
                key={idx}
                className={`h-1 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  idx === activeIndex
                    ? 'w-3 bg-[#f4f1ea]'
                    : 'w-1 bg-[#f4f1ea]/45'
                }`}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={(e) => onToggleFavorite(e, property.id)}
          className="absolute top-2 right-2 z-10 w-8 h-8 rounded-lg bg-[#121513]/50 backdrop-blur-sm text-[#f4f1ea] flex items-center justify-center hover:bg-[#121513]/75 active:scale-[0.97] transition-colors duration-150 cursor-pointer border border-[#f4f1ea]/15"
          aria-label="Save to wishlist"
        >
          <Heart
            className={`w-4 h-4 ${
              isLiked ? 'fill-[#4cc38a] text-[#4cc38a]' : 'text-[#f4f1ea]'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      <div className="px-2 pt-3 pb-2 flex flex-col gap-1 flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#5e554a] truncate">
              {rankLabel ? (
                <span className="font-mono tabular-nums text-[#1e5c45] mr-1.5">
                  {rankLabel}
                </span>
              ) : null}
              {property.location}
            </span>
            {property.altitude > 100 && (
              <span className="font-mono text-[11px] tabular-nums text-[#7b7266] shrink-0">
                {property.altitude.toLocaleString()} m
              </span>
            )}
          </div>

          <h3 className="text-base font-medium text-[#1f1b16] truncate mt-1 group-hover:text-[#1e5c45] transition-colors duration-150">
            {property.title}
          </h3>
          <p className="text-xs text-[#7b7266] tabular-nums mt-0.5">
            {property.maxGuests || 4} guests · {property.bedrooms || 2} bedrooms
          </p>
        </div>

        <div className="pt-2.5 mt-2 border-t border-[#1f1b16]/6 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1">
            <span className="text-base font-medium tabular-nums text-[#1e5c45]">
              ₹{property.pricePerNight.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#7b7266]">/ night</span>
          </div>

          <span className="inline-flex items-center gap-1 text-xs text-[#1f1b16] font-medium tabular-nums shrink-0">
            <Star
              className="w-3.5 h-3.5 fill-[#1f1b16] text-[#1f1b16]"
              strokeWidth={1.5}
            />
            {property.rating || '4.95'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
