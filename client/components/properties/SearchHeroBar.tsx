'use client';

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Minus, 
  Plus, 
  Sparkles,
  Flame,
  CloudSnow,
  Car,
  Clock,
  Compass,
  X
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { format, differenceInCalendarDays, addDays } from 'date-fns';
import { Button } from '@/components/ui/button';

interface SearchHeroBarProps {
  destination: string;
  onDestinationChange: (val: string) => void;
  dateRange: DateRange | undefined;
  onDateRangeChange: (range: DateRange | undefined) => void;
  guestsCount: number;
  onGuestsCountChange: (count: number) => void;
  onSearch: () => void;
  availableRegions?: string[];
}

// Himalayan destination cards with photos and altitude
const HIMALAYAN_DESTINATIONS = [
  {
    name: 'All Himalayas',
    region: 'Flexible Stays',
    desc: 'Explore all mountain valleys & ridges',
    altitude: '1,500m - 3,400m',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=300&auto=format&fit=crop',
    tag: 'All Regions'
  },
  {
    name: 'Manali',
    region: 'Kullu Valley',
    desc: 'Old Manali deodar forests & cedar cafes',
    altitude: '2,050m',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=300&auto=format&fit=crop',
    tag: 'High Demand'
  },
  {
    name: 'Jibhi',
    region: 'Tirthan Valley',
    desc: 'Trout streams, waterfalls & pine silence',
    altitude: '1,600m',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=300&auto=format&fit=crop',
    tag: 'Trending'
  },
  {
    name: 'Chopta',
    region: 'Garhwal Himalayas',
    desc: 'Tungnath snow peaks & Chandrashila summit',
    altitude: '2,700m',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=300&auto=format&fit=crop',
    tag: 'Snow Peaks'
  },
  {
    name: 'Munsiyari',
    region: 'Kumaon Border',
    desc: 'Panchachuli 5 peaks & dark-sky stargazing',
    altitude: '2,280m',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=300&auto=format&fit=crop',
    tag: 'Stargazing'
  },
  {
    name: 'Dharamshala',
    region: 'Kangra Valley',
    desc: 'Dhauladhar snow ridge, monasteries & tea gardens',
    altitude: '1,457m',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=300&auto=format&fit=crop',
    tag: 'Peaceful'
  }
];

// Live happenings ticker messages
const LIVE_HAPPENINGS = [
  { text: '42 explorers reserved stays in Manali & Jibhi today', icon: <Flame className="w-3.5 h-3.5 text-rose-500" /> },
  { text: 'Fresh snow reported at Chopta & Tungnath (3,200m) ❄️', icon: <CloudSnow className="w-3.5 h-3.5 text-sky-400" /> },
  { text: 'Chandigarh-Manali expressway roads clear for sedans & 4x4s', icon: <Car className="w-3.5 h-3.5 text-emerald-500" /> },
  { text: 'Weekend wooden chalets are 82% booked across Himachal', icon: <Clock className="w-3.5 h-3.5 text-amber-500" /> },
  { text: 'Dark sky forecast: Clear celestial galaxy view tonight at Munsiyari', icon: <Sparkles className="w-3.5 h-3.5 text-purple-400" /> }
];

