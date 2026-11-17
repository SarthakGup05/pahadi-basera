'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Plus, 
  Minus, 
  Sparkles,
  CloudSnow,
  Flame,
  Trees,
  Waves,
  Dog,
  Laptop,
  Compass,
  X
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { format, addDays, differenceInCalendarDays } from 'date-fns';

const SUGGESTED_REGIONS = [
  { name: 'Chopta', state: 'Uttarakhand', altitude: '2,680m', tag: 'Snow & Treks' },
  { name: 'Jibhi', state: 'Himachal Pradesh', altitude: '1,600m', tag: 'Pine Forest & Waterfalls' },
  { name: 'Manali', state: 'Himachal Pradesh', altitude: '2,050m', tag: 'Alpine Valley' },
  { name: 'Munsiyari', state: 'Uttarakhand', altitude: '2,200m', tag: 'Panchachuli Peaks' },
  { name: 'Dharamshala', state: 'Himachal Pradesh', altitude: '1,457m', tag: 'Dhauladhar Views' },
  { name: 'Kasol & Tosh', state: 'Himachal Pradesh', altitude: '1,580m', tag: 'Parvati River' }
];

const HIMALAYAN_VIBES = [
  { label: 'Bukhari Fireplaces', icon: Flame, query: 'bukhari' },
  { label: 'Snow Peaks (2,400m+)', icon: CloudSnow, query: 'snow' },
  { label: 'Pine Forests', icon: Trees, query: 'forest' },
  { label: 'Riverside Streams', icon: Waves, query: 'riverside' },
  { label: 'Pet Friendly', icon: Dog, query: 'pet' },
  { label: 'Work from Mountains', icon: Laptop, query: 'workation' },
];

const LIVE_HIMALAYAN_UPDATES = [
  { text: 'Chopta: Fresh snowfall reported at Tungnath ridge • Bukhari heaters active', icon: '❄️' },
  { text: 'Munsiyari: Clear dark sky celestial Milky Way view forecast tonight', icon: '✨' },
  { text: 'Jibhi: Riverside cedar chalets reporting crystal blue streams & 14°C sunny afternoons', icon: '🌲' },
  { text: 'Manali: All-weather 4x4 road clear • 84% weekend chalets booked', icon: '🚗' },
];

