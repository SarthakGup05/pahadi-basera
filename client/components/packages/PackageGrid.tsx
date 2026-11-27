'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { 
  Clock, 
  MapPin, 
  Flame, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Coffee, 
  Tent, 
  Compass as GuideIcon, 
  Car, 
  UtensilsCrossed,
  Info,
  Calendar,
  Users,
  Check,
  ShieldCheck,
  Plus,
  Minus,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { PackageItem, packagesList } from '@/lib/packagesData';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

// Dynamic icon mapping helper
const getIconComponent = (name: string) => {
  switch (name) {
    case 'Car': return Car;
    case 'UtensilsCrossed': return UtensilsCrossed;
    case 'Tent': return Tent;
    case 'Guide': return GuideIcon;
    case 'Sparkles': return Sparkles;
    case 'Coffee': return Coffee;
    default: return GuideIcon;
  }
};


interface PackageGridProps {
  region: string;
  duration: string;
  guests: number;
  difficulty: string;
  vibe: string;
  onReset: () => void;
}

export default function PackageGrid({
  region,
  duration,
  guests,
  difficulty,
  vibe,
  onReset
}: PackageGridProps) {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const { data } = await api.get<PackageItem[]>('/api/packages/get-all-packages');
        if (Array.isArray(data) && data.length > 0) {
          setPackages(data);
        } else {
          setPackages(packagesList);
        }
      } catch (err) {
        console.warn('Error fetching packages from DB, using defaults:', err);
        setPackages(packagesList);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPackages();
  }, []);

  // Booking Dialog states
  const [selectedPkg, setSelectedPkg] = useState<PackageItem | null>(null);
  const [travelers, setTravelers] = useState<number>(Math.max(1, guests));
  const [startDate, setStartDate] = useState<string>('2026-06-15');
  
  // Premium Extras Checklist
  const [extraTransit, setExtraTransit] = useState(false);
  const [extraChef, setExtraChef] = useState(false);
  const [extraSpa, setExtraSpa] = useState(false);
  
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Dynamic Filtering Logic
  const filteredPackages = packages.filter(pkg => {
    // 1. Region match
    if (region !== 'All' && pkg.region !== region) return false;

    // 2. Duration match
    if (duration !== 'Any') {
      const days = pkg.durationDays;
      if (duration === 'Short' && days > 4) return false;
      if (duration === 'Medium' && (days < 5 || days > 6)) return false;
      if (duration === 'Long' && days < 7) return false;
    }

    // 3. Guests capacity limit
    if (guests > pkg.maxGuests) return false;

    // 4. Difficulty level match
    if (difficulty !== 'All' && pkg.difficulty !== difficulty) return false;

    // 5. Vibe match
    if (vibe !== 'All' && pkg.vibe !== vibe) return false;

    return true;
  });

  const openBookingModal = (pkg: PackageItem) => {
    setSelectedPkg(pkg);
    setTravelers(Math.max(guests, 1));
    setExtraTransit(false);
    setExtraChef(false);
    setExtraSpa(false);
    setBookingSuccess(false);
  };

  // Quotation Math - Synchronized with the backend architecture!
  const calculateQuotation = () => {
    if (!selectedPkg) return { base: 0, services: 0, subtotal: 0, tax: 0, deposit: 0, grandTotal: 0 };
    
    // Multiplied base package cost based on travelers
    const baseCost = selectedPkg.price * travelers;
    
    // Add extra optional services subtotals
    let servicesCost = 0;
    if (extraTransit) servicesCost += 2500 * selectedPkg.durationDays; // ₹2,500/day
    if (extraChef) servicesCost += 1500 * selectedPkg.durationDays; // ₹1,500/day
    if (extraSpa) servicesCost += 3000 * travelers; // ₹3,000 per person flat
    
    const subtotal = baseCost + servicesCost;
    
    // 5% VAT / GST only on taxable items (base stay + services)
    const tax = Math.round(subtotal * 0.05);
    
    // Refundable Security Deposit remains strictly tax-exempt!
    const securityDeposit = 5000; 
    
    const grandTotal = subtotal + tax + securityDeposit;
    
    return {
      base: baseCost,
      services: servicesCost,
      subtotal,
      tax,
      deposit: securityDeposit,
      grandTotal
    };
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="rounded-2xl bg-[#fdfbf7] border border-[#1f1b16]/8 p-2.5 space-y-3"
          >
            <div className="w-full aspect-[16/10] rounded-xl bg-[#efe9df]" />
            <div className="p-2.5 space-y-2">
              <div className="h-3 bg-[#efe9df] rounded w-1/3" />
              <div className="h-5 bg-[#efe9df] rounded w-3/4" />
              <div className="h-3 bg-[#efe9df] rounded w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const quote = calculateQuotation();

  return (
    <div className="w-full relative z-20 font-sans">
      {/* Results count */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm text-[#5e554a]">
          Showing{' '}
          <span className="font-mono font-medium tabular-nums text-[#1f1b16]">
            {filteredPackages.length}
          </span>{' '}
          mountain expeditions
        </p>

        {(region !== 'All' || duration !== 'Any' || difficulty !== 'All' || vibe !== 'All' || guests > 1) && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-[#1e5c45] hover:underline transition-colors cursor-pointer self-start sm:self-auto"
          >
            Clear active filters
          </button>
        )}
      </div>

      {/* Larger 3-Column Grid with tight gutters */}
      {filteredPackages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPackages.map((pkg, idx) => (
            <ScrollReveal key={pkg.id} delay={(idx % 3) * 55}>
              <Link
                href={`/packages/${pkg.id}`}
                className="group h-full flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2.5 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              >
                {/* Larger Card Image */}
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden relative bg-[#efe9df]">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/75 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs text-[#f4f1ea]">
                    <span className="inline-flex items-center gap-1.5 font-medium truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#4cc38a] shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{pkg.location}</span>
                    </span>
                    {pkg.altitude && (
                      <span className="font-mono text-[11px] tabular-nums text-[#f4f1ea]/85 shrink-0">
                        {pkg.altitude}
                      </span>
                    )}
                  </div>
                </div>

                {/* Package Content */}
                <div className="p-3 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs text-[#7b7266] mb-2 pb-2 border-b border-[#1f1b16]/8">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#5e554a]" strokeWidth={1.5} />
                      <span>{pkg.duration}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#f7f4ee] border border-[#1f1b16]/8 text-[#5e554a] text-[11px]">
                      {pkg.difficulty}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] text-[#1e5c45] mb-1">
                    {pkg.vibe} · {pkg.num || `0${idx + 1}`}
                  </span>

                  <h3 className="text-lg font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors duration-150 leading-snug mb-1.5 line-clamp-2">
                    {pkg.title}
                  </h3>

                  <p className="text-xs text-[#5e554a] leading-5 mb-4 line-clamp-2">
                    {pkg.description}
                  </p>

                  {Array.isArray(pkg.includes) && pkg.includes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pkg.includes.map((inc, i) => {
                        const IncIcon = getIconComponent(inc.iconName);
                        return (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 bg-[#f7f4ee] border border-[#1f1b16]/8 rounded-md px-2 py-1 text-[11px] text-[#5e554a]"
                          >
                            <IncIcon className="w-3 h-3 text-[#1e5c45]" strokeWidth={1.5} />
                            <span>{inc.name}</span>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {Array.isArray(pkg.amenities) && pkg.amenities.length > 0 && (
                    <div className="space-y-1.5 mb-4 border-t border-[#1f1b16]/8 pt-3">
                      {pkg.amenities.slice(0, 3).map((amenity, i) => (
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

                  <div className="flex items-center justify-between pt-3.5 border-t border-[#1f1b16]/8 mt-auto">
                    <div>
                      <span className="block text-[11px] text-[#7b7266]">
                        Starting at
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-medium tabular-nums text-[#1e5c45]">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-[#7b7266]">/ person</span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#1e5c45] group-hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium transition-colors duration-150">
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
      ) : (
        <div className="max-w-md mx-auto px-6 py-14 text-center bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl">
          <div className="w-11 h-11 rounded-xl bg-[#f7f4ee] border border-[#1f1b16]/10 text-[#1e5c45] flex items-center justify-center mx-auto mb-4">
            <Info className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <h3 className="text-lg font-medium text-[#1f1b16] mb-1.5">
            No expedition matches
          </h3>
          <p className="text-xs text-[#5e554a] leading-5 mb-5">
            No packages match your selected region, duration, or guest count.
          </p>
          <Button
            onClick={onReset}
            className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] px-5 h-10 text-xs font-medium border-0 cursor-pointer"
          >
            Reset all filters
          </Button>
        </div>
      )}

      {/* 3. Global Premium Booking Dialog */}
      <Dialog open={selectedPkg !== null} onOpenChange={() => setSelectedPkg(null)}>
        <DialogContent className="max-w-[95%] sm:max-w-[520px] rounded-[2.5rem] border border-stone-150 p-6 sm:p-8 bg-white/98 backdrop-blur-3xl shadow-[0_30px_70px_rgba(0,0,0,0.18)] text-stone-800 font-sans z-[999] overflow-y-auto max-h-[90vh]">
          {bookingSuccess ? (
            /* Thank you page block inside modal */
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#10b981] flex items-center justify-center mx-auto mb-6 border border-emerald-100 shadow-inner">
                <Check className="w-8 h-8" strokeWidth={3} />
              </div>
              <h3 className="text-3xl font-light tracking-tight text-stone-900 mb-2">Reservation Initiated!</h3>
              <p className="text-xs font-light text-stone-500 leading-relaxed mb-6 max-w-sm mx-auto">
                Excellent! A booking request for <span className="font-bold text-stone-900">"{selectedPkg?.title}"</span> on <span className="font-bold text-stone-900">{startDate}</span> for <span className="font-bold text-stone-900">{travelers} {travelers === 1 ? 'guest' : 'guests'}</span> has been registered. Our pricing engine calculated a quotation of <span className="font-bold text-[#10b981]">₹{quote.grandTotal.toLocaleString('en-IN')}</span>.
              </p>
              
              <div className="bg-stone-50 border border-stone-100 rounded-2xl p-4 text-left max-w-xs mx-auto mb-8">
                <span className="block text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#10b981]" /> Next Steps
                </span>
                <p className="text-[10px] text-stone-500 font-medium leading-relaxed">
                  Our native host in <span className="font-semibold text-stone-800">{selectedPkg?.location}</span> will verify cottage availability and coordinate with the local transit operator. You will receive an SMS and email notification with your booking receipt.
                </p>
              </div>

              <Button
                onClick={() => setSelectedPkg(null)}
                className="rounded-xl bg-stone-900 hover:bg-[#10b981] text-white px-8 h-11 text-[10px] font-bold tracking-widest uppercase border-0 cursor-pointer w-full"
              >
                Close Window
              </Button>
            </div>
          ) : (
            /* Main Quotation Builder Form */
            <>
              <DialogHeader className="text-left border-b border-stone-100 pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 bg-emerald-500/10 text-[#10b981] text-[8px] font-bold uppercase tracking-widest rounded-md border border-emerald-500/20">
                    {selectedPkg?.badge}
                  </span>
                  <span className="text-[8px] font-bold text-stone-400 uppercase tracking-widest">
                    {selectedPkg?.region} Expedition
                  </span>
                </div>
                <DialogTitle className="text-xl sm:text-2xl font-light text-stone-900 tracking-tight leading-tight">
                  Reserve {selectedPkg?.title}
                </DialogTitle>
                <DialogDescription className="text-xs font-light text-stone-500 leading-normal mt-2 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#10b981] flex-shrink-0" />
                  {selectedPkg?.location} &bull; {selectedPkg?.duration}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleBookSubmit} className="space-y-5 mt-5">
                {/* 1. Guest and Date Form Selection */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#10b981]" /> Select Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className="flex items-center justify-between border border-stone-200 rounded-xl px-3 h-[38px] text-xs font-semibold text-stone-800 bg-stone-50 hover:bg-stone-100/80 focus:border-[#10b981] outline-hidden transition text-left cursor-pointer"
                        >
                          <span className="truncate">{startDate ? format(new Date(startDate), 'MMM dd, yyyy') : 'Pick Date'}</span>
                          <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0 ml-1" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-3 bg-white rounded-2xl shadow-xl z-50 border border-stone-200" align="start">
                        <ShadcnCalendar
                          mode="single"
                          selected={startDate ? new Date(startDate) : undefined}
                          onSelect={(date) => {
                            if (date) {
                              setStartDate(format(date, 'yyyy-MM-dd'));
                            }
                          }}
                          disabled={{ before: new Date() }}
                          className="rounded-xl"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                      <Users className="w-3 h-3" /> Travelers
                    </label>
                    <div className="flex items-center justify-between border border-stone-200 bg-stone-50 rounded-xl px-3 h-[38px] select-none">
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.max(1, travelers - 1))}
                        disabled={travelers <= 1}
                        className="text-stone-500 hover:text-[#10b981] disabled:opacity-30 border-0 bg-transparent p-0 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-stone-900 tabular-nums">{travelers}</span>
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.min(selectedPkg?.maxGuests || 6, travelers + 1))}
                        disabled={travelers >= (selectedPkg?.maxGuests || 6)}
                        className="text-stone-500 hover:text-[#10b981] disabled:opacity-30 border-0 bg-transparent p-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Maximum capacity alert */}
                {selectedPkg && travelers >= selectedPkg.maxGuests && (
                  <p className="text-[9px] text-amber-600 bg-amber-50 border border-amber-100 rounded-lg p-2 leading-relaxed">
                    Note: Maximum local lodge capacity is {selectedPkg.maxGuests} travelers.
                  </p>
                )}

                {/* 2. Premium Services Checklist Additions */}
                <div className="bg-stone-50 border border-stone-150/60 rounded-2xl p-4">
                  <span className="block text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#10b981]" /> Add Premium Services
                  </span>
                  
                  <div className="space-y-2.5">
                    {/* Native Chauffeur */}
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={extraTransit}
                        onChange={() => setExtraTransit(!extraTransit)}
                        className="mt-0.5 accent-[#10b981] rounded cursor-pointer"
                      />
                      <div>
                        <span className="block text-[11px] font-bold text-stone-800">Private 4x4 Chauffeur Transit</span>
                        <span className="block text-[9px] text-stone-400">Premium door-to-door mountain travel &bull; ₹2,500/day</span>
                      </div>
                    </label>

                    {/* Local chef gastronomy */}
                    <label className="flex items-start gap-3 cursor-pointer select-none border-t border-stone-200/50 pt-2.5">
                      <input 
                        type="checkbox" 
                        checked={extraChef}
                        onChange={() => setExtraChef(!extraChef)}
                        className="mt-0.5 accent-[#10b981] rounded cursor-pointer"
                      />
                      <div>
                        <span className="block text-[11px] font-bold text-stone-800">Local Chef Gastronomy Homestead</span>
                        <span className="block text-[9px] text-stone-400">Exclusive traditional wood-fire dining experiences &bull; ₹1,500/day</span>
                      </div>
                    </label>

                    {/* Sauna / Spa wellness */}
                    <label className="flex items-start gap-3 cursor-pointer select-none border-t border-stone-200/50 pt-2.5">
                      <input 
                        type="checkbox" 
                        checked={extraSpa}
                        onChange={() => setExtraSpa(!extraSpa)}
                        className="mt-0.5 accent-[#10b981] rounded cursor-pointer"
                      />
                      <div>
                        <span className="block text-[11px] font-bold text-stone-800">Mountain Wellness Spa & Sauna</span>
                        <span className="block text-[9px] text-stone-400">Traditional Himalayan herbal hot pools & massage session &bull; ₹3,000/person</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 3. Interactive Pricing Quotation Receipt */}
                <div className="border-t border-stone-150 pt-4 space-y-2">
                  <span className="block text-[8px] font-bold text-stone-400 uppercase tracking-widest mb-2">Quotation Receipt Breakdown</span>
                  
                  <div className="flex justify-between text-xs font-light text-stone-500">
                    <span>Base package stay (₹{selectedPkg?.price.toLocaleString('en-IN')} x {travelers})</span>
                    <span className="font-semibold text-stone-800">₹{quote.base.toLocaleString('en-IN')}</span>
                  </div>

                  {quote.services > 0 && (
                    <div className="flex justify-between text-xs font-light text-stone-500">
                      <span>Premium custom services</span>
                      <span className="font-semibold text-stone-800">₹{quote.services.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-xs font-light text-stone-500">
                    <span className="flex items-center gap-1">
                      5% VAT/GST Tax
                      <span className="group relative cursor-pointer text-stone-400 hover:text-stone-900 transition-colors">
                        <Info className="w-3.5 h-3.5" />
                        <span className="absolute bottom-[100%] left-1/2 -translate-x-1/2 w-48 bg-stone-900 text-white rounded-lg p-2 text-[9px] leading-normal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none mb-1 shadow-md">
                          Government mandated tourist service tax applied to taxable services.
                        </span>
                      </span>
                    </span>
                    <span className="font-semibold text-stone-800">₹{quote.tax.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between text-xs font-light text-stone-500 border-b border-stone-150 pb-2.5">
                    <span className="flex items-center gap-1">
                      Refundable Security Deposit
                      <span className="group relative cursor-pointer text-stone-400 hover:text-stone-900 transition-colors">
                        <Info className="w-3.5 h-3.5" />
                        <span className="absolute bottom-[100%] left-1/2 -translate-x-1/2 w-48 bg-stone-900 text-white rounded-lg p-2 text-[9px] leading-normal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none mb-1 shadow-md">
                          Fully refunded to the traveler post-checkout, tax-exempt!
                        </span>
                      </span>
                    </span>
                    <span className="font-semibold text-stone-800">₹{quote.deposit.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-baseline pt-2">
                    <span className="text-sm font-bold text-stone-900">Total Price Summary</span>
                    <div className="text-right flex flex-col">
                      <span className="text-xl sm:text-2xl font-bold text-[#10b981]">₹{quote.grandTotal.toLocaleString('en-IN')}</span>
                      <span className="text-[8px] text-stone-400 uppercase tracking-widest font-semibold mt-0.5">including GST + deposit</span>
                    </div>
                  </div>
                </div>

                <DialogFooter className="pt-3 flex sm:flex-row gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedPkg(null)}
                    className="rounded-xl border-stone-200 text-stone-600 hover:bg-stone-50 h-11 text-[10px] font-bold tracking-widest uppercase flex-1 border cursor-pointer"
                  >
                    Cancel Selection
                  </Button>
                  <Button
                    type="submit"
                    className="rounded-xl bg-[#10b981] hover:bg-[#0e9f6e] text-white h-11 text-[10px] font-bold tracking-widest uppercase flex-1 border-0 cursor-pointer shadow-md hover:shadow-[0_8px_20px_rgba(16,185,129,0.39)]"
                  >
                    Confirm Reservation
                  </Button>
                </DialogFooter>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
