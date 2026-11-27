'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Plus,
  Minus,
  CloudSnow,
  Flame,
  Trees,
  Waves,
  Dog,
  Laptop,
  X,
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { format, addDays, differenceInCalendarDays } from 'date-fns';

const SUGGESTED_REGIONS = [
  { name: 'Chopta', state: 'Uttarakhand', altitude: '2,680 m', tag: 'Snow & Treks' },
  { name: 'Jibhi', state: 'Himachal Pradesh', altitude: '1,600 m', tag: 'Pine Forest & Waterfalls' },
  { name: 'Manali', state: 'Himachal Pradesh', altitude: '2,050 m', tag: 'Alpine Valley' },
  { name: 'Munsiyari', state: 'Uttarakhand', altitude: '2,200 m', tag: 'Panchachuli Peaks' },
  { name: 'Dharamshala', state: 'Himachal Pradesh', altitude: '1,457 m', tag: 'Dhauladhar Views' },
  { name: 'Kasol & Tosh', state: 'Himachal Pradesh', altitude: '1,580 m', tag: 'Parvati River' },
];

const HIMALAYAN_VIBES = [
  { label: 'Bukhari fireplaces', icon: Flame, query: 'bukhari' },
  { label: 'Snow peaks (2,400 m+)', icon: CloudSnow, query: 'snow' },
  { label: 'Pine forests', icon: Trees, query: 'forest' },
  { label: 'Riverside streams', icon: Waves, query: 'riverside' },
  { label: 'Pet friendly', icon: Dog, query: 'pet' },
  { label: 'Work from mountains', icon: Laptop, query: 'workation' },
];

const RIDGE_CONDITIONS = [
  { region: 'Chopta', elevation: '2,680 m', note: 'Fresh snow on Tungnath ridge, bukhari heaters active' },
  { region: 'Munsiyari', elevation: '2,200 m', note: 'Clear dark sky forecast tonight across Panchachuli' },
  { region: 'Jibhi', elevation: '1,600 m', note: 'Riverside cedar chalets open, 14°C afternoon sun' },
  { region: 'Manali', elevation: '2,050 m', note: 'All-weather road clear, 86% of weekend chalets booked' },
];