const SearchBox = () => {
  const router = useRouter();

  // Search State
  const [activeTab, setActiveTab] = useState<'where' | 'dates' | 'who' | null>(null);
  const [location, setLocation] = useState('');
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);
  
  // Date Picker State using DateRange (default: upcoming weekend)
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => ({
    from: addDays(new Date(), 3),
    to: addDays(new Date(), 6)
  }));

  // Guest counters
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  // Live Ticker rotation
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % LIVE_HIMALAYAN_UPDATES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const totalGuests = adults + children;
  const nights = dateRange?.from && dateRange?.to
    ? Math.max(1, differenceInCalendarDays(dateRange.to, dateRange.from))
    : 0;

  // Preset quick date helpers
  const applyPreset = (type: 'thisWeekend' | 'nextWeekend' | 'oneWeek') => {
    const today = new Date();
    const day = today.getDay();
    if (type === 'thisWeekend') {
      const daysToFri = (5 - day + 7) % 7 || 7;
      const fri = addDays(today, daysToFri);
      setDateRange({ from: fri, to: addDays(fri, 2) });
    } else if (type === 'nextWeekend') {
      const daysToFri = (5 - day + 7) % 7 || 7;
      const nextFri = addDays(today, daysToFri + 7);
      setDateRange({ from: nextFri, to: addDays(nextFri, 2) });
    } else if (type === 'oneWeek') {
      const tomorrow = addDays(today, 1);
      setDateRange({ from: tomorrow, to: addDays(tomorrow, 7) });
    }
  };

  // Real Search Router
  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location.trim()) params.set('location', location.trim());
    if (dateRange?.from) params.set('checkIn', format(dateRange.from, 'yyyy-MM-dd'));
    if (dateRange?.to) params.set('checkOut', format(dateRange.to, 'yyyy-MM-dd'));
    if (totalGuests > 1) params.set('guests', totalGuests.toString());
    if (pets > 0) params.set('pets', pets.toString());
    if (selectedVibe) params.set('vibe', selectedVibe);

    const query = params.toString();
    router.push(query ? `/properties?${query}` : '/properties');
  };

  const handleVibeClick = (vibeQuery: string) => {
    if (selectedVibe === vibeQuery) {
      setSelectedVibe(null);
    } else {
      setSelectedVibe(vibeQuery);
      router.push(`/properties?vibe=${encodeURIComponent(vibeQuery)}`);
    }
  };

  return (
    <div className="w-full max-w-[860px] mx-auto transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] px-3 relative z-30">

      {/* ── 1. MOUNTAIN TRAVEL VIBE CHIPS (Airbnb / MMT Style) ── */}
      <div className="hidden sm:flex items-center justify-center gap-2 mb-3.5 flex-wrap">
        {HIMALAYAN_VIBES.map((vibe) => {
          const Icon = vibe.icon;
          const isSelected = selectedVibe === vibe.query;
          return (
            <button
              key={vibe.query}
              type="button"
              onClick={() => handleVibeClick(vibe.query)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all duration-300 cursor-pointer shadow-sm ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-emerald-500/20 scale-105'
                  : 'bg-black/35 hover:bg-black/55 text-white/90 border border-white/20 hover:border-white/40'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-200' : 'text-emerald-400'}`} />
              <span>{vibe.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── 2. ULTRA-SLEEK AIRBNB CAPSULE SEARCH BAR (STRICTLY 1 ROW ON DESKTOP/TABLET) ── */}
      <div className="w-full bg-white rounded-full border border-gray-200/90 shadow-[0_12px_36px_-6px_rgba(0,0,0,0.18)] hover:shadow-[0_18px_48px_-6px_rgba(0,0,0,0.22)] transition-all duration-300 p-1.5 flex items-center justify-between">
        
        {/* ============================================================== */}
        {/* 1. WHERE: DESTINATION PICKER */}
        {/* ============================================================== */}
        <div className="flex-[1.3] relative min-w-0">
          <Popover open={activeTab === 'where'} onOpenChange={(open) => setActiveTab(open ? 'where' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 rounded-full text-left transition-all duration-200 cursor-pointer ${
                  activeTab === 'where' 
                    ? 'bg-gray-100/90 shadow-xs' 
                    : 'hover:bg-gray-100/60'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-400">
                    Where
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {location ? `${location}, Himalayas` : 'Search destinations'}
                  </span>
                </div>
                {location && (
                  <span 
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocation('');
                    }}
                    className="p-1 text-gray-400 hover:text-red-500 hover:bg-gray-200 rounded-full transition-colors shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </span>
                )}
              </button>
            </PopoverTrigger>

            <PopoverContent 
              className="w-[92vw] sm:w-[420px] p-4 bg-white border border-gray-100 rounded-3xl shadow-2xl z-[1000] overflow-hidden" 
              align="start"
            >
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Explore Himalayan Valleys</h4>
                  <p className="text-[11px] text-gray-400">Handpicked retreats across Himachal & Uttarakhand</p>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  Popular
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto premium-scroll p-0.5">
                {SUGGESTED_REGIONS.map((r) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => {
                      setLocation(r.name);
                      setActiveTab('dates');
                    }}
                    className="p-2.5 rounded-2xl border border-gray-100 hover:border-emerald-300 hover:bg-emerald-50/40 text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {r.name}
                      </span>
                      <span className="text-[9px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded">
                        {r.altitude}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-400 block truncate">{r.tag}</span>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Hairline Divider */}
        <div className="w-[1px] h-7 bg-gray-200 shrink-0 mx-0.5 sm:mx-1" />

        {/* ============================================================== */}
        {/* 2. DATES: CHECK-IN & CHECK-OUT (POPUP CALENDAR) */}
        {/* ============================================================== */}
        <div className="flex-[1.6] relative min-w-0">
          <Popover open={activeTab === 'dates'} onOpenChange={(open) => setActiveTab(open ? 'dates' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center justify-between px-3 sm:px-5 py-2 rounded-full text-left transition-all duration-200 cursor-pointer ${
                  activeTab === 'dates' 
                    ? 'bg-gray-100/90 shadow-xs' 
                    : 'hover:bg-gray-100/60'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-400">
                    Dates
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {dateRange?.from && dateRange?.to ? (
                      `${format(dateRange.from, 'MMM d')} – ${format(dateRange.to, 'MMM d')}`
                    ) : dateRange?.from ? (
                      format(dateRange.from, 'MMM d, yyyy')
                    ) : (
                      'Add dates'
                    )}
                  </span>
                </div>

                {nights > 0 && (
                  <span className="ml-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold rounded-full shrink-0 hidden sm:inline-block">
                    {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                )}
              </button>
            </PopoverTrigger>

            <PopoverContent 
              className="w-auto p-4 sm:p-5 bg-white border border-gray-100 rounded-3xl shadow-2xl z-[1000] overflow-hidden" 
              align="center"
            >
              {/* Presets Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 mb-3 gap-2">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Select Stay Dates</h4>
                  <p className="text-[11px] text-gray-400">Pick check-in and check-out on the calendar</p>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => applyPreset('thisWeekend')}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    This Weekend 🏔️
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('nextWeekend')}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    Next Weekend
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('oneWeek')}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    7-Day Stay
                  </button>
                </div>
              </div>

              {/* Dual-month Calendar */}
              <ShadcnCalendar
                mode="range"
                selected={dateRange}
                onSelect={(range) => {
                  setDateRange(range);
                  if (range?.from && range?.to) {
                    setActiveTab('who');
                  }
                }}
                numberOfMonths={2}
                disabled={{ before: new Date() }}
                className="rounded-2xl"
              />

              {/* Footer */}
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                <span className="flex items-center gap-1.5 font-medium text-emerald-700">
                  <CloudSnow className="w-3.5 h-3.5 text-emerald-500" /> Bukhari wood heating active across stays
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('who')}
                  className="font-bold text-emerald-600 hover:underline cursor-pointer"
                >
                  Set Guests →
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Hairline Divider */}
        <div className="w-[1px] h-7 bg-gray-200 shrink-0 mx-0.5 sm:mx-1" />

        {/* ============================================================== */}
        {/* 3. WHO: GUESTS COUNTER */}
        {/* ============================================================== */}
        <div className="flex-[1.1] relative min-w-0">
          <Popover open={activeTab === 'who'} onOpenChange={(open) => setActiveTab(open ? 'who' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center gap-2 px-3 sm:px-5 py-2 rounded-full text-left transition-all duration-200 cursor-pointer min-w-0 ${
                  activeTab === 'who' 
                    ? 'bg-gray-100/90 shadow-xs' 
                    : 'hover:bg-gray-100/60'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-400">
                    Who
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {totalGuests} {totalGuests === 1 ? 'Guest' : 'Guests'}
                    {pets > 0 && `, ${pets}p`}
                  </span>
                </div>
              </button>
            </PopoverTrigger>

            <PopoverContent 
              className="w-80 p-5 bg-white border border-gray-100 rounded-3xl shadow-2xl z-[1000]" 
              align="end"
            >
              <div className="space-y-4">
                {/* Adults */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Adults</h4>
                    <p className="text-[11px] text-gray-400">Ages 13 and above</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                      disabled={adults <= 1}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold text-gray-900 w-4 text-center">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((prev) => Math.min(16, prev + 1))}
                      disabled={adults >= 16}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Children</h4>
                    <p className="text-[11px] text-gray-400">Ages 2 to 12</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
                      disabled={children <= 0}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold text-gray-900 w-4 text-center">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => Math.min(8, prev + 1))}
                      disabled={children >= 8}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Pets */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-gray-900">Pets</h4>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        Pet Friendly
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">Mountain dog along?</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPets((prev) => Math.max(0, prev - 1))}
                      disabled={pets <= 0}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold text-gray-900 w-4 text-center">
                      {pets}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPets((prev) => Math.min(3, prev + 1))}
                      disabled={pets >= 3}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Done button */}
                <button
                  type="button"
                  onClick={() => setActiveTab(null)}
                  className="w-full rounded-2xl bg-zinc-900 hover:bg-emerald-600 text-white font-bold text-xs h-10 mt-2 cursor-pointer transition-colors"
                >
                  Confirm Guests ({totalGuests})
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* ============================================================== */}
        {/* 4. SLEEK CIRCULAR MAGNIFYING GLASS ACTION BUTTON (ZERO TEXT) */}
        {/* ============================================================== */}
        <div className="shrink-0 pr-0.5 sm:pr-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab(null);
              handleSearch();
            }}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#10b981] hover:bg-[#0e9f6e] text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all cursor-pointer border-0"
            title="Search Himalayan Stays"
            aria-label="Search"
          >
            <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.75]" />
          </button>
        </div>

      </div>

      {/* ── 3. LIVE HAPPENING HIMALAYAN TICKER STRIP ── */}
      <div className="flex items-center justify-center mt-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-xs text-[11px] text-white/90 animate-in fade-in slide-in-from-bottom-1 duration-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="font-extrabold uppercase tracking-wider text-[9px] text-emerald-300">
            Live
          </span>
          <span className="text-white/40">•</span>
          <span className="shrink-0">{LIVE_HIMALAYAN_UPDATES[tickerIndex].icon}</span>
          <span className="font-medium truncate max-w-[280px] sm:max-w-md">
            {LIVE_HIMALAYAN_UPDATES[tickerIndex].text}
          </span>
        </div>
      </div>

    </div>
  );
};

export default SearchBox;
