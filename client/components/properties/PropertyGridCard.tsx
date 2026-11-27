'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';
import { ensureGalleryImages } from '@/components/home/PropertyCard';

interface PropertyGridCardProps {
  property: PropertyItem;
  showTotalWithTaxes?: boolean;
  nightsCount?: number;
  onWishlistToggle?: (propertyId: string, isSaved: boolean) => void;
  isWishlistedInitial?: boolean;
  revealIndex?: number;
}

export default function PropertyGridCard({
  property,
  showTotalWithTaxes = false,
  nightsCount = 1,
  onWishlistToggle,
  isWishlistedInitial = false,
  revealIndex = 0,
}: PropertyGridCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(isWishlistedInitial);

  const images = useMemo(() => {
    const list = [
      ...(property.images || []),
      ...(property.image ? [property.image] : []),
      ...(property.bgImage ? [property.bgImage] : []),
    ].filter(Boolean);
    return ensureGalleryImages(list, property.id || property.title);
  }, [property.id, property.title, property.bgImage, property.image, property.images]);

  const hasMultiple = images.length > 1;

  // Scroll-reveal micro-interaction (smooth entry & exit)
  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Hover-triggered automatic image carousel
  useEffect(() => {
    if (!isHovered || !hasMultiple) return;

    const initialTimer = setTimeout(() => {
      setCurrentImgIdx((prev) => (prev + 1) % images.length);
    }, 450);

    const interval = setInterval(() => {
      setCurrentImgIdx((prev) => (prev + 1) % images.length);
    }, 1800);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isHovered, hasMultiple, images.length]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCurrentImgIdx(0);
  };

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

    try {
      const saved = JSON.parse(localStorage.getItem('pahadi_wishlist') || '[]');
      const updated = nextState
        ? Array.from(new Set([...saved, property.id]))
        : saved.filter((id: string) => id !== property.id);
      localStorage.setItem('pahadi_wishlist', JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    onWishlistToggle?.(property.id, nextState);
  };

  const effectiveNights = Math.max(1, nightsCount);
  const baseCost = property.pricePerNight * effectiveNights;
  const totalCostWithTax = baseCost * 1.05;

  const displayType =
    property.type?.toUpperCase() === 'HOMESAYS'
      ? 'Homestay'
      : (property.type || 'Cottage').toLowerCase().replace('_', ' ');

  const staggerDelay = `${(revealIndex % 3) * 50}ms`;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ transitionDelay: isVisible ? staggerDelay : '0ms' }}
      className={`group flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[opacity,transform,border-color,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      {/* Image Carousel */}
      <div className="relative w-full aspect-[4/3] rounded-xl bg-[#efe9df] overflow-hidden select-none">
        <Link href={`/properties/${property.id}`} className="block w-full h-full">
          {images.map((src, idx) => (
            <img
              key={`${property.id}-img-${idx}`}
              src={src}
              alt={`${property.title} — view ${idx + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx === currentImgIdx ? 'opacity-100' : 'opacity-0'
              }`}
              loading={idx === 0 ? 'lazy' : 'eager'}
            />
          ))}
        </Link>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrevImg}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#fdfbf7]/90 hover:bg-[#fdfbf7] text-[#1f1b16] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-sm z-20 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleNextImg}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#fdfbf7]/90 hover:bg-[#fdfbf7] text-[#1f1b16] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-sm z-20 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div
              className={`absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#121513]/45 to-transparent pointer-events-none flex items-end justify-center pb-2 gap-1 transition-opacity duration-200 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {images.slice(0, 6).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    currentImgIdx === idx ? 'w-3 bg-[#f4f1ea]' : 'w-1 bg-[#f4f1ea]/45'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#121513]/50 hover:bg-[#121513]/75 backdrop-blur-sm flex items-center justify-center text-[#f4f1ea] border border-[#f4f1ea]/15 transition-colors duration-150 active:scale-[0.97] z-20 cursor-pointer"
          aria-label="Save to wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#4cc38a] text-[#4cc38a]' : 'text-[#f4f1ea]'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Card Body */}
      <Link
        href={`/properties/${property.id}`}
        className="px-2.5 pt-3 pb-2 flex flex-col flex-1 text-left"
      >
        <div className="flex items-center justify-between gap-2 text-xs mb-1">
          <span className="text-[#5e554a] font-medium truncate capitalize">
            {displayType} · {property.location}
          </span>
          {property.altitude > 100 && (
            <span className="font-mono text-[11px] tabular-nums text-[#7b7266] shrink-0">
              {property.altitude.toLocaleString()} m
            </span>
          )}
        </div>

        <h4 className="text-[#1f1b16] font-medium text-base leading-snug mb-1 line-clamp-1 group-hover:text-[#1e5c45] transition-colors duration-150">
          {property.title}
        </h4>

        <p className="text-[#5e554a] text-xs line-clamp-2 leading-5 mb-3">
          {property.about || property.description}
        </p>

        <div className="flex items-center justify-between gap-2 text-xs text-[#7b7266] tabular-nums mb-3 pb-3 border-b border-[#1f1b16]/8">
          <span>
            {property.maxGuests} guests · {property.bedrooms || 1} beds ·{' '}
            {property.bathrooms || 1} baths
          </span>
          {property.rating && (
            <span className="inline-flex items-center gap-1 text-[#1f1b16] font-medium shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#1f1b16] text-[#1f1b16]" strokeWidth={1.5} />
              {property.rating}
              {property.reviewsCount > 0 && (
                <span className="text-[#7b7266] font-normal">({property.reviewsCount})</span>
              )}
            </span>
          )}
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-1.5 text-xs text-[#1e5c45] mb-2">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          <span>Free cancellation</span>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <div>
            {showTotalWithTaxes ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-medium tabular-nums text-[#1f1b16]">
                  ₹{Math.round(totalCostWithTax).toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-[#7b7266]">
                  total ({effectiveNights} {effectiveNights === 1 ? 'night' : 'nights'})
                </span>
              </div>
            ) : (
              <div className="flex items-baseline gap-1">
                <span className="text-base font-medium tabular-nums text-[#1e5c45]">
                  ₹{property.pricePerNight.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-[#7b7266]">/ night</span>
              </div>
            )}
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors duration-150 shrink-0">
            <span>View stay</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </span>
        </div>
      </Link>
    </div>
  );
}
