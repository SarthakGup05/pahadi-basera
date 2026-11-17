'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { 
  Star, 
  Users, 
  Bed, 
  Bath, 
  ArrowRight, 
  Heart, 
  Sparkles, 
  Home, 
  Trees, 
  Mountain, 
  Coffee,
  Compass,
  MapPin,
  Flame,
  CloudSnow,
  Car
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { defaultProperties, type PropertyItem } from '@/lib/propertiesData';

const CATEGORIES = [
  { id: 'ALL', name: 'All Baseras', icon: Sparkles },
  { id: 'RESORT', name: 'Alpine Chalets', icon: Home },
  { id: 'COTTAGE', name: 'Pine Cottages', icon: Trees },
  { id: 'VILLAS', name: 'Valley Villas', icon: Compass },
  { id: 'HOMESTAYS', name: 'Native Homestays', icon: Coffee },
  { id: 'APARTMENT', name: 'Glamping & Pods', icon: Mountain },
];

// Motivator tags mapped by index to create natural variety
const MOTIVATION_TAGS = [
  { label: '🔥 Booked 3x this week', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { label: '⚡ Rare find • Usually booked', color: 'bg-rose-50 text-rose-800 border-rose-200' },
  { label: '⭐ Top 1% Himalayan Stay', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { label: '🪵 Wood Bukhari Active', color: 'bg-orange-50 text-orange-800 border-orange-200' },
  { label: '❄️ Panoramic Snow View', color: 'bg-sky-50 text-sky-800 border-sky-200' },
];

const FeaturedProperties = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [properties, setProperties] = useState<PropertyItem[]>(defaultProperties);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch live properties from backend, falling back gracefully to defaultProperties
  useEffect(() => {
    const fetchLiveProperties = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/api/properties/get-all-properties');
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((p: any) => ({
            id: p.id,
            title: p.title,
            description: p.description || '',
            location: p.location || 'Himalayan Ridge',
            pricePerNight: p.basePrice || 0,
            rating: p.rating || '4.95',
            reviewsCount: p.reviews?.length || 28,
            badge: p.isFeatured ? 'Guest Favourite' : 'Rare Find',
            image: p.images?.[0]?.url || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
            altitude: p.altitude || 2200,
            maxGuests: p.maxGuests || 4,
            bedrooms: p.bedrooms || 2,
            bathrooms: p.bathrooms || 2,
            type: p.type || 'COTTAGE',
            isActive: p.isActive,
            isFeatured: p.isFeatured,
            amenities: p.amenities || ['Fireplace', 'Mountain View', 'WiFi'],
            services: p.services || []
          }));
          setProperties(mapped);
        } else {
          setProperties(defaultProperties);
        }
      } catch (e) {
        console.warn('Using default Himalayan properties:', e);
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
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredProperties = properties.filter((p) => {
    if (selectedCategory === 'ALL') return true;
    return p.type === selectedCategory;
  });

  return (
    <section className="py-20 w-full max-w-[1400px] mx-auto px-4 md:px-8 font-sans" id="properties">
      
      {/* Header with Title and "Explore All" button */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#10b981]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#10b981]">
              Curated Sanctuaries
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-stone-900 tracking-tight">
            Featured <span className="font-serif italic font-normal text-[#10b981]">Baseras</span>
          </h2>
          <p className="text-sm text-stone-500 font-normal mt-1">
            Handpicked mountain homes with authentic local hospitality, roaring hearths, and panoramic valley views.
          </p>
        </div>

        <Button 
          asChild
          variant="outline"
          className="rounded-full border-stone-200 text-stone-700 hover:text-stone-900 hover:bg-stone-50 text-xs font-semibold px-5 py-2.5 self-start md:self-auto cursor-pointer"
        >
          <Link href="/properties" className="flex items-center gap-1.5">
            Explore All 12 Stays <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </Button>
      </div>

      {/* Airbnb-style Horizontal Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none border-b border-stone-200/70 select-none">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap text-xs font-medium ${
                isSelected 
                  ? 'bg-stone-900 text-white shadow-sm' 
                  : 'bg-stone-100/70 text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#10b981]' : 'text-stone-500'}`} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Luxury Property Cards Grid (Airbnb / MMT Travel Style) */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex flex-col gap-3 animate-pulse">
              <div className="w-full aspect-[4/3] rounded-2xl bg-stone-200/80" />
              <div className="h-4 bg-stone-200/80 rounded-md w-3/4 mt-1" />
              <div className="h-3 bg-stone-200/80 rounded-md w-1/2" />
              <div className="h-4 bg-stone-200/80 rounded-md w-1/3 mt-1" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredProperties.slice(0, 8).map((property, idx) => {
            const isLiked = favorites[property.id];
            const motivation = MOTIVATION_TAGS[idx % MOTIVATION_TAGS.length];
            return (
              <Link 
                key={property.id} 
                href={`/properties/${property.id}`}
                className="group flex flex-col cursor-pointer transition-all duration-300"
              >
                {/* Image Container with Airbnb/MMT Travel badges */}
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative bg-stone-100 shadow-xs border border-stone-200/60 group-hover:shadow-lg transition-all duration-300">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Floating Guest Favourite Pill */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
                    <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md text-stone-900 text-[11px] font-bold rounded-full shadow-xs border border-white/60">
                      {property.badge || 'Guest Favourite'}
                    </span>
                  </div>

                  {/* Floating Wishlist Heart */}
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, property.id)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/25 backdrop-blur-md text-white flex items-center justify-center hover:scale-110 active:scale-90 transition-all cursor-pointer border border-white/20"
                    aria-label="Save to wishlist"
                  >
                    <Heart 
                      className={`w-4 h-4 transition-colors ${
                        isLiked ? 'fill-[#10b981] text-[#10b981]' : 'text-white fill-black/20'
                      }`} 
                    />
                  </button>

                  {/* Elevation & Terrain Badge */}
                  {property.altitude > 100 && (
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-stone-900/80 backdrop-blur-sm text-stone-200 text-[10px] font-bold rounded-md border border-white/10 flex items-center gap-1">
                      🏔️ {property.altitude.toLocaleString()}m
                    </span>
                  )}

                  {/* Heating Guarantee Pill */}
                  <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-emerald-950/80 backdrop-blur-sm text-emerald-300 text-[10px] font-semibold rounded-md border border-emerald-500/30 flex items-center gap-1">
                    <Flame className="w-2.5 h-2.5 text-orange-400" /> Bukhari
                  </span>
                </div>

                {/* Property Details */}
                <div className="mt-3 flex flex-col space-y-1">
                  
                  {/* Subtle Urgency & Social Proof Motivator Strip */}
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${motivation.color}`}>
                      {motivation.label}
                    </span>
                  </div>

                  {/* Location & Star Rating */}
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <span className="font-bold text-stone-900 truncate">
                      {property.location}
                    </span>
                    <div className="flex items-center gap-1 shrink-0 font-medium text-stone-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold">{property.rating || '4.95'}</span>
                      <span className="text-stone-400 font-normal">({property.reviewsCount || 28})</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-medium text-stone-700 truncate group-hover:text-stone-900 transition-colors">
                    {property.title}
                  </h3>

                  {/* Specs Pill */}
                  <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
                    <span>{property.maxGuests || 4} Guests</span>
                    <span>•</span>
                    <span>{property.bedrooms || 2} Beds</span>
                    <span>•</span>
                    <span>Mountain View</span>
                  </div>

                  {/* Price Display with Motivation Note */}
                  <div className="pt-1 flex items-baseline justify-between text-stone-900">
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-base tracking-tight text-emerald-800">
                        ₹{property.pricePerNight.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-stone-500 font-normal">/ night</span>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                      Free Breakfast
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {!isLoading && filteredProperties.length === 0 && (
        <div className="text-center py-16 bg-stone-50 rounded-2xl border border-stone-200/80">
          <p className="text-sm font-semibold text-stone-700">No properties in this category currently.</p>
          <p className="text-xs text-stone-400 mt-1">Try selecting &apos;All Baseras&apos; to view all available mountain stays.</p>
          <button
            onClick={() => setSelectedCategory('ALL')}
            className="mt-4 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold cursor-pointer"
          >
            Show All Stays
          </button>
        </div>
      )}

    </section>
  );
};

export default FeaturedProperties;
