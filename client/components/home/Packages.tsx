'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { PackageItem, packagesList as defaultPackagesList } from '@/lib/packagesData';
import { Clock, MapPin, ArrowRight, Check } from 'lucide-react';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

const Packages = () => {
  const [packagesList, setPackagesList] = useState<PackageItem[]>(defaultPackagesList);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const { data } = await api.get<PackageItem[]>('/api/packages/get-all-packages');
        setPackagesList(Array.isArray(data) && data.length > 0 ? data : defaultPackagesList);
      } catch {
        setPackagesList(defaultPackagesList);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPackages();
  }, []);

  return (
    <section
      id="packages"
      className="w-full py-12 md:py-16 bg-[#efe9df] border-b border-[#1f1b16]/8 font-sans"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
              Curated expeditions
            </p>
            <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
              Experiential packages
            </h2>
            <HeadingUnderline />
            <p className="text-sm text-[#5e554a] mt-2 leading-6">
              Lodging, home-cooked meals, local guides, and mountain transfers bundled into one itinerary.
            </p>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#f7f4ee] text-xs font-medium text-[#1f1b16] self-start sm:self-auto transition-colors duration-150 shrink-0"
          >
            <span>Explore all packages</span>
            <ArrowRight className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
          </Link>
        </ScrollReveal>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/8 p-2 space-y-3"
              >
                <div className="w-full aspect-[16/10] bg-[#e5dfd3] rounded-xl" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-[#e5dfd3] rounded w-1/3" />
                  <div className="h-5 bg-[#e5dfd3] rounded w-3/4" />
                  <div className="h-3 bg-[#e5dfd3] rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && packagesList.length === 0 && (
          <div className="text-center py-12 bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10">
            <h3 className="text-base font-medium text-[#1f1b16] mb-1">
              New expeditions coming soon
            </h3>
            <p className="text-xs text-[#7b7266]">
              Curated mountain packages are being updated.
            </p>
          </div>
        )}

        {/* 3-Column Package Cards */}
        {!isLoading && packagesList.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {packagesList.slice(0, 3).map((pkg, idx) => (
              <ScrollReveal key={pkg.id || idx} delay={idx * 65}>
                <Link
                  href={`/packages/${pkg.id}`}
                  className="group h-full flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                >
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#e5dfd3]">
                  <img
                    src={
                      pkg.image ||
                      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop'
                    }
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs text-[#f4f1ea]">
                    <span className="inline-flex items-center gap-1.5 font-medium truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#4cc38a] shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{pkg.location}</span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#f4f1ea]/80 shrink-0">
                      {pkg.num || `0${idx + 1}`}
                    </span>
                  </div>
                </div>

                <div className="p-3 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs text-[#7b7266] mb-2">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#5e554a]" strokeWidth={1.5} />
                      <span>{pkg.duration}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#f7f4ee] border border-[#1f1b16]/8 text-[#5e554a] text-[11px]">
                      {pkg.difficulty}
                    </span>
                  </div>

                  <h3 className="text-base font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors duration-150 leading-snug mb-1.5 line-clamp-2">
                    {pkg.title}
                  </h3>

                  <p className="text-xs text-[#5e554a] leading-5 mb-4 line-clamp-2">
                    {pkg.description}
                  </p>

                  {Array.isArray(pkg.amenities) && pkg.amenities.length > 0 && (
                    <div className="space-y-1.5 mb-4 pt-3 border-t border-[#1f1b16]/8">
                      {pkg.amenities.slice(0, 3).map((amenity: string, i: number) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-xs text-[#5e554a]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#1e5c45] shrink-0" strokeWidth={1.75} />
                          <span className="truncate">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex-1" />

                  <div className="flex items-center justify-between pt-3 border-t border-[#1f1b16]/8 mt-auto">
                    <div>
                      <span className="block text-[11px] text-[#7b7266]">
                        Starting at
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-base font-medium tabular-nums text-[#1e5c45]">
                          ₹
                          {typeof pkg.price === 'number'
                            ? pkg.price.toLocaleString('en-IN')
                            : pkg.price}
                        </span>
                        <span className="text-xs text-[#7b7266]">/ person</span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors duration-150">
                      <span>View itinerary</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </span>
                  </div>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Packages;