const SearchBox = () => {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'where' | 'dates' | 'who' | null>(null);
  const [location, setLocation] = useState('');
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);

  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => ({
    from: addDays(new Date(), 3),
    to: addDays(new Date(), 6),
  }));

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  const [conditionIndex, setConditionIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setConditionIndex((prev) => (prev + 1) % RIDGE_CONDITIONS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const totalGuests = adults + children;
  const nights =
    dateRange?.from && dateRange?.to
      ? Math.max(1, differenceInCalendarDays(dateRange.to, dateRange.from))
      : 0;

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

  const currentCondition = RIDGE_CONDITIONS[conditionIndex];

  return (
    <div className="w-full relative z-30">
      {/* Stay filter tabs */}
      <div className="hidden sm:flex items-center gap-2 mb-3 flex-wrap">
        {HIMALAYAN_VIBES.map((vibe) => {
          const Icon = vibe.icon;
          const isSelected = selectedVibe === vibe.query;
          return (
            <button
              key={vibe.query}
              type="button"
              onClick={() => handleVibeClick(vibe.query)}
              className={`inline-flex items-center gap-2 h-8 px-3 rounded-lg text-xs font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer border ${
                isSelected
                  ? 'bg-[#f4f1ea] text-[#121513] border-[#f4f1ea]'
                  : 'bg-[#121513]/65 hover:bg-[#121513]/85 text-[#f4f1ea]/85 border-[#f4f1ea]/15 hover:border-[#f4f1ea]/30 backdrop-blur-sm'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isSelected ? 'text-[#1e5c45]' : 'text-[#c2bdb3]'
                }`}
                strokeWidth={1.5}
              />
              <span>{vibe.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main search bar */}
      <div className="w-full bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 shadow-[0_12px_32px_rgba(18,21,19,0.28)] p-2 flex flex-col sm:flex-row sm:items-center gap-2">
        {/* Where */}
        <div className="flex-[1.3] relative min-w-0">
          <Popover open={activeTab === 'where'} onOpenChange={(open) => setActiveTab(open ? 'where' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center justify-between gap-2 px-4 py-2 rounded-lg text-left transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  activeTab === 'where' ? 'bg-[#efe9df]' : 'hover:bg-[#f7f4ee]'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-medium text-[#5e554a]">
                    Where
                  </span>
                  <span className="block text-sm font-medium text-[#1f1b16] truncate">
                    {location ? `${location}, Himalayas` : 'Select valley'}
                  </span>
                </div>
                {location && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocation('');
                    }}
                    className="p-1 text-[#7b7266] hover:text-[#1f1b16] hover:bg-[#efe9df] rounded-md transition-colors shrink-0"
                    aria-label="Clear destination"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                )}
              </button>
            </PopoverTrigger>

            <PopoverContent
              className="w-[92vw] sm:w-[420px] p-4 bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl shadow-[0_16px_40px_rgba(18,21,19,0.16)] z-[1000] overflow-hidden"
              align="start"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#1f1b16]/8 mb-3">
                <div>
                  <h4 className="text-sm font-medium text-[#1f1b16]">Himalayan valleys</h4>
                  <p className="text-xs text-[#7b7266]">Verified stays across Himachal & Uttarakhand</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#5e554a]">
                  1,450–2,680 m
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
                {SUGGESTED_REGIONS.map((r) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => {
                      setLocation(r.name);
                      setActiveTab('dates');
                    }}
                    className="p-3 rounded-lg border border-[#1f1b16]/8 hover:border-[#1e5c45]/40 hover:bg-[#f7f4ee] text-left transition-colors duration-150 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-medium text-[#1f1b16] truncate">
                        {r.name}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#1e5c45] shrink-0">
                        {r.altitude}
                      </span>
                    </div>
                    <span className="text-xs text-[#7b7266] block truncate">{r.tag}</span>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="hidden sm:block w-px h-8 bg-[#1f1b16]/10 shrink-0" />

        {/* Dates */}
        <div className="flex-[1.5] relative min-w-0">
          <Popover open={activeTab === 'dates'} onOpenChange={(open) => setActiveTab(open ? 'dates' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center justify-between gap-2 px-4 py-2 rounded-lg text-left transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  activeTab === 'dates' ? 'bg-[#efe9df]' : 'hover:bg-[#f7f4ee]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-[#5e554a]">
                    Dates
                  </span>
                  <span className="block text-sm font-medium text-[#1f1b16] truncate tabular-nums">
                    {dateRange?.from && dateRange?.to
                      ? `${format(dateRange.from, 'MMM d')} – ${format(dateRange.to, 'MMM d')}`
                      : dateRange?.from
                      ? format(dateRange.from, 'MMM d, yyyy')
                      : 'Select dates'}
                  </span>
                </div>

                {nights > 0 && (
                  <span className="font-mono text-xs tabular-nums text-[#5e554a] shrink-0">
                    {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                )}
              </button>
            </PopoverTrigger>

            <PopoverContent
              className="w-auto p-4 sm:p-5 bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl shadow-[0_16px_40px_rgba(18,21,19,0.16)] z-[1000] overflow-hidden"
              align="center"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#1f1b16]/8 mb-3 gap-2">
                <div>
                  <h4 className="text-sm font-medium text-[#1f1b16]">Stay dates</h4>
                  <p className="text-xs text-[#7b7266]">Select check-in and check-out</p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => applyPreset('thisWeekend')}
                    className="h-8 px-3 rounded-lg text-xs font-medium bg-[#f7f4ee] text-[#1f1b16] hover:bg-[#efe9df] transition-colors cursor-pointer"
                  >
                    This weekend
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('nextWeekend')}
                    className="h-8 px-3 rounded-lg text-xs font-medium bg-[#f7f4ee] text-[#1f1b16] hover:bg-[#efe9df] transition-colors cursor-pointer"
                  >
                    Next weekend
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('oneWeek')}
                    className="h-8 px-3 rounded-lg text-xs font-medium bg-[#f7f4ee] text-[#1f1b16] hover:bg-[#efe9df] transition-colors cursor-pointer"
                  >
                    7-day stay
                  </button>
                </div>
              </div>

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
                className="rounded-xl"
              />

              <div className="mt-3 pt-3 border-t border-[#1f1b16]/8 flex items-center justify-between text-xs text-[#5e554a]">
                <span className="flex items-center gap-2">
                  <CloudSnow className="w-4 h-4 text-[#7b7266]" strokeWidth={1.5} />
                  Bukhari wood heating active across stays
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('who')}
                  className="font-medium text-[#1e5c45] hover:underline cursor-pointer"
                >
                  Set guests
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="hidden sm:block w-px h-8 bg-[#1f1b16]/10 shrink-0" />

        {/* Guests */}
        <div className="flex-[1.1] relative min-w-0">
          <Popover open={activeTab === 'who'} onOpenChange={(open) => setActiveTab(open ? 'who' : null)}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-left transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer min-w-0 ${
                  activeTab === 'who' ? 'bg-[#efe9df]' : 'hover:bg-[#f7f4ee]'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-medium text-[#5e554a]">
                    Guests
                  </span>
                  <span className="block text-sm font-medium text-[#1f1b16] truncate tabular-nums">
                    {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
                    {pets > 0 && `, ${pets} ${pets === 1 ? 'pet' : 'pets'}`}
                  </span>
                </div>
              </button>
            </PopoverTrigger>

            <PopoverContent
              className="w-80 p-4 bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl shadow-[0_16px_40px_rgba(18,21,19,0.16)] z-[1000]"
              align="end"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#1f1b16]/8">
                  <div>
                    <h4 className="text-sm font-medium text-[#1f1b16]">Adults</h4>
                    <p className="text-xs text-[#7b7266]">Ages 13 and above</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                      disabled={adults <= 1}
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/15 flex items-center justify-center text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Decrease adults"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <span className="text-sm font-medium text-[#1f1b16] w-5 text-center tabular-nums">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((prev) => Math.min(16, prev + 1))}
                      disabled={adults >= 16}
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/15 flex items-center justify-center text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Increase adults"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-[#1f1b16]/8">
                  <div>
                    <h4 className="text-sm font-medium text-[#1f1b16]">Children</h4>
                    <p className="text-xs text-[#7b7266]">Ages 2 to 12</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
                      disabled={children <= 0}
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/15 flex items-center justify-center text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Decrease children"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <span className="text-sm font-medium text-[#1f1b16] w-5 text-center tabular-nums">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => Math.min(8, prev + 1))}
                      disabled={children >= 8}
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/15 flex items-center justify-center text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Increase children"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <h4 className="text-sm font-medium text-[#1f1b16]">Pets</h4>
                    <p className="text-xs text-[#7b7266]">Pet-friendly homestays</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPets((prev) => Math.max(0, prev - 1))}
                      disabled={pets <= 0}
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/15 flex items-center justify-center text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Decrease pets"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <span className="text-sm font-medium text-[#1f1b16] w-5 text-center tabular-nums">
                      {pets}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPets((prev) => Math.min(3, prev + 1))}
                      disabled={pets >= 3}
                      className="w-8 h-8 rounded-lg border border-[#1f1b16]/15 flex items-center justify-center text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      aria-label="Increase pets"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab(null)}
                  className="w-full rounded-lg bg-[#1f1b16] hover:bg-[#1e5c45] text-[#fdfbf7] font-medium text-sm h-10 mt-2 cursor-pointer transition-colors duration-150"
                >
                  Confirm ({totalGuests} {totalGuests === 1 ? 'guest' : 'guests'})
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveTab(null);
              handleSearch();
            }}
            className="w-full sm:w-auto h-12 px-5 rounded-lg bg-[#1e5c45] hover:bg-[#164634] active:scale-[0.98] text-[#fdfbf7] text-sm font-medium flex items-center justify-center gap-2 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            <Search className="w-4 h-4" strokeWidth={1.5} />
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Quiet Ridge Condition & Elevation Signature */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#f4f1ea]/75 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a] shrink-0" />
          <span className="font-mono tabular-nums text-[#f4f1ea]/90 shrink-0">
            {currentCondition.region} · {currentCondition.elevation}
          </span>
          <span className="text-[#f4f1ea]/40">—</span>
          <span className="truncate">{currentCondition.note}</span>
        </div>
        <span className="font-mono tabular-nums text-[#f4f1ea]/65 hidden md:inline">
          86% of weekend chalets booked
        </span>
      </div>
    </div>
  );
};

export default SearchBox;
