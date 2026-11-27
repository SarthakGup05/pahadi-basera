'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import {
  ArrowRight,
  Home,
  Trees,
  Mountain,
  Coffee,
  Compass,
  LayoutGrid,
} from 'lucide-react';
import { defaultProperties, type PropertyItem } from '@/lib/propertiesData';
import PropertyCard, { mapApiProperty } from './PropertyCard';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

const CATEGORIES = [
  { id: 'ALL', name: 'All stays', icon: LayoutGrid },
  { id: 'RESORT', name: 'Alpine chalets', icon: Home },
  { id: 'COTTAGE', name: 'Pine cottages', icon: Trees },
  { id: 'VILLAS', name: 'Valley villas', icon: Compass },
  { id: 'HOMESTAYS', name: 'Native homestays', icon: Coffee },
  { id: 'APARTMENT', name: 'Glamping & pods', icon: Mountain },
];

const FeaturedProperties = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [properties, setProperties] = useState<PropertyItem[]>(defaultProperties);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLiveProperties = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/api/properties/get-all-properties');
        if (Array.isArray(data) && data.length > 0) {
          setProperties(data.map(mapApiProperty));
        } else {
          setProperties(defaultProperties);
        }
      } catch {
        setProperties(defaultProperties);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLiveProperties();
  }, []);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredProperties = properties.filter((p) => {
    if (selectedCategory === 'ALL') return true;
    return p.type === selectedCategory;
  });

  const visibleProperties = filteredProperties.slice(0, 8);

  return (
    <section
      className="relative w-full py-12 md:py-16 font-sans bg-gradient-to-b from-[#ebe4d6] via-[#f4efe5] to-[#f7f4ee] border-b border-[#1f1b16]/8"
      id="properties"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
              Verified mountain stays
            </p>
            <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
              Featured Baseras
            </h2>
            <HeadingUnderline />
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] self-start sm:self-auto transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            <span>Explore all {properties.length} stays</span>
            <ArrowRight className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
          </Link>
        </ScrollReveal>

        {/* Category Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-[#1f1b16]/10 select-none">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  isSelected
                    ? 'bg-[#1f1b16] text-[#fdfbf7]'
                    : 'bg-[#fdfbf7]/60 text-[#5e554a] hover:bg-[#fdfbf7] hover:text-[#1f1b16] border border-[#1f1b16]/8'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? 'text-[#fdfbf7]' : 'text-[#7b7266]'
                  }`}
                  strokeWidth={1.5}
                />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleProperties.map((property, idx) => (
              <ScrollReveal key={property.id} delay={(idx % 4) * 55}>
                <PropertyCard
                  property={property}
                  isLiked={Boolean(favorites[property.id])}
                  onToggleFavorite={toggleFavorite}
                />
              </ScrollReveal>
            ))}
          </div>
        )}

        {!isLoading && filteredProperties.length === 0 && (
          <div className="text-center py-12 bg-[#fdfbf7] rounded-xl border border-[#1f1b16]/10">
            <p className="text-sm font-medium text-[#1f1b16]">
              No stays in this category right now
            </p>
            <p className="text-xs text-[#7b7266] mt-1">
              Select All stays to browse all available mountain homestays.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className="mt-4 h-9 px-4 bg-[#1f1b16] hover:bg-[#1e5c45] text-[#fdfbf7] rounded-lg text-xs font-medium cursor-pointer transition-colors duration-150"
            >
              Show all stays
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProperties;
