'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import api from '@/lib/api';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import { defaultProperties, type PropertyItem } from '@/lib/propertiesData';
import PropertyCard, { mapApiProperty } from './PropertyCard';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

type TimeWindow = '1d' | '7d' | '30d' | '90d';

const TIME_WINDOWS: { id: TimeWindow; label: string; caption: string }[] = [
  { id: '1d', label: 'Today', caption: 'Most visited in the last 24 hours' },
  { id: '7d', label: 'This week', caption: 'Most visited over the last 7 days' },
  { id: '30d', label: 'This month', caption: 'Most visited over the last 30 days' },
  { id: '90d', label: '3 months', caption: 'Most visited over the last 90 days' },
];

const RecentlyVisitedAndTrending = () => {
  const [windowKey, setWindowKey] = useState<TimeWindow>('7d');
  const [properties, setProperties] = useState<PropertyItem[]>([]);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [selectedSnap, setSelectedSnap] = useState<number>(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    duration: 28,
  });

  const fallbackTrending = useMemo(() => {
    return [...defaultProperties]
      .sort((a, b) => {
        const popularScore = Number(Boolean(b.isPopular)) - Number(Boolean(a.isPopular));
        if (popularScore !== 0) return popularScore;
        const ratingDiff = Number(b.rating || 0) - Number(a.rating || 0);
        if (ratingDiff !== 0) return ratingDiff;
        return (b.reviewsCount || 0) - (a.reviewsCount || 0);
      })
      .slice(0, 8);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchTrending = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get(`/api/properties/trending?window=${windowKey}`);
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setProperties(data.map(mapApiProperty));
        } else {
          setProperties(fallbackTrending);
        }
      } catch {
        if (!active) return;
        setProperties(fallbackTrending);
      } finally {
        if (active) setIsLoading(false);
      }
    };
    fetchTrending();
    return () => {
      active = false;
    };
  }, [windowKey, fallbackTrending]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedSnap(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Automatic carousel advance, paused when hovered/focused
  useEffect(() => {
    if (!emblaApi || isPaused || isLoading || properties.length <= 1) return;
    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [emblaApi, isPaused, isLoading, properties.length]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const activeWindowMeta =
    TIME_WINDOWS.find((w) => w.id === windowKey) ?? TIME_WINDOWS[1];

  return (
    <section
      className="relative w-full py-12 md:py-16 font-sans bg-gradient-to-b from-[#f7f4ee] to-[#efe9df] border-b border-[#1f1b16]/8"
      id="trending-baseras"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Header & Time-Window Switcher */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[#7b7266] mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#1e5c45]" strokeWidth={1.5} />
              <span>{activeWindowMeta.caption}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
              Trending Baseras
            </h2>
            <HeadingUnderline />
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Time Window Filter */}
            <div className="inline-flex items-center rounded-xl bg-[#fdfbf7] border border-[#1f1b16]/10 p-1 gap-1">
              {TIME_WINDOWS.map((item) => {
                const isActive = windowKey === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setWindowKey(item.id)}
                    className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                      isActive
                        ? 'bg-[#1f1b16] text-[#fdfbf7]'
                        : 'text-[#5e554a] hover:text-[#1f1b16] hover:bg-[#efe9df]/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={scrollPrev}
                className="w-9 h-9 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#efe9df] text-[#1f1b16] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                aria-label="Previous trending stays"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                className="w-9 h-9 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#efe9df] text-[#1f1b16] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                aria-label="Next trending stays"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-xl bg-[#fdfbf7] border border-[#1f1b16]/8 overflow-hidden p-2.5"
              >
                <div className="w-full aspect-[4/3] rounded-lg bg-[#efe9df]" />
                <div className="p-2 pt-3 space-y-2">
                  <div className="h-3 bg-[#efe9df] rounded w-1/2" />
                  <div className="h-4 bg-[#efe9df] rounded w-3/4" />
                  <div className="h-3 bg-[#efe9df] rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="overflow-hidden -mx-2" ref={emblaRef}>
              <div className="flex">
                {properties.map((property, index) => (
                  <div
                    key={property.id}
                    className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] min-w-0 px-2"
                  >
                    <PropertyCard
                      property={property}
                      isLiked={Boolean(favorites[property.id])}
                      onToggleFavorite={toggleFavorite}
                      rankLabel={String(index + 1).padStart(2, '0')}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle Carousel Progress Dots */}
            {properties.length > 1 && (
              <div className="mt-5 flex items-center justify-center gap-1.5">
                {properties.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`Go to trending stay ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                      selectedSnap === idx
                        ? 'w-5 bg-[#1e5c45]'
                        : 'w-1.5 bg-[#1f1b16]/20 hover:bg-[#1f1b16]/40'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default RecentlyVisitedAndTrending;
