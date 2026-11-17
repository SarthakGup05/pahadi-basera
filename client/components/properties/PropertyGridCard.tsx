'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Star, 
  MapPin, 
  Compass, 
  Users, 
  Bed, 
  Bath, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Flame,
  Car
} from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface PropertyGridCardProps {
  property: PropertyItem;
  showTotalWithTaxes?: boolean;
  nightsCount?: number;
  onWishlistToggle?: (propertyId: string, isSaved: boolean) => void;
  isWishlistedInitial?: boolean;
}

export default function PropertyGridCard({
  property,
  showTotalWithTaxes = false,
  nightsCount = 1,
  onWishlistToggle,
  isWishlistedInitial = false
}: PropertyGridCardProps) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(isWishlistedInitial);
  const [isHeartAnimating, setIsHeartAnimating] = useState(false);

  // Extract all available images (from images array or bgImage/image fallback)
  const images = property.images && property.images.length > 0
    ? property.images
    : [property.image || property.bgImage || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop'];

  const handlePrevImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = !isWishlisted;
    setIsWishlisted(nextState);
    setIsHeartAnimating(true);
    setTimeout(() => setIsHeartAnimating(false), 300);

    // Save in localStorage for persistence
    try {
      const saved = JSON.parse(localStorage.getItem('pahadi_wishlist') || '[]');
      let updated;
      if (nextState) {
        updated = Array.from(new Set([...saved, property.id]));
      } else {
        updated = saved.filter((id: string) => id !== property.id);
      }
      localStorage.setItem('pahadi_wishlist', JSON.stringify(updated));
    } catch (err) {
      // Ignore localStorage errors
    }

    onWishlistToggle?.(property.id, nextState);
  };

  // Pricing math
  const effectiveNights = Math.max(1, nightsCount);
  const baseCost = property.pricePerNight * effectiveNights;
  const tax = baseCost * 0.05; // 5% GST
  const totalCostWithTax = baseCost + tax;

  const displayType = property.type?.toUpperCase() === 'HOMESAYS' 
    ? 'Homestay' 
    : (property.type || 'Cottage').toLowerCase().replace('_', ' ');

  return (
    <div className="group relative flex flex-col bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out">
      
      {/* 1. In-Card Image Carousel */}
      <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden select-none">
        <Link href={`/properties/${property.id}`} className="block w-full h-full">
          <img
            src={images[currentImgIdx]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Subtle dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

        {/* Carousel Prev/Next Buttons (appear on hover) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImg}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:scale-105 active:scale-95 z-20 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImg}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:scale-105 active:scale-95 z-20 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 pointer-events-none">
              {images.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentImgIdx === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Top Badges: Type & Mountain Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-20 pointer-events-none">
          <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md text-gray-900 text-[11px] font-bold capitalize rounded-xl shadow-xs">
            {displayType}
          </span>
          {property.badge && (
            <span className="px-2.5 py-1 bg-emerald-600/95 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider rounded-xl shadow-xs">
              {property.badge}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md flex items-center justify-center text-white transition-all z-20 cursor-pointer active:scale-90 ${
            isHeartAnimating ? 'scale-125' : 'scale-100'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-white'
            }`}
          />
        </button>

        {/* Bottom Metadata: Altitude & Drive-in */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 z-20 pointer-events-none">
          {property.altitude && property.altitude > 100 && (
            <div className="flex items-center gap-1 px-2.5 py-1 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold rounded-lg border border-white/10">
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              <span>{property.altitude.toLocaleString()}m</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Card Content Body */}
      <Link href={`/properties/${property.id}`} className="p-4 sm:p-5 flex flex-col flex-1 text-left">
        {/* Location & Rating Header */}
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          <span className="flex items-center gap-1.5 truncate pr-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">{property.location}</span>
          </span>
          {property.rating && (
            <div className="flex items-center gap-1 shrink-0 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="font-bold text-gray-900 text-xs">{property.rating}</span>
              {property.reviewsCount > 0 && (
                <span className="text-gray-400 text-[10px]">({property.reviewsCount})</span>
              )}
            </div>
          )}
        </div>

        {/* Title */}
        <h4 className="text-gray-900 font-bold text-base leading-snug mb-1.5 line-clamp-1 group-hover:text-emerald-600 transition-colors">
          {property.title}
        </h4>

        {/* Highlights / Description */}
        <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed mb-3">
          {property.about || property.description}
        </p>

        {/* Quick Specs: Guests, Bed, Bath */}
        <div className="flex items-center gap-3 text-xs font-medium text-gray-600 mb-4 py-2 border-y border-gray-100">
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-gray-400" />
            <span>{property.maxGuests} guests</span>
          </span>
          <span className="text-gray-300">•</span>
          <span className="flex items-center gap-1">
            <Bed className="w-3.5 h-3.5 text-gray-400" />
            <span>{property.bedrooms || 1} bed</span>
          </span>
          <span className="text-gray-300">•</span>
          <span className="flex items-center gap-1">
            <Bath className="w-3.5 h-3.5 text-gray-400" />
            <span>{property.bathrooms || 1} bath</span>
          </span>
        </div>

        <div className="flex-1" />

        {/* Free Cancellation Badge */}
        <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Free cancellation available</span>
        </div>

        {/* 3. Price Footer */}
        <div className="pt-2 border-t border-gray-100 flex items-baseline justify-between">
          <div>
            {showTotalWithTaxes ? (
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-extrabold text-gray-900">
                    ₹{Math.round(totalCostWithTax).toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    total ({effectiveNights} {effectiveNights === 1 ? 'night' : 'nights'})
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium">Includes 5% GST</p>
              </div>
            ) : (
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-extrabold text-gray-900">
                    ₹{property.pricePerNight.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">/night</span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium">Excluding taxes & fees</p>
              </div>
            )}
          </div>

          <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
            View Stay →
          </span>
        </div>

      </Link>
    </div>
  );
}
