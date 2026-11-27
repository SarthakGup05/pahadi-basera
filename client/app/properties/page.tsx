'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  X,
  Compass,
  RotateCcw,
  ShieldCheck,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PropertyItem, defaultProperties } from '@/lib/propertiesData';
import api from '@/lib/api';
import { DateRange } from 'react-day-picker';
import { addDays, differenceInCalendarDays } from 'date-fns';

import SearchHeroBar from '@/components/properties/SearchHeroBar';
import CategoryPillBar from '@/components/properties/CategoryPillBar';
import PriceTaxToggle from '@/components/properties/PriceTaxToggle';
import PropertyGridCard from '@/components/properties/PropertyGridCard';
import { HeadingUnderline } from '@/components/ui/ScrollReveal';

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

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-24 font-sans text-[#1f1b16] antialiased relative">
      {/* 1. Compact Editorial Catalog Header */}
      <section className="relative w-full bg-[#121513] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-himalayas.jpg"
            alt="Himalayan ridge and timber cottage"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121513] via-[#121513]/70 to-[#121513]/50 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#f4f1ea]/75 hover:text-[#f4f1ea] mb-4 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to home</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.02em] font-medium text-[#f4f1ea]">
            Himalayan stays
          </h1>
          <HeadingUnderline tone="light" />
          <p className="mt-2 text-sm sm:text-base text-[#f4f1ea]/80 max-w-xl">
            Handcrafted deodar chalets, wood-heated cottages, and verified family homestays across Himachal and Uttarakhand.
          </p>

          <div className="w-full mt-6">
            <SearchHeroBar
              destination={destination}
              onDestinationChange={setDestination}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
              guestsCount={guestsCount}
              onGuestsCountChange={setGuestsCount}
              onSearch={() => {
                const gridElem = document.getElementById('stays-grid-section');
                gridElem?.scrollIntoView({ behavior: 'smooth' });
              }}
              availableRegions={regions.length > 0 ? regions : ['Manali', 'Jibhi', 'Munsiyari', 'Chopta']}
            />
          </div>
        </div>
      </section>

      {/* 2. Sticky Category Filter Bar */}
      <div className="bg-[#fdfbf7] border-b border-[#1f1b16]/10 sticky top-0 z-30 py-3">
        <CategoryPillBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      <div id="stays-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 relative">
        {/* 3. Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#5e554a]">
              Showing{' '}
              <span className="font-mono font-medium tabular-nums text-[#1f1b16]">
                {sortedProperties.length}
              </span>{' '}
              verified stays
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs text-[#1e5c45] hover:underline font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Clear filters ({activeFiltersCount})</span>
              </button>
            )}
          </div>

          <div className="w-full lg:w-auto">
            <PriceTaxToggle
              showTotalWithTaxes={showTotalWithTaxes}
              onToggle={setShowTotalWithTaxes}
              nightsCount={nightsCount}
            />
          </div>

          <div className="flex items-center gap-3 self-end lg:self-auto">
            <div className="flex items-center border border-[#1f1b16]/15 rounded-lg px-3 h-10 bg-[#f7f4ee]">
              <span className="text-xs text-[#7b7266] mr-2 hidden sm:inline">Sort</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-0 outline-none p-0 text-xs font-medium text-[#1f1b16] cursor-pointer focus:ring-0"
              >
                <option value="recommended">Featured stays</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="rating">Guest rating</option>
                <option value="altitude">Highest altitude</option>
              </select>
            </div>

            <Button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 rounded-lg bg-[#1f1b16] hover:bg-[#1e5c45] text-[#fdfbf7] h-10 px-4 text-xs font-medium cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="font-mono text-[11px] tabular-nums bg-[#1e5c45] text-[#fdfbf7] px-1.5 py-0.5 rounded">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* 4. Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-20 bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#1f1b16]/8 mb-5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} />
                <h3 className="font-medium text-[#1f1b16] text-sm">Refine stays</h3>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#5e554a] hover:text-[#1e5c45] font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Keyword Search */}
            <div className="mb-6">
              <label className="block text-xs font-medium text-[#5e554a] mb-2">
                Search
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#7b7266] absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                />
                <Input
                  type="text"
                  placeholder="River, bukhari, villa..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-10 border-[#1f1b16]/15 focus:border-[#1e5c45] rounded-lg text-xs bg-[#f7f4ee] focus:bg-[#fdfbf7]"
                />
              </div>
            </div>

            {/* Price Tiers */}
            <div className="mb-6">
              <label className="block text-xs font-medium text-[#5e554a] mb-2">
                Nightly rate
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'all', label: 'All rates' },
                  { id: 'budget', label: 'Under ₹3,500' },
                  { id: 'mid', label: '₹3,500 – ₹6,000' },
                  { id: 'premium', label: '₹6,000 – ₹10,000' },
                  { id: 'luxury', label: '₹10,000+' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setPriceTier(tier.id)}
                    className={`text-xs font-medium py-2 px-2.5 rounded-lg border transition-colors duration-150 cursor-pointer ${
                      priceTier === tier.id
                        ? 'bg-[#1f1b16] border-[#1f1b16] text-[#fdfbf7]'
                        : 'bg-[#f7f4ee] border-[#1f1b16]/10 text-[#5e554a] hover:border-[#1f1b16]/25 hover:text-[#1f1b16]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Himalayan Valleys */}
            <div className="mb-6">
              <label className="block text-xs font-medium text-[#5e554a] mb-2">
                Himalayan valleys
              </label>
              <div className="flex flex-col gap-1">
                {regions.map((region) => {
                  const isChecked = selectedRegions.includes(region);
                  return (
                    <label
                      key={region}
                      className={`flex items-center justify-between text-xs cursor-pointer px-2.5 py-2 rounded-lg transition-colors ${
                        isChecked
                          ? 'bg-[#efe9df] text-[#1f1b16] font-medium'
                          : 'text-[#5e554a] hover:bg-[#f7f4ee]'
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
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                            isChecked
                              ? 'bg-[#1e5c45] border-[#1e5c45] text-[#fdfbf7]'
                              : 'bg-[#fdfbf7] border-[#1f1b16]/25'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </div>
                        <span>{region}</span>
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#7b7266]">
                        {getRegionCount(region)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Dwelling Types */}
            <div className="mb-6">
              <label className="block text-xs font-medium text-[#5e554a] mb-2">
                Stay type
              </label>
              <div className="flex flex-col gap-1">
                {stayTypes.map((type) => {
                  const isChecked = selectedTypes.includes(type);
                  const displayType =
                    type.toUpperCase() === 'HOMESAYS'
                      ? 'Homestay'
                      : type.toLowerCase().replace('_', ' ');
                  return (
                    <label
                      key={type}
                      className={`flex items-center justify-between text-xs cursor-pointer px-2.5 py-2 rounded-lg transition-colors ${
                        isChecked
                          ? 'bg-[#efe9df] text-[#1f1b16] font-medium'
                          : 'text-[#5e554a] hover:bg-[#f7f4ee]'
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
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                            isChecked
                              ? 'bg-[#1e5c45] border-[#1e5c45] text-[#fdfbf7]'
                              : 'bg-[#fdfbf7] border-[#1f1b16]/25'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </div>
                        <span className="capitalize">{displayType}</span>
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#7b7266]">
                        {getTypeCount(type)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#1f1b16]/8">
              <div className="p-3.5 bg-[#f7f4ee] rounded-xl border border-[#1f1b16]/8">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#1f1b16] mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} />
                  <span>Verified stays</span>
                </span>
                <p className="text-xs text-[#5e554a] leading-5">
                  Every property is inspected for winter heating, clean spring water, and host reliability.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Property Grid */}
          <main className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/8 p-2 space-y-3"
                  >
                    <div className="w-full aspect-[4/3] bg-[#efe9df] rounded-xl" />
                    <div className="p-2 space-y-2">
                      <div className="h-3 w-1/3 bg-[#efe9df] rounded" />
                      <div className="h-4 w-3/4 bg-[#efe9df] rounded" />
                      <div className="h-3 w-1/2 bg-[#efe9df] rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : sortedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {sortedProperties.map((property, idx) => (
                  <PropertyGridCard
                    key={property.id}
                    property={property}
                    showTotalWithTaxes={showTotalWithTaxes}
                    nightsCount={nightsCount}
                    revealIndex={idx}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-12 text-center">
                <Compass className="w-8 h-8 text-[#7b7266] mx-auto mb-3" strokeWidth={1.5} />
                <h3 className="text-xl font-medium text-[#1f1b16] mb-2">
                  No stays match these filters
                </h3>
                <p className="text-sm text-[#5e554a] max-w-md mx-auto mb-6">
                  Try clearing one or more filters to explore other valleys and homestays.
                </p>
                <Button
                  onClick={handleResetFilters}
                  className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] px-5 h-10 text-xs font-medium cursor-pointer"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 bg-[#121513]/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#fdfbf7] w-full max-w-lg rounded-t-2xl sm:rounded-2xl p-6 max-h-[85vh] overflow-y-auto border border-[#1f1b16]/10">
            <div className="flex items-center justify-between pb-4 border-b border-[#1f1b16]/10 mb-4">
              <h3 className="font-medium text-[#1f1b16] text-base">Filter stays</h3>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#f7f4ee] flex items-center justify-center text-[#5e554a] hover:text-[#1f1b16] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-medium text-[#5e554a] mb-2">
                Nightly rate
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'All rates' },
                  { id: 'budget', label: 'Under ₹3,500' },
                  { id: 'mid', label: '₹3,500 – ₹6,000' },
                  { id: 'premium', label: '₹6,000 – ₹10,000' },
                  { id: 'luxury', label: '₹10,000+' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setPriceTier(tier.id)}
                    className={`text-xs font-medium py-2 px-3 rounded-lg border cursor-pointer ${
                      priceTier === tier.id
                        ? 'bg-[#1f1b16] text-[#fdfbf7] border-[#1f1b16]'
                        : 'bg-[#f7f4ee] border-[#1f1b16]/10 text-[#5e554a]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-[#1f1b16]/10">
              <Button
                variant="outline"
                onClick={handleResetFilters}
                className="flex-1 rounded-lg border-[#1f1b16]/15 text-xs font-medium h-10 cursor-pointer"
              >
                Reset
              </Button>
              <Button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium h-10 cursor-pointer"
              >
                Show stays ({sortedProperties.length})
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
    <Suspense fallback={<div className="min-h-screen bg-[#f7f4ee]" />}>
      <PropertiesGridContent />
    </Suspense>
  );
}
