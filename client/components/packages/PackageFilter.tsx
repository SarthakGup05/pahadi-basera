'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  MapPin, 
  Calendar, 
  Users, 
  Search, 
  SlidersHorizontal,
  Plus, 
  Minus,
  Check,
  X,
  Compass
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface PackageFilterProps {
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  selectedDuration: string;
  setSelectedDuration: (duration: string) => void;
  selectedGuests: number;
  setSelectedGuests: (guests: number) => void;
  selectedDifficulty: string;
  setSelectedDifficulty: (difficulty: string) => void;
  selectedVibe: string;
  setSelectedVibe: (vibe: string) => void;
}

const regions = [
  { id: 'All', name: 'All regions', image: '/images/hero-himalayas.jpg', description: 'Explore all Himalayan valleys' },
  { id: 'Uttarakhand', name: 'Uttarakhand', image: '/images/regions/munsiyari.jpg', description: 'High passes & stone retreats' },
  { id: 'Himachal', name: 'Himachal', image: '/images/regions/chopta.jpg', description: 'Pine valleys & cedar ridges' },
  { id: 'Kashmir', name: 'Kashmir', image: '/images/regions/auli.jpg', description: 'Alpine meadows & lakes' },
  { id: 'Sikkim', name: 'Sikkim', image: '/images/regions/kausani.jpg', description: 'Monasteries & tea hills' }
];

const durations = [
  { id: 'Any', name: 'Any Duration', desc: 'Flexible Dates' },
  { id: 'Short', name: '3-4 Days', desc: 'Weekend Retreats' },
  { id: 'Medium', name: '5-6 Days', desc: 'Classic Escapes' },
  { id: 'Long', name: '7+ Days', desc: 'Deep Expeditions' }
];

const vibes = [
  { id: 'All', name: 'All Vibes' },
  { id: 'Adventure', name: 'Adventure' },
  { id: 'Wellness', name: 'Wellness & Yoga' },
  { id: 'Celestial', name: 'Stargazing' },
  { id: 'Heritage', name: 'Culture' }
];

const difficulties = [
  { id: 'All', name: 'All Levels' },
  { id: 'Easy', name: 'Easy' },
  { id: 'Moderate', name: 'Moderate' },
  { id: 'Hard', name: 'Challenging' }
];