export default function SearchHeroBar({
  destination,
  onDestinationChange,
  dateRange,
  onDateRangeChange,
  guestsCount,
  onGuestsCountChange,
  onSearch,
}: SearchHeroBarProps) {
  const [activeTab, setActiveTab] = useState<'where' | 'dates' | 'who' | null>(null);
  const [tickerIdx, setTickerIdx] = useState(0);

  // Sub-guest breakdown
  const [adults, setAdults] = useState(Math.max(1, guestsCount));
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  // Synchronize total guests count
  useEffect(() => {
    onGuestsCountChange(adults + children);
  }, [adults, children, onGuestsCountChange]);

  // Rotate live happening signals every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % LIVE_HAPPENINGS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const nights = dateRange?.from && dateRange?.to
    ? Math.max(1, differenceInCalendarDays(dateRange.to, dateRange.from))
    : 0;

  // Preset Date helpers
  const applyPreset = (type: 'thisWeekend' | 'nextWeekend' | 'oneWeek') => {
    const today = new Date();
    const day = today.getDay();
    if (type === 'thisWeekend') {
      const daysToFri = (5 - day + 7) % 7 || 7;
      const fri = addDays(today, daysToFri);
      onDateRangeChange({ from: fri, to: addDays(fri, 2) });
    } else if (type === 'nextWeekend') {
      const daysToFri = (5 - day + 7) % 7 || 7;
      const nextFri = addDays(today, daysToFri + 7);
      onDateRangeChange({ from: nextFri, to: addDays(nextFri, 2) });
    } else if (type === 'oneWeek') {
      const tomorrow = addDays(today, 1);
      onDateRangeChange({ from: tomorrow, to: addDays(tomorrow, 7) });
    }
  };

  const handleDestinationSelect = (destName: string) => {
    if (destName === 'All Himalayas') {
      onDestinationChange('');
    } else {
      onDestinationChange(destName);
    }
    setActiveTab('dates');
  };

  return (
    <div className="w-full max-w-[820px] mx-auto flex flex-col items-center gap-3">
      
      {/* ── ULTRA-SLEEK AIRBNB CAPSULE SEARCH BAR (STRICTLY 1 ROW) ── */}
      <div className="w-full bg-white rounded-full border border-gray-200/90 shadow-[0_8px_28px_-6px_rgba(0,0,0,0.12)] hover:shadow-[0_14px_36px_-6px_rgba(0,0,0,0.18)] transition-all duration-300 p-1.5 flex items-center justify-between">
        
        {/* ============================================================== */}
        {/* 1. WHERE: DESTINATION PICKER */}
        {/* ============================================================== */}
        <div className="flex-[1.2] relative min-w-0">
          <Popover open={activeTab === 'where'} onOpenChange={(open) => setActiveTab(open ? 'where' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 rounded-full text-left transition-all duration-200 cursor-pointer ${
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
                    {destination ? destination : 'Search destinations'}
                  </span>
                </div>
                {destination && (
                  <span 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDestinationChange('');
                    }}
                    className="p-1 text-gray-400 hover:text-red-500 hover:bg-gray-200 rounded-full transition-colors shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </span>
                )}
              </button>
            </PopoverTrigger>

            <PopoverContent 
              className="w-[92vw] sm:w-[440px] p-4 bg-white border border-gray-100 rounded-3xl shadow-2xl z-[1000] overflow-hidden" 
              align="start"
            >
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Explore Himalayan Regions</h4>
                  <p className="text-[11px] text-gray-400">Pick a valley for curated chalets and homestays</p>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  6 Valleys
                </span>
              </div>

              {/* 2x3 Visual Destination Grid */}
              <div className="grid grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto premium-scroll p-1">
                {HIMALAYAN_DESTINATIONS.map((dest) => {
                  const isSelected = destination.toLowerCase() === dest.name.toLowerCase() || (!destination && dest.name === 'All Himalayas');
                  return (
                    <button
                      key={dest.name}
                      type="button"
                      onClick={() => handleDestinationSelect(dest.name)}
                      className={`group relative flex flex-col text-left rounded-2xl border p-2.5 transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-emerald-500 bg-emerald-50/40 ring-1 ring-emerald-500 shadow-sm' 
                          : 'border-gray-200/80 hover:border-gray-300 hover:bg-gray-50/80'
                      }`}
                    >
                      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-2 bg-gray-100">
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-zinc-900/90 backdrop-blur-md text-white text-[9px] font-bold rounded-md">
                          {dest.tag}
                        </span>
                        <span className="absolute bottom-1.5 right-1.5 text-white text-[10px] font-bold flex items-center gap-0.5">
                          <Compass className="w-3 h-3 text-emerald-400" /> {dest.altitude}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-gray-900 line-clamp-1 group-hover:text-emerald-600 transition-colors">
                        {dest.name}
                      </span>
                      <span className="text-[10px] text-gray-500 line-clamp-1">
                        {dest.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Delicate Hairline Divider */}
        <div className="w-[1px] h-7 bg-gray-200 shrink-0 mx-1" />

        {/* ============================================================== */}
        {/* 2. DATES: CHECK IN & OUT POPUP */}
        {/* ============================================================== */}
        <div className="flex-[1.4] relative min-w-0">
          <Popover open={activeTab === 'dates'} onOpenChange={(open) => setActiveTab(open ? 'dates' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 rounded-full text-left transition-all duration-200 cursor-pointer ${
                  activeTab === 'dates' 
                    ? 'bg-gray-100/90 shadow-xs' 
                    : 'hover:bg-gray-100/60'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-400">
                      Stay Dates
                    </span>
                    {nights > 0 && (
                      <span className="text-[9px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-md">
                        {nights} nights
                      </span>
                    )}
                  </div>
                  <span className="block text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {dateRange?.from ? (
                      dateRange.to ? (
                        `${format(dateRange.from, 'MMM dd')} - ${format(dateRange.to, 'MMM dd')}`
                      ) : (
                        `${format(dateRange.from, 'MMM dd')} - Pick checkout`
                      )
                    ) : (
                      'Add dates'
                    )}
                  </span>
                </div>
              </button>
            </PopoverTrigger>

            <PopoverContent 
              className="w-auto p-4 sm:p-5 bg-white border border-gray-100 rounded-3xl shadow-2xl z-[1000]" 
              align="center"
            >
              {/* Header & Quick Presets */}
              <div className="pb-3 border-b border-gray-100 mb-3">
                <div className="flex items-center justify-between mb-2.5">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Select Stay Dates</h4>
                    <p className="text-[11px] text-gray-400">Crisp mountain evenings & clear night skies</p>
                  </div>
                  {nights > 0 && (
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full">
                      {nights} Nights Selected
                    </span>
                  )}
                </div>

                {/* 1-Click Quick Presets */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mr-1">
                    Quick:
                  </span>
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
                    7-Day Retreat
                  </button>
                </div>
              </div>

              {/* Calendar */}
              <ShadcnCalendar
                mode="range"
                selected={dateRange}
                onSelect={(range) => {
                  onDateRangeChange(range);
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
                  <CloudSnow className="w-3.5 h-3.5 text-emerald-500" /> Bukhari heating active across stays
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

        {/* Delicate Hairline Divider */}
        <div className="w-[1px] h-7 bg-gray-200 shrink-0 mx-1" />

        {/* ============================================================== */}
        {/* 3. WHO: GUESTS COUNTER */}
        {/* ============================================================== */}
        <div className="flex-[1] relative min-w-0">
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
                    {adults + children} {(adults + children) === 1 ? 'Guest' : 'Guests'}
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

                {/* Mountain Pets */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-gray-900">Pets</h4>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        Pet Friendly
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">Bringing a mountain dog?</p>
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
                <Button
                  type="button"
                  onClick={() => setActiveTab(null)}
                  className="w-full rounded-2xl bg-zinc-900 hover:bg-emerald-600 text-white font-bold text-xs h-10 mt-2"
                >
                  Confirm Guests ({adults + children})
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* ============================================================== */}
        {/* 4. SLEEK CIRCULAR MAGNIFYING GLASS ACTION BUTTON (ZERO TEXT) */}
        {/* ============================================================== */}
        <div className="shrink-0 pr-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab(null);
              onSearch();
            }}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#10b981] hover:bg-[#0e9f6e] text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all cursor-pointer border-0"
            title="Search Stays"
            aria-label="Search"
          >
            <Search className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

      </div>

      {/* ── 2. LIVE HAPPENING HIMALAYAN TICKER STRIP ── */}
      <div className="flex items-center justify-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 shadow-xs text-[11px] text-white/90 animate-in fade-in slide-in-from-bottom-1 duration-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="font-extrabold uppercase tracking-wider text-[9px] text-emerald-300">
            Live
          </span>
          <span className="text-white/40">•</span>
          <span className="shrink-0">{LIVE_HAPPENINGS[tickerIdx].icon}</span>
          <span className="font-medium truncate max-w-[280px] sm:max-w-md">
            {LIVE_HAPPENINGS[tickerIdx].text}
          </span>
        </div>
      </div>

    </div>
  );
}
