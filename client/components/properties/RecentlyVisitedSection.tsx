'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Flame, 
  Eye, 
  Clock, 
  Sparkles, 
  Star, 
  MapPin, 
  Compass, 
  ArrowRight,
  TrendingUp,
  History
} from 'lucide-react';
import { PropertyItem } from '@/lib/propertiesData';

interface RecentlyVisitedSectionProps {
  properties: PropertyItem[];
}

export default function RecentlyVisitedSection({ properties }: RecentlyVisitedSectionProps) {
  const [activeTab, setActiveTab] = useState<'popular' | 'history'>('popular');
  const [historyItems, setHistoryItems] = useState<PropertyItem[]>([]);

  // Load recently viewed properties by this user from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('pb_recently_viewed');
      if (stored) {
        const ids: string[] = JSON.parse(stored);
        const matches = ids
          .map((id) => properties.find((p) => p.id === id))
          .filter(Boolean) as PropertyItem[];
        setHistoryItems(matches);
      }
    } catch (e) {
      // Ignore storage errors
    }
  }, [properties]);

  // Pick top popular properties from catalog
  const popularProperties = properties
    .filter((p) => p.isPopular || p.isFeatured || Number(p.rating || 0) >= 4.8)
    .slice(0, 4);

  // If there are no flagged items, fallback to first 4 properties
  const displayPopular = popularProperties.length > 0 ? popularProperties : properties.slice(0, 4);

  if (displayPopular.length === 0 && historyItems.length === 0) {
    return null;
  }

  // Realistic mock live traveler signals to mimic MMT / Airbnb social proof
  const travelerSignals = [
    { text: 'Booked 45m ago by explorer from Chandigarh', icon: <Clock className="w-3.5 h-3.5 text-emerald-500" />, badge: 'High Demand' },
    { text: '18 travelers exploring this chalet today', icon: <Eye className="w-3.5 h-3.5 text-amber-500" />, badge: 'Trending' },
    { text: 'Last room left for upcoming weekend', icon: <Flame className="w-3.5 h-3.5 text-rose-500" />, badge: 'Almost Full' },
    { text: 'Rated 4.95 for stargazing & mountain views', icon: <Sparkles className="w-3.5 h-3.5 text-sky-500" />, badge: 'Guest Favorite' },
  ];

  const currentItems = activeTab === 'popular' ? displayPopular : historyItems;

  return (
    <section className="w-full my-10 bg-gradient-to-b from-emerald-50/40 via-white to-gray-50/50 border border-emerald-100/70 rounded-3xl p-5 sm:p-7 shadow-xs">
      
      {/* Header with Switcher Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200/70">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-rose-100/80 text-rose-700">
              <Flame className="w-3.5 h-3.5" /> Popular & Recent Activity
            </span>
            <span className="text-xs text-gray-400">• Updated live</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Recently Visited by <span className="text-emerald-600 font-extrabold">Mountain Explorers</span>
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Handpicked Himalayan sanctuaries trending with fellow travelers this week.
          </p>
        </div>

        {/* Tab switch: Popular vs Your History */}
        {historyItems.length > 0 && (
          <div className="flex items-center bg-gray-100/80 p-1 rounded-2xl shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('popular')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'popular'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
              <span>Trending (All Travelers)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <History className="w-3.5 h-3.5 text-rose-500" />
              <span>Your History ({historyItems.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {currentItems.map((property, idx) => {
          const signal = travelerSignals[idx % travelerSignals.length];
          const imgUrl = property.image || property.bgImage || property.images?.[0] || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=600&auto=format&fit=crop';

          return (
            <Link
              key={property.id}
              href={`/properties/${property.id}`}
              className="group flex flex-col bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image banner with live badge */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={imgUrl}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Badge top-left */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-zinc-900/90 backdrop-blur-md text-white shadow-xs">
                    {signal.badge}
                  </span>
                </div>

                {/* Rating bottom-right */}
                {property.rating && (
                  <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-0.5 rounded-lg border border-white/10">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{property.rating}</span>
                  </div>
                )}

                {/* Altitude bottom-left */}
                {property.altitude && property.altitude > 100 && (
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-[10px] font-semibold text-white/90">
                    <Compass className="w-3 h-3 text-emerald-400" />
                    <span>{property.altitude}m</span>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-3.5 flex flex-col flex-1">
                {/* Location */}
                <span className="text-[11px] font-semibold text-gray-400 flex items-center gap-1 mb-1 truncate">
                  <MapPin className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="truncate">{property.location}</span>
                </span>

                {/* Title */}
                <h4 className="text-sm font-bold text-gray-900 line-clamp-1 mb-2 group-hover:text-emerald-600 transition-colors">
                  {property.title}
                </h4>

                {/* Live Social Proof Signal (MMT style) */}
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-gray-50 border border-gray-100 text-[11px] text-gray-600 mb-3">
                  {signal.icon}
                  <span className="truncate">{signal.text}</span>
                </div>

                <div className="flex-1" />

                {/* Price & CTA */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-medium">Starting from</span>
                    <span className="text-sm font-extrabold text-gray-900">
                      ₹{property.pricePerNight.toLocaleString('en-IN')}
                      <span className="text-[10px] text-gray-500 font-normal"> /night</span>
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

    </section>
  );
}
