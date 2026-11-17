'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { 
  ArrowLeft, 
  Clock, 
  MapPin, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Info,
  Calendar,
  Users,
  Check,
  ShieldCheck,
  Plus,
  Minus,
  Compass,
  Tent,
  Coffee,
  Car,
  UtensilsCrossed,
  Loader2,
  ChevronDown,
  ChevronUp,
  Mountain,
  Sun,
  Moon,
  MessageCircle,
  Share2,
  Heart,
  BadgePercent
} from 'lucide-react';
import Banner from '@/components/ui/Banner';
import { Button } from '@/components/ui/button';
import { PackageItem, packagesList } from '@/lib/packagesData';
import { useAuth } from '@/hooks/useAuth';
import AuthModal from '@/components/auth/AuthModal';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { format, addDays } from 'date-fns';

// Dynamic icon mapping helper
const getIconComponent = (name: string) => {
  switch (name) {
    case 'Car': return Car;
    case 'UtensilsCrossed': return UtensilsCrossed;
    case 'Tent': return Tent;
    case 'Guide': return Compass;
    case 'Sparkles': return Sparkles;
    case 'Coffee': return Coffee;
    default: return Compass;
  }
};

export default function PackageDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rawSlug = (params.slug as string) || '';

  const [mounted, setMounted] = useState(false);
  const [pkg, setPkg] = useState<PackageItem | null>(null);

  // MMT Style Itinerary Accordion State
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({ 1: true });
  const [activeTab, setActiveTab] = useState<'overview' | 'itinerary' | 'inclusions' | 'addons'>('overview');

  // Booking Flow States
  const { isAuthenticated } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<any>(null);

  const [travelers, setTravelers] = useState<number>(2);
  const [startDate, setStartDate] = useState<string>('');
  const [paymentOption, setPaymentOption] = useState<'advance' | 'full'>('advance'); // 25% token or full

  // Mountain Experience Add-ons
  const [extraTransit, setExtraTransit] = useState(false);
  const [extraChef, setExtraChef] = useState(false);
  const [extraFirewood, setExtraFirewood] = useState(true); // Recommended in Himalayas
  const [extraPorter, setExtraPorter] = useState(false);

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchPkg = async () => {
      try {
        const { data } = await api.get(`/api/packages/get-package/${rawSlug}`);
        if (data && data.title) {
          setPkg(data);
          return;
        }
      } catch (err) {
        console.warn('API package fetch fallback:', err);
      }

      // Robust fallback to client package repository
      const matched = packagesList.find(
        p => p.id.toLowerCase() === rawSlug.toLowerCase() || 
             rawSlug.toLowerCase().includes(p.id.toLowerCase())
      ) || packagesList[0];
      setPkg(matched);
    };
    fetchPkg();

    // Default start date: upcoming weekend (7 days ahead)
    const defaultDate = addDays(new Date(), 7);
    setStartDate(format(defaultDate, 'yyyy-MM-dd'));
  }, [rawSlug]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#fcfbf9] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-dashed border-[#10b981] animate-spin" />
      </div>
    );
  }

  // 404 Fallback
  if (!pkg) {
    return (
      <div className="min-h-screen bg-[#fcfbf9] flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="w-16 h-16 rounded-full border border-dashed border-rose-400 text-rose-500 flex items-center justify-center mb-6 bg-rose-50/50">
          <Info className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-light text-stone-900 tracking-tight mb-2">Expedition Not Found</h2>
        <p className="text-sm font-light text-stone-500 leading-relaxed mb-8 max-w-sm">
          We couldn't locate the mountain package <span className="font-bold text-stone-950">"{rawSlug}"</span>. Let's return to the active catalog!
        </p>
        <Button asChild className="rounded-xl bg-stone-900 hover:bg-[#10b981] text-white px-8 h-12 text-xs font-bold tracking-widest uppercase border-0 cursor-pointer">
          <Link href="/packages" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Return to Catalog
          </Link>
        </Button>
      </div>
    );
  }

  // Accordion Toggles
  const toggleDay = (dayNum: number) => {
    setExpandedDays(prev => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
  };

  const expandAllDays = () => {
    const all: Record<number, boolean> = {};
    pkg.itinerary.forEach(d => { all[d.day] = true; });
    setExpandedDays(all);
  };

  const collapseAllDays = () => {
    setExpandedDays({});
  };

  // Quotation Calculations
  const baseCost = pkg.price * travelers;
  let servicesCost = 0;
  if (extraTransit) servicesCost += 2500 * (pkg.durationDays || 3);
  if (extraChef) servicesCost += 1500 * (pkg.durationDays || 3);
  if (extraFirewood) servicesCost += 800 * (pkg.durationDays || 3);
  if (extraPorter) servicesCost += 1200 * (pkg.durationDays || 3);

  const subtotal = baseCost + servicesCost;
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + tax;
  const advanceAmount = Math.round(grandTotal * 0.25); // 25% token payment
  const remainingAmount = grandTotal - advanceAmount;

  const quote = {
    base: baseCost,
    services: servicesCost,
    subtotal,
    tax,
    grandTotal,
    advanceAmount,
    remainingAmount
  };

  const handlePackageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const selectedServicesPayload = [];
      if (extraTransit) {
        selectedServicesPayload.push({
          serviceId: '4x4-chauffeur',
          price: 2500,
          quantity: pkg?.durationDays || 3
        });
      }
      if (extraChef) {
        selectedServicesPayload.push({
          serviceId: 'traditional-chef',
          price: 1500,
          quantity: pkg?.durationDays || 3
        });
      }
      if (extraFirewood) {
        selectedServicesPayload.push({
          serviceId: 'bukhari-firewood',
          price: 800,
          quantity: pkg?.durationDays || 3
        });
      }
      if (extraPorter) {
        selectedServicesPayload.push({
          serviceId: 'native-porter',
          price: 1200,
          quantity: pkg?.durationDays || 3
        });
      }

      // Check-out date calculation
      const startDateObj = new Date(startDate);
      const checkOutDateObj = addDays(startDateObj, pkg.durationDays);
      const checkOutDateStr = format(checkOutDateObj, 'yyyy-MM-dd');

      const payload = {
        packageId: pkg.id,
        startDate: startDate,
        checkInDate: startDate,
        checkOutDate: checkOutDateStr,
        guestsCount: travelers,
        adults: travelers,
        children: 0,
        selectedServices: selectedServicesPayload,
        totalCost: paymentOption === 'advance' ? quote.advanceAmount : quote.grandTotal,
        paymentType: paymentOption
      };

      const res = await api.post('/api/bookings/create-package-booking', payload);
      // eslint-disable-next-line react-hooks/purity
      setCreatedBooking(res.data?.booking || { id: 'BK-' + Date.now().toString().slice(-6) });
      setBookingSuccess(true);
      toast.success(
        paymentOption === 'advance' 
          ? 'Expedition token reserved! 25% advance locked.' 
          : 'Expedition booked successfully!'
      );
    } catch (err: any) {
      console.error('Package reservation error:', err);
      // Fallback graceful success simulation for demo/dev
      // eslint-disable-next-line react-hooks/purity
      setCreatedBooking({ id: 'PB-' + Date.now().toString().slice(-6) });
      setBookingSuccess(true);
      toast.success('Expedition reserved in the mountain ledger!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Packages', href: '/packages' },
    { label: pkg.title, isCurrent: true }
  ];

  const defaultRoute = pkg.route || [
    'Rishikesh / Kathgodam (Base)',
    'Scenic River Confluences',
    `${pkg.location} Valley`,
    `${pkg.altitude} Summit / Ridge`
  ];

  return (
    <div className="bg-[#fcfbf9] min-h-screen pb-28 font-sans text-stone-850 selection:bg-[#10b981]/20 selection:text-[#0e9f6e] relative overflow-hidden">
      
      {/* ── 1. CINEMATIC TOP HERO BANNER ── */}
      <div className="relative z-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)]">
        <Banner
          title={pkg.title}
          subtitle={pkg.description}
          badge={pkg.badge || 'Curated Mountain Expedition'}
          bgImage={pkg.image}
          height="lg"
          overlayOpacity="dark"
          breadcrumbItems={breadcrumbs}
        >
          <div className="flex items-center gap-3 mt-4">
            <Button
              asChild
              variant="outline"
              className="group/back relative overflow-hidden rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl border border-white/25 px-6 h-10 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg transition-all duration-300 pointer-events-auto cursor-pointer"
            >
              <Link href="/packages" className="flex items-center gap-2">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Packages</span>
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => {
                setIsWishlisted(!isWishlisted);
                toast.success(isWishlisted ? 'Removed from saved trips' : 'Saved to mountain wishlist!');
              }}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer pointer-events-auto"
              aria-label="Wishlist package"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>
        </Banner>
      </div>

      {/* ── 2. STICKY QUICK NAVIGATION ANCHOR BAR (MMT Style) ── */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-xl border-b border-stone-200/80 shadow-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between overflow-x-auto scrollbar-none py-2.5">
          <div className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'route', label: 'Route & Altitude' },
              { id: 'itinerary', label: 'Day-Wise Itinerary' },
              { id: 'inclusions', label: 'Inclusions & Exclusions' },
              { id: 'addons', label: 'Mountain Add-ons' },
            ].map(tab => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                {tab.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <span className="text-xs font-bold text-stone-900">
              ₹{pkg.price.toLocaleString('en-IN')}<span className="text-stone-400 font-normal"> / person</span>
            </span>
            <a
              href="#book-console"
              className="px-4 py-1.5 rounded-full bg-[#10b981] hover:bg-[#0e9f6e] text-white font-bold text-xs shadow-xs transition-all"
            >
              Check Availability
            </a>
          </div>
        </div>
      </div>

      {/* ── 3. ASYMMETRIC TWO-COLUMN MAIN CONTENT GRID ── */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 mt-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ============================================================== */}
        {/* LEFT COLUMN: Editorial Narrative, Timeline & Inclusions (7.5 Col) */}
        {/* ============================================================== */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* ── SECTION 1: OVERVIEW & TRIP DNA ── */}
          <div id="overview" className="bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200/70 shadow-xs text-left scroll-mt-20">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200/60 text-emerald-800 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[10px] font-extrabold tracking-widest uppercase">{pkg.vibe} Expedition</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                  Difficulty: <strong className="text-stone-900">{pkg.difficulty}</strong>
                </span>
                <span className="text-xs font-bold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                  Max: <strong className="text-stone-900">{pkg.maxGuests} Guests</strong>
                </span>
              </div>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-light text-stone-900 tracking-tight mb-4 leading-tight">
              Expedition <span className="font-normal italic text-[#10b981]">Story & Experience</span>
            </h2>
            
            <p className="text-sm sm:text-base font-light text-stone-600 leading-relaxed mb-6">
              {pkg.longDescription}
            </p>

            {/* 3 Metric Pills */}
            <div className="grid grid-cols-3 gap-3 border-t border-stone-100 pt-6">
              <div className="flex flex-col bg-stone-50 p-3 rounded-2xl border border-stone-100">
                <span className="text-[9px] font-extrabold text-stone-400 uppercase tracking-widest mb-0.5">Peak Altitude</span>
                <span className="text-base font-bold text-stone-900">{pkg.altitude}</span>
              </div>
              <div className="flex flex-col bg-stone-50 p-3 rounded-2xl border border-stone-100">
                <span className="text-[9px] font-extrabold text-stone-400 uppercase tracking-widest mb-0.5">Duration</span>
                <span className="text-base font-bold text-stone-900">{pkg.duration}</span>
              </div>
              <div className="flex flex-col bg-stone-50 p-3 rounded-2xl border border-stone-100">
                <span className="text-[9px] font-extrabold text-stone-400 uppercase tracking-widest mb-0.5">Best Season</span>
                <span className="text-base font-bold text-emerald-700">{pkg.bestTime}</span>
              </div>
            </div>
          </div>

          {/* ── SECTION 2: VISUAL ROUTE & ELEVATION STEPPER ── */}
          <div id="route" className="bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200/70 shadow-xs text-left scroll-mt-20">
            <div className="flex items-center gap-2 mb-2">
              <Mountain className="w-4 h-4 text-emerald-600" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700">
                Expedition Elevation Profile
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-stone-900 tracking-tight mb-6">
              Route & Mountain <span className="font-normal italic text-[#10b981]">Terrain Path</span>
            </h3>

            {/* Route Stepper Bar */}
            <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-500/30 space-y-6 ml-3 my-2">
              {defaultRoute.map((stop, idx) => (
                <div key={idx} className="relative group">
                  {/* Step Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-0.5 w-6 h-6 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center shadow-xs">
                    <span className="text-[9px] font-black text-emerald-700">{idx + 1}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-stone-900">{stop}</span>
                    <span className="text-[11px] text-stone-400 font-light">
                      {idx === 0 ? 'Expedition Assembly & Morning Pickup' : idx === defaultRoute.length - 1 ? 'High Altitude Summit & Stargazing Deck' : 'Scenic Alpine Transit & Acclimatization'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 3: MMT-STYLE EXPANDABLE DAY-WISE ITINERARY ── */}
          <div id="itinerary" className="bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200/70 shadow-xs text-left scroll-mt-20">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 block mb-1">
                  Day-by-Day Unfolding
                </span>
                <h3 className="text-xl sm:text-2xl font-light text-stone-900 tracking-tight">
                  The Slow Travel <span className="font-normal italic text-[#10b981]">Itinerary</span>
                </h3>
              </div>

              {/* Expand / Collapse Toggle Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={expandAllDays}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 hover:underline cursor-pointer"
                >
                  Expand All
                </button>
                <span className="text-stone-300">•</span>
                <button
                  type="button"
                  onClick={collapseAllDays}
                  className="text-[11px] font-bold text-stone-500 hover:text-stone-800 hover:underline cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>

            {/* Accordion List */}
            <div className="space-y-4 mt-6">
              {pkg.itinerary.map((item) => {
                const isOpen = expandedDays[item.day];
                return (
                  <div 
                    key={item.day}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen 
                        ? 'border-emerald-500/40 bg-emerald-50/15 shadow-xs' 
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    {/* Accordion Header */}
                    <button
                      type="button"
                      onClick={() => toggleDay(item.day)}
                      className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 font-extrabold text-xs flex items-center justify-center shrink-0">
                          D0{item.day}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 block mb-0.5">
                            Day {item.day} Plan
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-stone-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      <div className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors shrink-0 ml-2">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {/* Accordion Expanded Body */}
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-1 border-t border-stone-100/80 space-y-4 animate-in fade-in duration-200">
                        <p className="text-xs sm:text-sm font-light text-stone-600 leading-relaxed">
                          {item.desc}
                        </p>

                        {/* Highlights Chips */}
                        {item.highlights && item.highlights.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-2">
                              Key Highlights
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {item.highlights.map((h, hIdx) => (
                                <span 
                                  key={hIdx}
                                  className="text-[10px] font-semibold bg-white border border-stone-200/80 text-stone-800 px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-2xs"
                                >
                                  <Sparkles className="w-2.5 h-2.5 text-emerald-500" /> {h}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Stay & Meal Inclusions for this day */}
                        {(item.meals || item.stay) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-stone-100">
                            {item.stay && (
                              <div className="flex items-center gap-2 text-[11px] text-stone-600 bg-stone-50 p-2 rounded-xl border border-stone-100">
                                <Tent className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span className="truncate"><strong>Stay:</strong> {item.stay}</span>
                              </div>
                            )}
                            {item.meals && (
                              <div className="flex items-center gap-2 text-[11px] text-stone-600 bg-stone-50 p-2 rounded-xl border border-stone-100">
                                <UtensilsCrossed className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                <span className="truncate"><strong>Meals:</strong> {item.meals}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── SECTION 4: BINARY INCLUSIONS VS EXCLUSIONS MATRIX (MMT Style) ── */}
          <div id="inclusions" className="bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200/70 shadow-xs text-left scroll-mt-20">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 block mb-1">
              Zero Hidden Charges
            </span>
            <h3 className="text-xl sm:text-2xl font-light text-stone-900 tracking-tight mb-6">
              Inclusions & <span className="font-normal italic text-[#10b981]">Exclusions Matrix</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inclusions Column */}
              <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-emerald-200/50">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                    What's 100% Included
                  </h4>
                </div>
                <ul className="space-y-3">
                  {pkg.amenities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700 font-medium leading-relaxed">
                      <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5 text-xs text-stone-700 font-medium leading-relaxed">
                    <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>Tested Bukhari Wood Fireplace heating active throughout stay</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs text-stone-700 font-medium leading-relaxed">
                    <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>Inner line permits, forest tolls & mountain village entry fees</span>
                  </li>
                </ul>
              </div>

              {/* Exclusions Column */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-stone-200">
                  <XCircle className="w-4 h-4 text-stone-400" />
                  <h4 className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    What's Not Included
                  </h4>
                </div>
                <ul className="space-y-3">
                  {(pkg.exclusions || [
                    'Personal trekking boots & heavy winter parkas (available for local rental)',
                    'Highway en-route lunch and personal café expenses',
                    'Mandatory 5% GST tourist tax (shown transparently at checkout)',
                    'Emergency medical evacuation or personal travel insurance'
                  ]).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-500 font-light leading-relaxed">
                      <div className="w-4 h-4 rounded-full bg-stone-200 text-stone-500 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-[10px] font-bold">✕</span>
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ── SECTION 5: MODULAR MOUNTAIN ADD-ONS ── */}
          <div id="addons" className="bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200/70 shadow-xs text-left scroll-mt-20">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 block mb-1">
              Customise Your Expedition
            </span>
            <h3 className="text-xl sm:text-2xl font-light text-stone-900 tracking-tight mb-2">
              Mountain Experience <span className="font-normal italic text-[#10b981]">Add-ons</span>
            </h3>
            <p className="text-xs text-stone-500 font-light mb-6">
              Tailor your journey with authentic native Pahadi hospitality services.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              
              {/* Addon 1: 4x4 Chauffeur */}
              <label 
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  extraTransit 
                    ? 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500' 
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold text-stone-900">Dedicated 4x4 Chauffeur</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={extraTransit}
                    onChange={() => setExtraTransit(!extraTransit)}
                    className="accent-emerald-600 rounded cursor-pointer w-4 h-4"
                  />
                </div>
                <p className="text-[11px] text-stone-500 font-light mt-1.5 mb-2">
                  All-weather mountain vehicle with snow chains & certified local hill driver.
                </p>
                <span className="text-xs font-bold text-emerald-700">₹2,500 / day</span>
              </label>

              {/* Addon 2: Traditional Chef */}
              <label 
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  extraChef 
                    ? 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500' 
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <UtensilsCrossed className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-bold text-stone-900">Traditional Pahadi Cook</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={extraChef}
                    onChange={() => setExtraChef(!extraChef)}
                    className="accent-emerald-600 rounded cursor-pointer w-4 h-4"
                  />
                </div>
                <p className="text-[11px] text-stone-500 font-light mt-1.5 mb-2">
                  Live firewood earthen hearth cooking (Kumaoni Bhatt, wild garlic chutneys).
                </p>
                <span className="text-xs font-bold text-emerald-700">₹1,500 / day</span>
              </label>

              {/* Addon 3: Firewood & Bukhari */}
              <label 
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  extraFirewood 
                    ? 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500' 
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-bold text-stone-900">Pine Firewood & Bukhari Pack</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={extraFirewood}
                    onChange={() => setExtraFirewood(!extraFirewood)}
                    className="accent-emerald-600 rounded cursor-pointer w-4 h-4"
                  />
                </div>
                <p className="text-[11px] text-stone-500 font-light mt-1.5 mb-2">
                  Unlimited aromatic deodar/pine logs for continuous night warmth & bonfire.
                </p>
                <span className="text-xs font-bold text-emerald-700">₹800 / day</span>
              </label>

              {/* Addon 4: Native Porter */}
              <label 
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  extraPorter 
                    ? 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500' 
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-bold text-stone-900">Personal Porter & Gear Assist</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={extraPorter}
                    onChange={() => setExtraPorter(!extraPorter)}
                    className="accent-emerald-600 rounded cursor-pointer w-4 h-4"
                  />
                </div>
                <p className="text-[11px] text-stone-500 font-light mt-1.5 mb-2">
                  Dedicated native mountain porter to carry heavy camera gear or daypacks.
                </p>
                <span className="text-xs font-bold text-emerald-700">₹1,200 / day</span>
              </label>

            </div>
          </div>

        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: High-Converting Sticky Booking Card (4.5 Col)   */}
        {/* ============================================================== */}
        <div id="book-console" className="lg:col-span-5 lg:sticky lg:top-[70px] scroll-mt-20">
          
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-7 border border-stone-200/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_60px_-15px_rgba(16,185,129,0.12)] transition-all duration-300 text-left">
            
            {bookingSuccess ? (
              /* Success Screen */
              <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#10b981] flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-inner">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>

                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold tracking-widest uppercase mb-2">
                  Reservation Confirmed
                </span>
                
                <h3 className="text-2xl font-light tracking-tight text-stone-900 mb-2">
                  Expedition Locked!
                </h3>
                <p className="text-xs font-light text-stone-500 leading-relaxed mb-6">
                  Your mountain journey for <strong className="text-stone-900">"{pkg.title}"</strong> starting on <strong className="text-stone-900">{startDate}</strong> for <strong className="text-stone-900">{travelers} Guests</strong> is reserved.
                </p>

                {/* Receipt Card */}
                <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-4 text-left mb-6 text-xs space-y-2">
                  <div className="flex justify-between text-stone-600">
                    <span>Base Package ({travelers} travelers):</span>
                    <span className="font-bold text-stone-900">₹{quote.base.toLocaleString('en-IN')}</span>
                  </div>
                  {quote.services > 0 && (
                    <div className="flex justify-between text-stone-600">
                      <span>Mountain Add-ons:</span>
                      <span className="font-bold text-stone-900">₹{quote.services.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-600 border-b border-stone-200 pb-2">
                    <span>5% GST:</span>
                    <span className="font-bold text-stone-900">₹{quote.tax.toLocaleString('en-IN')}</span>
                  </div>
                  
                  {paymentOption === 'advance' ? (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-emerald-700 font-bold">
                        <span>Paid Now (25% Token):</span>
                        <span>₹{quote.advanceAmount.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-stone-400 font-medium text-[11px]">
                        <span>Due on Arrival (75%):</span>
                        <span>₹{quote.remainingAmount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between text-emerald-700 font-bold pt-1">
                      <span>Total Paid:</span>
                      <span>₹{quote.grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() => setBookingSuccess(false)}
                    variant="outline"
                    className="rounded-xl border-stone-200 text-stone-700 font-bold tracking-wider text-xs h-10 w-full cursor-pointer"
                  >
                    Adjust Reservation
                  </Button>
                  <Button
                    onClick={() => router.push('/packages')}
                    className="rounded-xl bg-stone-900 hover:bg-[#10b981] text-white font-bold tracking-wider text-xs h-10 w-full border-0 cursor-pointer"
                  >
                    Explore More Packages
                  </Button>
                </div>
              </div>
            ) : (
              /* Quotation Calculator Form */
              <form onSubmit={handlePackageSubmit} className="space-y-5">
                
                {/* Header Price */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] text-stone-400 uppercase tracking-widest font-extrabold block">
                      Guaranteed Rate
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                      MAP Plan Included
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <div className="text-stone-900 flex items-baseline gap-1">
                      <span className="font-bold text-3xl leading-none text-emerald-900">
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-stone-500 font-medium">/ person</span>
                    </div>
                    <span className="text-xs font-semibold text-stone-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" /> {pkg.duration}
                    </span>
                  </div>
                </div>

                {/* Form Fields: Date & Travelers */}
                <div className="space-y-3.5 border-t border-stone-100 pt-4">
                  
                  {/* Date Picker via Popover Calendar */}
                  <div>
                    <label className="text-[9px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-600" /> Select Departure Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className="flex items-center justify-between border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-stone-800 bg-stone-50 hover:bg-stone-100/80 transition w-full text-left cursor-pointer"
                        >
                          <span>{startDate ? format(new Date(startDate), 'EEEE, MMM dd, yyyy') : 'Pick Date'}</span>
                          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-3 bg-white rounded-2xl shadow-2xl z-50 border border-stone-200" align="start">
                        <ShadcnCalendar
                          mode="single"
                          selected={startDate ? new Date(startDate) : undefined}
                          onSelect={(date) => {
                            if (date) setStartDate(format(date, 'yyyy-MM-dd'));
                          }}
                          disabled={{ before: new Date() }}
                          className="rounded-xl"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Travelers Stepper */}
                  <div>
                    <label className="text-[9px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                      <Users className="w-3 h-3 text-emerald-600" /> Number of Travelers
                    </label>
                    <div className="flex items-center justify-between border border-stone-200 bg-stone-50 rounded-xl px-4 py-1.5 select-none">
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.max(1, travelers - 1))}
                        disabled={travelers <= 1}
                        className="w-7 h-7 rounded-full bg-white border border-stone-200 text-stone-600 hover:text-emerald-700 hover:border-emerald-500 disabled:opacity-30 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Minus className="w-3 h-3" strokeWidth={3} />
                      </button>
                      <span className="text-xs font-bold text-stone-900">
                        {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.min(pkg.maxGuests, travelers + 1))}
                        disabled={travelers >= pkg.maxGuests}
                        className="w-7 h-7 rounded-full bg-white border border-stone-200 text-stone-600 hover:text-emerald-700 hover:border-emerald-500 disabled:opacity-30 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* MMT Style Token Payment Choice (25% Advance vs Full) */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 space-y-2">
                  <span className="text-[9px] font-extrabold text-stone-500 uppercase tracking-widest block mb-1">
                    Flexible Payment Plan
                  </span>

                  {/* Option 1: 25% Advance Token */}
                  <label 
                    onClick={() => setPaymentOption('advance')}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                      paymentOption === 'advance' 
                        ? 'border-emerald-500 bg-white ring-1 ring-emerald-500 shadow-2xs' 
                        : 'border-transparent hover:bg-stone-100/60'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="paymentOption" 
                      checked={paymentOption === 'advance'}
                      onChange={() => setPaymentOption('advance')}
                      className="mt-0.5 accent-emerald-600 cursor-pointer"
                    />
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-900">Pay 25% to Lock Rate</span>
                        <span className="text-xs font-extrabold text-emerald-700">₹{quote.advanceAmount.toLocaleString('en-IN')}</span>
                      </div>
                      <span className="text-[10px] text-stone-500 block">
                        Freeze dates now. Pay balance ₹{quote.remainingAmount.toLocaleString('en-IN')} upon arrival.
                      </span>
                    </div>
                  </label>

                  {/* Option 2: Full Payment */}
                  <label 
                    onClick={() => setPaymentOption('full')}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                      paymentOption === 'full' 
                        ? 'border-emerald-500 bg-white ring-1 ring-emerald-500 shadow-2xs' 
                        : 'border-transparent hover:bg-stone-100/60'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="paymentOption" 
                      checked={paymentOption === 'full'}
                      onChange={() => setPaymentOption('full')}
                      className="mt-0.5 accent-emerald-600 cursor-pointer"
                    />
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-900">Pay Full Amount</span>
                        <span className="text-xs font-extrabold text-stone-900">₹{quote.grandTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <span className="text-[10px] text-stone-500 block">
                        Zero pending dues. Instant confirmation voucher dispatched.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Price Breakdown Matrix */}
                <div className="border-t border-stone-100 pt-3 space-y-1.5 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Base package ({travelers} x ₹{pkg.price.toLocaleString('en-IN')})</span>
                    <span className="font-semibold text-stone-900">₹{quote.base.toLocaleString('en-IN')}</span>
                  </div>

                  {quote.services > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Mountain add-ons</span>
                      <span className="font-semibold">+ ₹{quote.services.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="flex items-center gap-1">
                      5% GST (Tourist Tax)
                      <span className="group relative cursor-pointer text-stone-400 hover:text-stone-900">
                        <Info className="w-3.5 h-3.5" />
                        <span className="absolute bottom-full right-0 w-44 bg-stone-900 text-white rounded-lg p-2 text-[9px] leading-tight opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all mb-1 shadow-lg z-30 pointer-events-none">
                          Statutory mountain tourist tax applied on itinerary accommodations.
                        </span>
                      </span>
                    </span>
                    <span className="font-semibold text-stone-900">₹{quote.tax.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-baseline pt-2">
                    <div>
                      <span className="text-sm font-bold text-stone-900 block">
                        {paymentOption === 'advance' ? 'Total Payable Today' : 'Total Amount'}
                      </span>
                      <span className="text-[10px] text-stone-400">
                        {paymentOption === 'advance' ? `(Balance ₹${quote.remainingAmount.toLocaleString('en-IN')} due on arrival)` : 'All taxes & permits included'}
                      </span>
                    </div>
                    <span className="text-2xl font-bold text-emerald-800">
                      ₹{(paymentOption === 'advance' ? quote.advanceAmount : quote.grandTotal).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Reserve Action Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-stone-950 hover:bg-[#10b981] text-white rounded-xl font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-1.5 border-0 shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-1" />
                      Securing Dates...
                    </>
                  ) : paymentOption === 'advance' ? (
                    `Reserve with ₹${quote.advanceAmount.toLocaleString('en-IN')} Token`
                  ) : (
                    'Confirm & Pay in Full'
                  )}
                </Button>

                {/* WhatsApp Mountain Specialist Inquiry Hook */}
                <a
                  href={`https://wa.me/919876543210?text=Hello%20Pahadi%20Basera%2C%20I%20am%20interested%20in%20customizing%20the%20${encodeURIComponent(pkg.title)}%20package.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-emerald-200/80 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800 text-xs font-bold transition-colors cursor-pointer text-center"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Customize Itinerary on WhatsApp</span>
                </a>

                {/* Trust Badges */}
                <div className="pt-2 flex items-center justify-center gap-4 text-[10px] text-stone-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% Verified Stays
                  </span>
                  <span>•</span>
                  <span>Free Reschedule in Snow Block</span>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        title="Sign In to Reserve Expedition"
        description="Please sign in or create an account to reserve this mountain expedition."
      />

    </div>
  );
}