export default function PackageFilter({
  selectedRegion,
  setSelectedRegion,
  selectedDuration,
  setSelectedDuration,
  selectedGuests,
  setSelectedGuests,
  selectedDifficulty,
  setSelectedDifficulty,
  selectedVibe,
  setSelectedVibe
}: PackageFilterProps) {
  const [activeDropdown, setActiveDropdown] = useState<'region' | 'duration' | 'guests' | 'more' | null>(null);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  const [adults, setAdults] = useState(Math.max(1, selectedGuests));
  const [childrenCount, setChildrenCount] = useState(0);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    setSelectedGuests(adults + childrenCount);
  }, [adults, childrenCount, setSelectedGuests]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile modal is open to ensure absolute premium backdrop UX
  useEffect(() => {
    if (isMobileModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileModalOpen]);

  const handleDropdownToggle = (dropdown: 'region' | 'duration' | 'guests' | 'more') => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const clearAllFilters = () => {
    setSelectedRegion('All');
    setSelectedDuration('Any');
    setSelectedDifficulty('All');
    setSelectedVibe('All');
    setAdults(1);
    setChildrenCount(0);
    setSelectedGuests(1);
    setActiveDropdown(null);
  };

  const getRegionName = (id: string) => regions.find(r => r.id === id)?.name || 'Destination';
  const getDurationName = (id: string) => durations.find(d => d.id === id)?.name || 'Duration';
  const hasActiveFilters = selectedRegion !== 'All' || selectedDuration !== 'Any' || selectedDifficulty !== 'All' || selectedVibe !== 'All' || selectedGuests > 1;

  const renderGuestsCounter = () => (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between">
        <div>
          <span className="block text-sm font-semibold text-stone-850">Adults</span>
          <span className="block text-[11px] text-stone-400">Ages 13 or above</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setAdults(Math.max(1, adults - 1))}
            disabled={adults <= 1}
            className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-500 hover:border-[#10b981] hover:text-[#10b981] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-6 text-center text-xs font-bold text-stone-800 tabular-nums">{adults}</span>
          <button
            type="button"
            onClick={() => setAdults(adults + 1)}
            className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-500 hover:border-[#10b981] hover:text-[#10b981] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-stone-100 pt-3.5">
        <div>
          <span className="block text-sm font-semibold text-stone-850">Children</span>
          <span className="block text-[11px] text-stone-400">Ages 2 – 12</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
            disabled={childrenCount <= 0}
            className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-500 hover:border-[#10b981] hover:text-[#10b981] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-6 text-center text-xs font-bold text-stone-800 tabular-nums">{childrenCount}</span>
          <button
            type="button"
            onClick={() => setChildrenCount(childrenCount + 1)}
            className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-500 hover:border-[#10b981] hover:text-[#10b981] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  // Separate rendered Mobile Modal using React Portals
  const renderMobileModal = () => {
    if (!isMobileModalOpen || !mounted) return null;
    
    return createPortal(
      <div className="fixed inset-0 z-[99999] bg-[#f7f4ee] md:hidden flex flex-col animate-in slide-in-from-bottom duration-200 ease-out font-sans text-[#1f1b16]">
        
        {/* Header */}
        <div className="flex-none flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] bg-[#fdfbf7] border-b border-[#1f1b16]/10 relative z-20">
          <button 
            type="button"
            onClick={() => setIsMobileModalOpen(false)} 
            className="p-2 -ml-1 text-[#1f1b16] bg-[#efe9df] rounded-[8px] cursor-pointer hover:bg-[#e5ddd0] transition-colors border-0"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <span className="font-medium text-sm text-[#1f1b16]">Filter journeys</span>
          <button 
            type="button"
            onClick={clearAllFilters} 
            className="text-xs font-medium underline text-[#5e554a] cursor-pointer hover:text-[#1e5c45] border-0 bg-transparent"
          >
            Clear all
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-4 pb-12 flex flex-col gap-4">
          
          {/* Section 1: Where to? */}
          <div className="bg-[#fdfbf7] rounded-2xl p-4 border border-[#1f1b16]/10 text-left">
            <span className="block text-xs text-[#7b7266] mb-1">Step 1</span>
            <h3 className="text-base font-medium text-[#1f1b16] mb-3 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Where to
            </h3>
            
            <div className="flex overflow-x-auto gap-3 pb-1 no-scrollbar scroll-smooth">
              {regions.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setSelectedRegion(reg.id)}
                  className={`w-32 shrink-0 flex flex-col text-left rounded-[12px] overflow-hidden border transition-colors cursor-pointer bg-[#fdfbf7] ${
                    selectedRegion === reg.id 
                      ? 'border-[#1e5c45] ring-2 ring-[#1e5c45]/20' 
                      : 'border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                  }`}
                >
                  <div className="h-20 w-full relative overflow-hidden bg-[#efe9df]">
                    {selectedRegion === reg.id && (
                      <div className="absolute inset-0 bg-[#1e5c45]/15 flex items-center justify-center z-15">
                        <div className="w-6 h-6 rounded-full bg-[#1e5c45] flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 text-[#fdfbf7]" strokeWidth={2.5} />
                        </div>
                      </div>
                    )}
                    <img 
                      src={reg.image} 
                      alt={reg.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="p-2.5 bg-[#fdfbf7]">
                    <span className={`block text-xs font-medium leading-tight ${selectedRegion === reg.id ? 'text-[#1e5c45]' : 'text-[#1f1b16]'}`}>
                      {reg.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Stay Duration */}
          <div className="bg-[#fdfbf7] rounded-2xl p-4 border border-[#1f1b16]/10 text-left">
            <span className="block text-xs text-[#7b7266] mb-1">Step 2</span>
            <h3 className="text-base font-medium text-[#1f1b16] mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Duration
            </h3>
            
            <div className="grid grid-cols-2 gap-2.5">
              {durations.map((dur) => (
                <button
                  key={dur.id}
                  type="button"
                  onClick={() => setSelectedDuration(dur.id)}
                  className={`flex flex-col p-3 rounded-[10px] border text-left transition-colors cursor-pointer ${
                    selectedDuration === dur.id 
                      ? 'border-[#1e5c45] bg-[#efe9df]/60 text-[#1e5c45]' 
                      : 'border-[#1f1b16]/10 bg-[#fdfbf7] text-[#1f1b16] hover:bg-[#f7f4ee]'
                  }`}
                >
                  <span className={`text-sm font-medium ${selectedDuration === dur.id ? 'text-[#1e5c45]' : 'text-[#1f1b16]'}`}>
                    {dur.name}
                  </span>
                  <span className="text-xs text-[#7b7266] mt-0.5">{dur.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Travelers Count */}
          <div className="bg-[#fdfbf7] rounded-2xl p-4 border border-[#1f1b16]/10 text-left">
            <span className="block text-xs text-[#7b7266] mb-1">Step 3</span>
            <h3 className="text-base font-medium text-[#1f1b16] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Travellers
            </h3>
            {renderGuestsCounter()}
          </div>

          {/* Section 4: Advanced Vibe & Difficulty Filters */}
          <div className="bg-[#fdfbf7] rounded-2xl p-4 border border-[#1f1b16]/10 text-left space-y-4">
            <div className="flex flex-col gap-2">
              <span className="block text-xs text-[#7b7266]">Adventure vibe</span>
              <div className="flex flex-wrap gap-1.5">
                {vibes.map((vb) => (
                  <button
                    key={vb.id}
                    type="button"
                    onClick={() => setSelectedVibe(vb.id)}
                    className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer border ${
                      selectedVibe === vb.id
                        ? 'bg-[#1f1b16] text-[#fdfbf7] border-[#1f1b16]'
                        : 'bg-[#f7f4ee] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                    }`}
                  >
                    {vb.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full h-px bg-[#1f1b16]/8" />

            <div className="flex flex-col gap-2">
              <span className="block text-xs text-[#7b7266]">Difficulty level</span>
              <div className="flex flex-wrap gap-1.5">
                {difficulties.map((diff) => (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => setSelectedDifficulty(diff.id)}
                    className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors cursor-pointer border ${
                      selectedDifficulty === diff.id
                        ? 'bg-[#1e5c45] text-[#fdfbf7] border-[#1e5c45]'
                        : 'bg-[#f7f4ee] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                    }`}
                  >
                    {diff.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Fixed Footer Search Action */}
        <div className="flex-none p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#fdfbf7] border-t border-[#1f1b16]/10 relative z-20">
          <Button
            type="button"
            onClick={() => setIsMobileModalOpen(false)}
            className="w-full h-11 bg-[#1e5c45] hover:bg-[#174836] text-[#fdfbf7] rounded-[10px] font-medium text-sm flex items-center justify-center gap-2 border-0 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" strokeWidth={1.75} />
            Show expeditions
          </Button>
        </div>

      </div>,
      document.body
    );
  };

  return (
    <div className="w-full z-40 relative font-sans">
      
      {/* 1. MOBILE TRIGGER BUTTON (Visible only < md) */}
      <div className="md:hidden">
        <button 
          type="button"
          onClick={() => setIsMobileModalOpen(true)}
          className="w-full bg-[#fdfbf7] border border-[#1f1b16]/12 shadow-[0_8px_24px_rgba(18,21,19,0.2)] rounded-2xl p-3 flex items-center gap-3 hover:bg-[#f7f4ee] transition-colors duration-150 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-[10px] bg-[#1e5c45] flex items-center justify-center shrink-0 text-[#fdfbf7]">
            <Search className="w-4 h-4" strokeWidth={2} />
          </div>
          <div className="flex flex-col text-left flex-1 min-w-0">
            <span className="text-xs text-[#7b7266]">Filter expeditions</span>
            <span className="text-sm font-medium text-[#1f1b16] truncate">
              {selectedRegion === 'All' ? 'All regions' : getRegionName(selectedRegion)} · {getDurationName(selectedDuration)}
            </span>
          </div>
          
          <div className="flex items-center shrink-0 gap-2">
            <span className="text-xs font-medium text-[#5e554a] bg-[#efe9df] rounded-[6px] px-2.5 py-1 tabular-nums">
              {selectedGuests} {selectedGuests === 1 ? 'guest' : 'guests'}
            </span>
          </div>
        </button>
      </div>

      {/* 2. DESKTOP & TABLET SEARCH BAR (Visible md+) */}
      <div ref={filterRef} className="hidden md:block relative">
        <div className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/12 shadow-[0_12px_32px_rgba(18,21,19,0.28)] p-2 grid grid-cols-[1.2fr_1fr_0.9fr_1.1fr_auto] items-center gap-1 relative z-20">
          
          {/* Column 1: Where */}
          <button 
            type="button"
            onClick={() => handleDropdownToggle('region')} 
            className={`min-w-0 text-left py-2 px-4 rounded-[12px] transition-colors duration-150 hover:bg-[#efe9df]/70 cursor-pointer ${
              activeDropdown === 'region' ? 'bg-[#efe9df]' : ''
            }`}
          >
            <span className="block text-xs text-[#7b7266]">Where</span>
            <span className="block text-sm font-medium text-[#1f1b16] truncate">
              {selectedRegion === 'All' ? 'All regions' : getRegionName(selectedRegion)}
            </span>
          </button>

          {/* Column 2: Duration */}
          <button 
            type="button"
            onClick={() => handleDropdownToggle('duration')} 
            className={`min-w-0 text-left py-2 px-4 rounded-[12px] transition-colors duration-150 hover:bg-[#efe9df]/70 cursor-pointer border-l border-[#1f1b16]/8 ${
              activeDropdown === 'duration' ? 'bg-[#efe9df]' : ''
            }`}
          >
            <span className="block text-xs text-[#7b7266]">Duration</span>
            <span className="block text-sm font-medium text-[#1f1b16] truncate">
              {selectedDuration === 'Any' ? 'Any duration' : getDurationName(selectedDuration)}
            </span>
          </button>

          {/* Column 3: Travellers */}
          <button 
            type="button"
            onClick={() => handleDropdownToggle('guests')} 
            className={`min-w-0 text-left py-2 px-4 rounded-[12px] transition-colors duration-150 hover:bg-[#efe9df]/70 cursor-pointer border-l border-[#1f1b16]/8 ${
              activeDropdown === 'guests' ? 'bg-[#efe9df]' : ''
            }`}
          >
            <span className="block text-xs text-[#7b7266]">Travellers</span>
            <span className="block text-sm font-medium text-[#1f1b16] truncate tabular-nums">
              {selectedGuests} {selectedGuests === 1 ? 'guest' : 'guests'}
            </span>
          </button>

          {/* Column 4: Vibe & Level */}
          <button 
            type="button"
            onClick={() => handleDropdownToggle('more')} 
            className={`min-w-0 text-left py-2 px-4 rounded-[12px] transition-colors duration-150 hover:bg-[#efe9df]/70 cursor-pointer border-l border-[#1f1b16]/8 ${
              activeDropdown === 'more' ? 'bg-[#efe9df]' : ''
            }`}
          >
            <span className="block text-xs text-[#7b7266]">Vibe &amp; level</span>
            <span className="block text-sm font-medium text-[#1f1b16] truncate">
              {selectedVibe !== 'All' || selectedDifficulty !== 'All' ? 'Filters active' : 'All vibes & levels'}
            </span>
          </button>

          <div className="flex items-center gap-2 pl-2 shrink-0">
            {hasActiveFilters && (
              <button 
                type="button"
                onClick={clearAllFilters} 
                className="p-2 text-[#7b7266] hover:text-[#1f1b16] hover:bg-[#efe9df] rounded-[8px] transition-colors duration-150 cursor-pointer border-0 bg-transparent"
                title="Clear all active filters"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveDropdown(null)}
              className="h-11 px-4 rounded-[12px] bg-[#1e5c45] hover:bg-[#174836] text-[#fdfbf7] text-sm font-medium flex items-center justify-center gap-2 transition-colors duration-150 border-0 cursor-pointer"
            >
              <Search className="w-4 h-4" strokeWidth={1.75} />
              <span className="hidden lg:inline">Search</span>
            </button>
          </div>
        </div>

        {/* --- DESKTOP POPOVERS --- */}
        {activeDropdown === 'region' && (
          <div className="absolute top-[calc(100%+8px)] left-0 w-[min(580px,calc(100vw-2rem))] bg-[#fdfbf7] border border-[#1f1b16]/12 rounded-2xl p-5 shadow-[0_12px_32px_rgba(31,27,22,0.14)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
            <h3 className="text-xs font-medium text-[#7b7266] mb-3 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Select region
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {regions.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => { setSelectedRegion(reg.id); setActiveDropdown('duration'); }}
                  className={`group flex flex-col text-left rounded-[12px] overflow-hidden border transition-colors duration-150 cursor-pointer bg-[#fdfbf7] ${
                    selectedRegion === reg.id ? 'border-[#1e5c45] ring-2 ring-[#1e5c45]/20' : 'border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                  }`}
                >
                  <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#efe9df]">
                    <img src={reg.image} alt={reg.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-2.5">
                    <span className={`block text-xs font-medium leading-tight ${selectedRegion === reg.id ? 'text-[#1e5c45]' : 'text-[#1f1b16]'}`}>{reg.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeDropdown === 'duration' && (
          <div className="absolute top-[calc(100%+8px)] left-[20%] w-[min(330px,calc(100vw-2rem))] bg-[#fdfbf7] border border-[#1f1b16]/12 rounded-2xl p-5 shadow-[0_12px_32px_rgba(31,27,22,0.14)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
            <h3 className="text-xs font-medium text-[#7b7266] mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Choose duration
            </h3>
            <div className="flex flex-col gap-2">
              {durations.map((dur) => (
                <button
                  key={dur.id}
                  type="button"
                  onClick={() => { setSelectedDuration(dur.id); setActiveDropdown('guests'); }}
                  className={`flex items-center justify-between p-3 rounded-[10px] border text-left transition-colors duration-150 cursor-pointer ${
                    selectedDuration === dur.id 
                      ? 'border-[#1e5c45] bg-[#efe9df]/60 text-[#1e5c45]' 
                      : 'border-[#1f1b16]/8 hover:border-[#1f1b16]/20 bg-[#fdfbf7] text-[#1f1b16]'
                  }`}
                >
                  <div>
                    <span className={`block text-sm font-medium ${selectedDuration === dur.id ? 'text-[#1e5c45]' : 'text-[#1f1b16]'}`}>{dur.name}</span>
                    <span className="block text-xs text-[#7b7266] mt-0.5">{dur.desc}</span>
                  </div>
                  {selectedDuration === dur.id && <Check className="w-4 h-4 text-[#1e5c45]" strokeWidth={2} />}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeDropdown === 'guests' && (
          <div className="absolute top-[calc(100%+8px)] left-[42%] w-[min(330px,calc(100vw-2rem))] bg-[#fdfbf7] border border-[#1f1b16]/12 rounded-2xl p-5 shadow-[0_12px_32px_rgba(31,27,22,0.14)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
            <h3 className="text-xs font-medium text-[#7b7266] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Travellers count
            </h3>
            {renderGuestsCounter()}
          </div>
        )}

        {/* Unified Vibe & Difficulty Popover (Column 4) */}
        {activeDropdown === 'more' && (
          <div className="absolute top-[calc(100%+8px)] right-0 w-[min(400px,calc(100vw-2rem))] bg-[#fdfbf7] border border-[#1f1b16]/12 rounded-2xl p-5 shadow-[0_12px_32px_rgba(31,27,22,0.14)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left space-y-4">
            <h3 className="text-xs font-medium text-[#7b7266] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} /> Vibe &amp; difficulty
            </h3>
            
            <div className="flex flex-col gap-2">
              <span className="block text-xs text-[#7b7266]">Adventure vibe</span>
              <div className="flex flex-wrap gap-1.5">
                {vibes.map((vb) => (
                  <button
                    key={vb.id}
                    type="button"
                    onClick={() => setSelectedVibe(vb.id)}
                    className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors duration-150 cursor-pointer border ${
                      selectedVibe === vb.id
                        ? 'bg-[#1f1b16] text-[#fdfbf7] border-[#1f1b16]'
                        : 'bg-[#f7f4ee] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                    }`}
                  >
                    {vb.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full h-px bg-[#1f1b16]/8" />

            <div className="flex flex-col gap-2">
              <span className="block text-xs text-[#7b7266]">Difficulty level</span>
              <div className="flex flex-wrap gap-1.5">
                {difficulties.map((diff) => (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => setSelectedDifficulty(diff.id)}
                    className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors duration-150 cursor-pointer border ${
                      selectedDifficulty === diff.id
                        ? 'bg-[#1e5c45] text-[#fdfbf7] border-[#1e5c45]'
                        : 'bg-[#f7f4ee] text-[#5e554a] border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                    }`}
                  >
                    {diff.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Render Portal Mobile Modal */}
      {renderMobileModal()}

      {/* Hide Scrollbars CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}