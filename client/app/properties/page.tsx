'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  Search, 
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  Star, 
  SlidersHorizontal, 
  X, 
  Compass, 
  TrendingUp, 
  RotateCcw,
  Sparkles,
  TreePine,
  Car,
  Flame,
  Wifi,
  ShieldCheck,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Banner from '@/components/ui/Banner';
import { PropertyItem, defaultProperties } from '@/lib/propertiesData';
import api from '@/lib/api';
import PropertyBackdropGraphics from '@/components/PropertyBackdropGraphics';
import { DateRange } from 'react-day-picker';
import { addDays, differenceInCalendarDays } from 'date-fns';

// MMT & Airbnb style components
import SearchHeroBar from '@/components/properties/SearchHeroBar';
import CategoryPillBar from '@/components/properties/CategoryPillBar';
import PriceTaxToggle from '@/components/properties/PriceTaxToggle';
import PropertyGridCard from '@/components/properties/PropertyGridCard';
import RecentlyVisitedSection from '@/components/properties/RecentlyVisitedSection';

function PropertiesGridContent() {
  const searchParams = useSearchParams();

  // --- States ---
  const [properties, setProperties] = useState<PropertyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isApiFetched, setIsApiFetched] = useState(false);

  // --- Search & Date States ---
  const [destination, setDestination] = useState('');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => ({
    from: addDays(new Date(), 7),
    to: addDays(new Date(), 10)
  }));
  const [guestsCount, setGuestsCount] = useState<number>(2);

  // --- Category & Tax Toggle States ---
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showTotalWithTaxes, setShowTotalWithTaxes] = useState<boolean>(false);

  // --- Sidebar Filter States ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [priceTier, setPriceTier] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recommended');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  // Synchronize incoming query params (e.g. from homepage search)
  useEffect(() => {
    const loc = searchParams.get('location');
    if (loc) setDestination(loc);

    const g = searchParams.get('guests');
    if (g) setGuestsCount(parseInt(g, 10) || 2);

    const t = searchParams.get('type');
    if (t) setSelectedTypes([t]);

    const vibe = searchParams.get('vibe');
    if (vibe) {
      if (vibe === 'bukhari') setSelectedCategory('bukhari');
      else if (vibe === 'snow') setSelectedCategory('snow');
      else if (vibe === 'riverside') setSelectedCategory('forest');
      else if (vibe === 'forest') setSelectedCategory('forest');
      else if (vibe === 'pet') setSelectedCategory('pets');
      else if (vibe === 'workation') setSelectedCategory('workation');
    }
  }, [searchParams]);

  // Calculate stay nights
  const nightsCount = dateRange?.from && dateRange?.to
    ? Math.max(1, differenceInCalendarDays(dateRange.to, dateRange.from))
    : 3;

  // --- Fetch Properties (API with Fallback) ---
  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      try {
        const { data } = await api.get('/api/properties/get-all-properties');
        if (Array.isArray(data) && data.length > 0) {
          const mappedData: PropertyItem[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            description: item.description || '',
            location: item.location || (item.latitude ? `${item.type} at ${item.altitude}m` : 'Himalayas'),
            pricePerNight: item.basePrice || item.pricePerNight || 4000,
            rating: item.rating || '4.8',
            reviewsCount: item.reviewsCount || 14,
            badge: item.isFeatured ? 'Featured' : item.isPopular ? 'Popular' : null,
            bgImage: item.images?.[0]?.url || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233',
            image: item.images?.[0]?.url || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233',
            images: Array.isArray(item.images) && item.images.length > 0 
              ? item.images.map((im: any) => typeof im === 'string' ? im : im.url)
              : undefined,
            about: item.about || item.description || '',
            space: item.space || '',
            maxGuests: item.maxGuests || 4,
            bedrooms: item.bedrooms || 2,
            bathrooms: item.bathrooms || 2,
            securityDeposit: item.securityDeposit || 0,
            checkInTime: item.checkInTime || '2:00 PM',
            checkOutTime: item.checkOutTime || '11:00 AM',
            selfCheckIn: item.selfCheckIn || 'Self check-in available',
            petsAllowed: item.petsAllowed || false,
            smokingPolicy: item.smokingPolicy || 'Designated zones only',
            cancellationPolicy: item.cancellationPolicy || 'Standard policy',
            amenities: item.amenities || [],
            altitude: item.altitude || 2000,
            type: item.type || 'COTTAGE',
            services: item.services || [],
            isActive: item.isActive,
            isFeatured: item.isFeatured,
            isPopular: item.isPopular
          }));
          setProperties(mappedData);
          setIsApiFetched(true);
          return;
        }
        // Fallback to rich Himalayan defaults if API returns empty array
        setProperties(defaultProperties);
        setIsApiFetched(false);
      } catch (err) {
        console.warn('API unavailable, rendering fallback catalog:', err);
        setProperties(defaultProperties);
        setIsApiFetched(false);
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, []);

  // --- Dynamic Stats Extraction ---
  const allAvailableStays = properties.length > 0 ? properties : defaultProperties;
  
  const regions = Array.from(new Set(allAvailableStays.map(p => p.location.split(',')[0].trim())));
  const stayTypes = Array.from(new Set(allAvailableStays.map(p => p.type || 'COTTAGE')));

  const getRegionCount = (region: string) => {
    return allAvailableStays.filter(p => p.location.toLowerCase().includes(region.toLowerCase())).length;
  };

  const getTypeCount = (type: string) => {
    return allAvailableStays.filter(p => p.type === type).length;
  };

  // --- Filtering Logic ---
  const effectiveSearch = destination || searchQuery;

  const filteredProperties = allAvailableStays.filter((property) => {
    // Search matching
    const matchesSearch = !effectiveSearch || 
      property.title.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      property.location.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      property.description.toLowerCase().includes(effectiveSearch.toLowerCase());

    // Region matching
    const propertyRegion = property.location.split(',')[0].trim();
    const matchesRegion = 
      selectedRegions.length === 0 || 
      selectedRegions.some(reg => propertyRegion.toLowerCase() === reg.toLowerCase());

    // Property type matching
    const matchesType = 
      selectedTypes.length === 0 || 
      selectedTypes.includes(property.type);

    // Price tier matching
    let matchesPrice = true;
    if (priceTier === 'budget') matchesPrice = property.pricePerNight < 3500;
    else if (priceTier === 'mid') matchesPrice = property.pricePerNight >= 3500 && property.pricePerNight <= 6000;
    else if (priceTier === 'premium') matchesPrice = property.pricePerNight > 6000 && property.pricePerNight <= 10000;
    else if (priceTier === 'luxury') matchesPrice = property.pricePerNight > 10000;

    // Guests count
    const matchesGuests = property.maxGuests >= guestsCount;

    // Category pill matching
    let matchesCategory = true;
    if (selectedCategory === 'forest') {
      matchesCategory = property.title.toLowerCase().includes('forest') || 
                        property.description.toLowerCase().includes('forest') || 
                        property.type === 'COTTAGE';
    } else if (selectedCategory === 'snow') {
      matchesCategory = property.altitude >= 2200 || property.description.toLowerCase().includes('snow');
    } else if (selectedCategory === 'bukhari') {
      matchesCategory = property.amenities.some(a => a.toLowerCase().includes('heating') || a.toLowerCase().includes('bukhari') || a.toLowerCase().includes('fireplace'));
    } else if (selectedCategory === 'drivein') {
      matchesCategory = property.amenities.some(a => a.toLowerCase().includes('parking') || a.toLowerCase().includes('drive'));
    } else if (selectedCategory === 'workation') {
      matchesCategory = property.amenities.some(a => a.toLowerCase().includes('wifi') || a.toLowerCase().includes('work'));
    } else if (selectedCategory === 'pets') {
      matchesCategory = Boolean(property.petsAllowed);
    } else if (selectedCategory === 'offgrid') {
      matchesCategory = property.altitude >= 2400 || property.amenities.some(a => a.toLowerCase().includes('stargazing'));
    }

    return matchesSearch && matchesRegion && matchesType && matchesPrice && matchesGuests && matchesCategory;
  });

  // --- Sorting Logic ---
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === 'price-low') return a.pricePerNight - b.pricePerNight;
    if (sortBy === 'price-high') return b.pricePerNight - a.pricePerNight;
    if (sortBy === 'rating') return Number(b.rating || 0) - Number(a.rating || 0);
    if (sortBy === 'altitude') return b.altitude - a.altitude;
    
    const featuredA = a.isFeatured ? 1 : 0;
    const featuredB = b.isFeatured ? 1 : 0;
    return featuredB - featuredA;
  });

  // --- Filter Handlers ---
  const handleToggleRegion = (region: string) => {
    setSelectedRegions(prev => prev.includes(region) ? prev.filter(r => r !== region) : [...prev, region]);
  };

  const handleToggleType = (type: string) => {
    setSelectedTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const handleResetFilters = () => {
    setDestination('');
    setSearchQuery('');
    setSelectedRegions([]);
    setSelectedTypes([]);
    setPriceTier('all');
    setSelectedCategory('all');
    setGuestsCount(1);
    setSortBy('recommended');
  };

  const activeFiltersCount = 
    (effectiveSearch ? 1 : 0) + 
    selectedRegions.length + 
    selectedTypes.length + 
    (priceTier !== 'all' ? 1 : 0) + 
    (selectedCategory !== 'all' ? 1 : 0) +
    (guestsCount > 2 ? 1 : 0);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Himalayan Stays', isCurrent: true }
  ];

  return (
    <div className="bg-[#fcfbf9] min-h-screen pb-24 font-sans text-gray-800 antialiased relative">
      
      {/* 1. CINEMATIC TOP HERO BANNER */}
      <Banner
        title="Sanctuaries of the High Himalayas"
        subtitle="Handcrafted deodar chalets, traditional bukhari homestays, and cliffside stone lodges."
        badge="Curated Stays"
        bgImage="https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1920&auto=format&fit=crop"
        height="lg"
        overlayOpacity="medium"
        breadcrumbItems={breadcrumbs}
      >
        {/* Floating Search Bar pinned inside banner */}
        <div className="w-full mt-6">
          <SearchHeroBar
            destination={destination}
            onDestinationChange={setDestination}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            guestsCount={guestsCount}
            onGuestsCountChange={setGuestsCount}
            onSearch={() => {
              // Smooth scroll down to grid
              const gridElem = document.getElementById('stays-grid-section');
              gridElem?.scrollIntoView({ behavior: 'smooth' });
            }}
            availableRegions={regions.length > 0 ? regions : ['Manali', 'Jibhi', 'Munsiyari', 'Chopta']}
          />
        </div>
      </Banner>

      {/* 2. AIRBNB-STYLE HORIZONTAL CATEGORY PILL BAR */}
      <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 shadow-xs py-3">
        <CategoryPillBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      <div id="stays-grid-section" className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 relative">
        <PropertyBackdropGraphics />

        {/* 3. RECENTLY VISITED BY CUSTOMERS & POPULAR PROPERTIES SECTION */}
        <RecentlyVisitedSection properties={allAvailableStays} />

        {/* 4. CONTROLS BAR: TAX TOGGLE, RESULTS COUNT, SORT SELECTOR */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
          
          {/* Left: Total Stays Count */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-900">
              Showing <span className="text-emerald-600 font-extrabold">{sortedProperties.length}</span> verified stays
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear filters ({activeFiltersCount})
              </button>
            )}
          </div>

          {/* Center: Price & Tax Breakdown Toggle */}
          <div className="w-full lg:w-auto">
            <PriceTaxToggle
              showTotalWithTaxes={showTotalWithTaxes}
              onToggle={setShowTotalWithTaxes}
              nightsCount={nightsCount}
            />
          </div>

          {/* Right: Sort and Mobile Filters */}
          <div className="flex items-center gap-3 self-end lg:self-auto">
            <div className="flex items-center border border-gray-200 rounded-xl px-3 h-11 bg-gray-50/50 hover:bg-gray-50 transition-colors">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mr-2 hidden sm:inline">Sort</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-0 outline-hidden p-0 text-sm font-bold text-gray-800 cursor-pointer focus:ring-0"
              >
                <option value="recommended">Featured Stays</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Guest Rating</option>
                <option value="altitude">Highest Altitude 🏔️</option>
              </select>
            </div>

            {/* Mobile Filter Button */}
            <Button 
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white h-11 px-4 text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" /> 
              Filters {activeFiltersCount > 0 && <span className="bg-emerald-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{activeFiltersCount}</span>}
            </Button>
          </div>

        </div>

        {/* 5. MAIN CONTENT LAYOUT (SIDEBAR FILTERS + HOTEL GRID) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* DESKTOP SIDEBAR FILTERS */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-20 bg-white border border-gray-200/80 rounded-3xl p-5 shadow-xs max-h-[85vh] overflow-y-auto premium-scroll">
            
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Refine Stays</h3>
              </div>
              {activeFiltersCount > 0 && (
                <button 
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-emerald-600 font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

            {/* Keyword Search */}
            <div className="mb-6">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Search Term</label>
              <div className="relative group">
                <Search className="w-4 h-4 text-gray-400 group-focus-within:text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                <Input
                  type="text"
                  placeholder="River, fireplace, villa..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11 border-gray-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl text-xs font-medium bg-gray-50/50 focus:bg-white"
                />
              </div>
            </div>

            {/* Price Tiers */}
            <div className="mb-6">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Price Per Night</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'all', label: 'All Rates' },
                  { id: 'budget', label: 'Under ₹3,500' },
                  { id: 'mid', label: '₹3,500 - ₹6,000' },
                  { id: 'premium', label: '₹6,000 - ₹10,000' },
                  { id: 'luxury', label: '₹10,000+' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setPriceTier(tier.id)}
                    className={`text-xs font-semibold py-2 px-2.5 rounded-xl border transition-all cursor-pointer ${
                      priceTier === tier.id
                        ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Himalayan Valleys & Regions */}
            <div className="mb-6">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Himalayan Valleys</label>
              <div className="flex flex-col gap-1.5">
                {regions.map((region) => {
                  const isChecked = selectedRegions.includes(region);
                  return (
                    <label 
                      key={region} 
                      className={`flex items-center justify-between text-xs cursor-pointer px-3 py-2 rounded-xl transition-colors ${
                        isChecked 
                          ? 'bg-emerald-50/70 text-emerald-900 font-bold border border-emerald-200' 
                          : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleRegion(region)}
                          className="sr-only"
                        />
                        <div 
                          className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all duration-200 shrink-0 ${
                            isChecked 
                              ? 'bg-emerald-600 border-emerald-600 text-white' 
                              : 'bg-white border-gray-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{region}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full font-bold">
                        {getRegionCount(region)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Property Types */}
            <div className="mb-6">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Dwelling Type</label>
              <div className="flex flex-col gap-1.5">
                {stayTypes.map((type) => {
                  const isChecked = selectedTypes.includes(type);
                  const displayType = type.toUpperCase() === 'HOMESAYS' ? 'Homestay' : type.toLowerCase().replace('_', ' ');
                  return (
                    <label 
                      key={type} 
                      className={`flex items-center justify-between text-xs cursor-pointer px-3 py-2 rounded-xl transition-colors ${
                        isChecked 
                          ? 'bg-emerald-50/70 text-emerald-900 font-bold border border-emerald-200' 
                          : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleType(type)}
                          className="sr-only"
                        />
                        <div 
                          className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all duration-200 shrink-0 ${
                            isChecked 
                              ? 'bg-emerald-600 border-emerald-600 text-white' 
                              : 'bg-white border-gray-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="capitalize">{displayType}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full font-bold">
                        {getTypeCount(type)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Quick Himalayan Perks */}
            <div className="pt-4 border-t border-gray-100">
              <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100/80">
                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Pahadi Basera Guarantee
                </span>
                <p className="text-[11px] text-emerald-700/90 leading-relaxed">
                  Every property is personally inspected for verified heating, clean spring water, and authentic hospitality.
                </p>
              </div>
            </div>

          </aside>

          {/* MAIN PROPERTY GRID (3 COLUMNS) */}
          <main className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div key={idx} className="bg-white rounded-3xl border border-gray-200/80 p-4 space-y-3 animate-pulse">
                    <div className="w-full aspect-[4/3] bg-gray-200 rounded-2xl" />
                    <div className="h-4 w-1/3 bg-gray-200 rounded-md" />
                    <div className="h-5 w-3/4 bg-gray-200 rounded-md" />
                    <div className="h-3 w-1/2 bg-gray-200 rounded-md" />
                    <div className="h-10 w-full bg-gray-200 rounded-xl mt-4" />
                  </div>
                ))}
              </div>
            ) : sortedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedProperties.map((property) => (
                  <PropertyGridCard
                    key={property.id}
                    property={property}
                    showTotalWithTaxes={showTotalWithTaxes}
                    nightsCount={nightsCount}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-gray-200/80 p-12 text-center">
                <Compass className="w-12 h-12 text-emerald-600 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Stays Found</h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
                  We couldn't find any stays matching your selected criteria. Try adjusting your filters or search terms.
                </p>
                <Button 
                  onClick={handleResetFilters}
                  className="rounded-full bg-zinc-900 hover:bg-emerald-600 text-white px-6 font-bold text-xs"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </main>

        </div>

      </div>

      {/* MOBILE FILTER MODAL DRAWER */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-gray-900 text-base">Filter Stays</h3>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Price Tiers */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Price Per Night</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'All Rates' },
                  { id: 'budget', label: 'Under ₹3,500' },
                  { id: 'mid', label: '₹3,500 - ₹6,000' },
                  { id: 'premium', label: '₹6,000 - ₹10,000' },
                  { id: 'luxury', label: '₹10,000+' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setPriceTier(tier.id)}
                    className={`text-xs font-semibold py-2 px-3 rounded-xl border ${
                      priceTier === tier.id
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white border-gray-200 text-gray-600'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Apply Action */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                onClick={handleResetFilters}
                className="flex-1 rounded-xl font-bold text-xs"
              >
                Reset
              </Button>
              <Button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Show Stays ({sortedProperties.length})
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function PropertiesGridPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fcfbf9]" />}>
      <PropertiesGridContent />
    </Suspense>
  );
}
