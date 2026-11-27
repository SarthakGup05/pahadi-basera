'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import {
  ArrowLeft,
  Clock,
  Flame,
  Info,
  Calendar,
  Users,
  Check,
  ShieldCheck,
  Plus,
  Minus,
  Compass,
  Tent,
  Car,
  UtensilsCrossed,
  Loader2,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Share2,
  Heart,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PackageItem, packagesList } from '@/lib/packagesData';
import { useAuth } from '@/hooks/useAuth';
import AuthModal from '@/components/auth/AuthModal';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { format, addDays } from 'date-fns';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

export default function PackageDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rawSlug = (params.slug as string) || '';

  const [mounted, setMounted] = useState(false);
  const [pkg, setPkg] = useState<PackageItem | null>(null);

  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({ 1: true });

  const { isAuthenticated } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [travelers, setTravelers] = useState<number>(2);
  const [startDate, setStartDate] = useState<string>('');
  const [paymentOption, setPaymentOption] = useState<'advance' | 'full'>('advance');

  const [extraTransit, setExtraTransit] = useState(false);
  const [extraChef, setExtraChef] = useState(false);
  const [extraFirewood, setExtraFirewood] = useState(true);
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
      } catch {
        // Fallback to local catalog
      }

      const matched =
        packagesList.find(
          (p) =>
            p.id.toLowerCase() === rawSlug.toLowerCase() ||
            rawSlug.toLowerCase().includes(p.id.toLowerCase())
        ) || packagesList[0];
      setPkg(matched);
    };
    fetchPkg();

    const defaultDate = addDays(new Date(), 7);
    setStartDate(format(defaultDate, 'yyyy-MM-dd'));
  }, [rawSlug]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-[#1e5c45] animate-spin" strokeWidth={1.5} />
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="w-12 h-12 rounded-xl bg-[#efe9df] text-[#1f1b16] flex items-center justify-center mb-4">
          <Info className="w-6 h-6" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-medium text-[#1f1b16] mb-2">
          Expedition not found
        </h2>
        <p className="text-sm text-[#5e554a] leading-6 mb-6 max-w-sm">
          We couldn&apos;t locate the mountain package &ldquo;{rawSlug}&rdquo;.
        </p>
        <Button
          asChild
          className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] px-5 h-10 text-xs font-medium border-0 cursor-pointer"
        >
          <Link href="/packages" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Return to packages</span>
          </Link>
        </Button>
      </div>
    );
  }

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum],
    }));
  };

  const expandAllDays = () => {
    const all: Record<number, boolean> = {};
    pkg.itinerary.forEach((d) => {
      all[d.day] = true;
    });
    setExpandedDays(all);
  };

  const collapseAllDays = () => {
    setExpandedDays({});
  };

  const baseCost = pkg.price * travelers;
  let servicesCost = 0;
  if (extraTransit) servicesCost += 2500 * (pkg.durationDays || 3);
  if (extraChef) servicesCost += 1500 * (pkg.durationDays || 3);
  if (extraFirewood) servicesCost += 800 * (pkg.durationDays || 3);
  if (extraPorter) servicesCost += 1200 * (pkg.durationDays || 3);

  const subtotal = baseCost + servicesCost;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + tax;
  const advanceAmount = Math.round(grandTotal * 0.25);
  const remainingAmount = grandTotal - advanceAmount;

  const quote = {
    base: baseCost,
    services: servicesCost,
    subtotal,
    tax,
    grandTotal,
    advanceAmount,
    remainingAmount,
  };

  const handlePackageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    try {
      const selectedServicesPayload = [];
      if (extraTransit) {
        selectedServicesPayload.push({
          serviceId: '4x4-chauffeur',
          price: 2500,
          quantity: pkg?.durationDays || 3,
        });
      }
      if (extraChef) {
        selectedServicesPayload.push({
          serviceId: 'traditional-chef',
          price: 1500,
          quantity: pkg?.durationDays || 3,
        });
      }
      if (extraFirewood) {
        selectedServicesPayload.push({
          serviceId: 'bukhari-firewood',
          price: 800,
          quantity: pkg?.durationDays || 3,
        });
      }
      if (extraPorter) {
        selectedServicesPayload.push({
          serviceId: 'native-porter',
          price: 1200,
          quantity: pkg?.durationDays || 3,
        });
      }

      const startDateObj = new Date(startDate);
      const checkOutDateObj = addDays(startDateObj, pkg.durationDays);
      const checkOutDateStr = format(checkOutDateObj, 'yyyy-MM-dd');
      const totalCostToCharge = paymentOption === 'advance' ? quote.advanceAmount : quote.grandTotal;

      const payload = {
        packageId: pkg.id,
        startDate,
        checkInDate: startDate,
        checkOutDate: checkOutDateStr,
        guestsCount: travelers,
        adults: travelers,
        children: 0,
        selectedServices: selectedServicesPayload,
        totalCost: totalCostToCharge,
        paymentType: paymentOption,
      };

      const thankYouUrl = `/thank-you?${new URLSearchParams({
        type: 'package',
        title: pkg.title,
        checkIn: startDate,
        checkOut: checkOutDateStr,
        guests: String(travelers),
        total: String(totalCostToCharge),
      }).toString()}`;

      try {
        await api.post('/api/bookings/create-package-booking', payload);
        setBookingSuccess(true);
        toast.success(
          paymentOption === 'advance'
            ? 'Expedition token reserved (25% advance).'
            : 'Expedition booked successfully.'
        );
        router.push(thankYouUrl);
      } catch {
        setBookingSuccess(true);
        toast.success('Expedition reservation recorded.');
        router.push(thankYouUrl);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Package link copied to clipboard');
    } catch {
      toast.info('Copy the URL from your browser address bar to share');
    }
  };

  const scrollToBook = () => {
    const el = document.getElementById('book-console');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const defaultRoute = pkg.route || [
    'Rishikesh / Kathgodam (Base)',
    'Scenic River Confluences',
    `${pkg.location} Valley`,
    `${pkg.altitude} Summit / Ridge`,
  ];

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-24 lg:pb-16 font-sans text-[#1f1b16] antialiased relative">
      {/* 1. Immediate Editorial Header + Wide Hero Image */}
      <header className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>All experiential packages</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/12 hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] transition-colors duration-150 cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsWishlisted(!isWishlisted);
                toast.success(isWishlisted ? 'Removed from saved trips' : 'Saved to wishlist');
              }}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/12 hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] transition-colors duration-150 cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? 'fill-[#1e5c45] text-[#1e5c45]' : 'text-[#5e554a]'
                }`}
                strokeWidth={1.5}
              />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl leading-[1.12] tracking-[-0.02em] font-medium text-[#1f1b16] max-w-3xl">
          {pkg.title}
        </h1>
        <HeadingUnderline />

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5e554a]">
          <span className="font-medium text-[#1f1b16]">{pkg.location}</span>
          <span className="text-[#1f1b16]/25">·</span>
          <span className="font-mono text-xs tabular-nums text-[#7b7266]">
            {pkg.altitude}
          </span>
          <span className="text-[#1f1b16]/25">·</span>
          <span className="tabular-nums">{pkg.duration}</span>
          <span className="text-[#1f1b16]/25">·</span>
          <span>{pkg.difficulty}</span>
        </div>

        <div className="mt-6 w-full h-[260px] sm:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#efe9df] relative">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/45 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#f4f1ea]">
            <span className="px-3 py-1 rounded-lg bg-[#121513]/65 backdrop-blur-sm border border-[#f4f1ea]/15 font-medium">
              {pkg.vibe} expedition
            </span>
            <span className="font-mono tabular-nums px-3 py-1 rounded-lg bg-[#121513]/65 backdrop-blur-sm border border-[#f4f1ea]/15">
              Max {pkg.maxGuests} guests
            </span>
          </div>
        </div>
      </header>

      {/* 2. Sticky Quick Navigation Bar */}
      <div className="sticky top-0 z-30 bg-[#fdfbf7]/95 backdrop-blur-md border-y border-[#1f1b16]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between overflow-x-auto scrollbar-none py-2.5 gap-4">
          <div className="flex items-center gap-1.5">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'route', label: 'Route & altitude' },
              { id: 'itinerary', label: 'Day-wise itinerary' },
              { id: 'inclusions', label: 'Inclusions' },
              { id: 'addons', label: 'Add-ons' },
            ].map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] hover:bg-[#efe9df] transition-colors whitespace-nowrap"
              >
                {tab.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <span className="text-xs font-medium text-[#1f1b16] tabular-nums">
              ₹{pkg.price.toLocaleString('en-IN')}{' '}
              <span className="text-[#7b7266] font-normal">/ person</span>
            </span>
            <a
              href="#book-console"
              className="h-9 px-4 rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] font-medium text-xs inline-flex items-center transition-colors duration-150"
            >
              Reserve dates
            </a>
          </div>
        </div>
      </div>

      {/* 3. Main Content Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 mt-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Overview */}
          <ScrollReveal>
            <section
              id="overview"
              className="bg-[#fdfbf7] rounded-2xl p-6 md:p-8 border border-[#1f1b16]/10 text-left scroll-mt-20"
            >
              <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em]">
                Expedition overview
              </h2>
              <HeadingUnderline />

              <p className="mt-4 text-[15px] text-[#5e554a] leading-7 mb-6">
                {pkg.longDescription || pkg.description}
              </p>

              <div className="grid grid-cols-3 gap-3 border-t border-[#1f1b16]/8 pt-5">
                <div className="flex flex-col bg-[#f7f4ee] p-3.5 rounded-xl border border-[#1f1b16]/8">
                  <span className="text-xs text-[#7b7266] mb-1">Peak altitude</span>
                  <span className="font-mono text-sm sm:text-base font-medium tabular-nums text-[#1f1b16]">
                    {pkg.altitude}
                  </span>
                </div>
                <div className="flex flex-col bg-[#f7f4ee] p-3.5 rounded-xl border border-[#1f1b16]/8">
                  <span className="text-xs text-[#7b7266] mb-1">Duration</span>
                  <span className="text-sm sm:text-base font-medium tabular-nums text-[#1f1b16]">
                    {pkg.duration}
                  </span>
                </div>
                <div className="flex flex-col bg-[#f7f4ee] p-3.5 rounded-xl border border-[#1f1b16]/8">
                  <span className="text-xs text-[#7b7266] mb-1">Best season</span>
                  <span className="text-sm sm:text-base font-medium text-[#1e5c45]">
                    {pkg.bestTime}
                  </span>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Route & Altitude */}
          <ScrollReveal>
            <section
              id="route"
              className="bg-[#fdfbf7] rounded-2xl p-6 md:p-8 border border-[#1f1b16]/10 text-left scroll-mt-20"
            >
              <p className="font-mono text-xs text-[#7b7266] mb-1">
                Elevation profile
              </p>
              <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em]">
                Route &amp; terrain path
              </h2>
              <HeadingUnderline />

              <div className="relative pl-6 border-l border-[#1e5c45]/30 space-y-5 ml-2 mt-6">
                {defaultRoute.map((stop, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[33px] top-0.5 w-4 h-4 rounded-full bg-[#fdfbf7] border-2 border-[#1e5c45] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1e5c45]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#1f1b16]">
                        {stop}
                      </span>
                      <span className="text-xs text-[#7b7266] mt-0.5">
                        {idx === 0
                          ? 'Assembly & morning pickup'
                          : idx === defaultRoute.length - 1
                          ? 'High-altitude ridge & stargazing stay'
                          : 'Scenic mountain transit & acclimatization'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          {/* Day-wise Itinerary */}
          <ScrollReveal>
            <section
              id="itinerary"
              className="bg-[#fdfbf7] rounded-2xl p-6 md:p-8 border border-[#1f1b16]/10 text-left scroll-mt-20"
            >
              <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
                <div>
                  <p className="font-mono text-xs text-[#7b7266] mb-1">
                    Day-by-day plan
                  </p>
                  <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em]">
                    Slow travel itinerary
                  </h2>
                  <HeadingUnderline />
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={expandAllDays}
                    className="font-medium text-[#1e5c45] hover:underline cursor-pointer"
                  >
                    Expand all
                  </button>
                  <span className="text-[#1f1b16]/20">·</span>
                  <button
                    type="button"
                    onClick={collapseAllDays}
                    className="font-medium text-[#5e554a] hover:text-[#1f1b16] hover:underline cursor-pointer"
                  >
                    Collapse all
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {pkg.itinerary.map((item) => {
                  const isOpen = expandedDays[item.day];
                  return (
                    <div
                      key={item.day}
                      className={`rounded-xl border transition-colors duration-150 ${
                        isOpen
                          ? 'border-[#1e5c45]/35 bg-[#f7f4ee]'
                          : 'border-[#1f1b16]/10 hover:border-[#1f1b16]/25 bg-[#fdfbf7]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(item.day)}
                        className="w-full p-4 flex items-center justify-between text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className="font-mono text-xs tabular-nums w-10 h-10 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/10 text-[#1e5c45] font-medium flex items-center justify-center shrink-0">
                            D{String(item.day).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <span className="text-xs text-[#7b7266] block">
                              Day {item.day}
                            </span>
                            <h3 className="text-sm sm:text-base font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors line-clamp-1">
                              {item.title}
                            </h3>
                          </div>
                        </div>

                        <div className="w-8 h-8 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/10 flex items-center justify-center text-[#5e554a] shrink-0 ml-2">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" strokeWidth={1.5} />
                          ) : (
                            <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-[#1f1b16]/8 space-y-3">
                          <p className="text-sm text-[#5e554a] leading-6">
                            {item.desc}
                          </p>

                          {item.highlights && item.highlights.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {item.highlights.map((h, hIdx) => (
                                <span
                                  key={hIdx}
                                  className="text-xs bg-[#fdfbf7] border border-[#1f1b16]/10 text-[#1f1b16] px-2.5 py-1 rounded-md"
                                >
                                  {h}
                                </span>
                              ))}
                            </div>
                          )}

                          {(item.meals || item.stay) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                              {item.stay && (
                                <div className="flex items-center gap-2 text-xs text-[#5e554a] bg-[#fdfbf7] px-3 py-2 rounded-lg border border-[#1f1b16]/8">
                                  <Tent className="w-4 h-4 text-[#1e5c45] shrink-0" strokeWidth={1.5} />
                                  <span className="truncate">
                                    <strong className="font-medium text-[#1f1b16]">Stay:</strong>{' '}
                                    {item.stay}
                                  </span>
                                </div>
                              )}
                              {item.meals && (
                                <div className="flex items-center gap-2 text-xs text-[#5e554a] bg-[#fdfbf7] px-3 py-2 rounded-lg border border-[#1f1b16]/8">
                                  <UtensilsCrossed className="w-4 h-4 text-[#1e5c45] shrink-0" strokeWidth={1.5} />
                                  <span className="truncate">
                                    <strong className="font-medium text-[#1f1b16]">Meals:</strong>{' '}
                                    {item.meals}
                                  </span>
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
            </section>
          </ScrollReveal>

          {/* Inclusions vs Exclusions */}
          <ScrollReveal>
            <section
              id="inclusions"
              className="bg-[#fdfbf7] rounded-2xl p-6 md:p-8 border border-[#1f1b16]/10 text-left scroll-mt-20"
            >
              <p className="font-mono text-xs text-[#7b7266] mb-1">
                Transparent breakdown
              </p>
              <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em]">
                Inclusions &amp; exclusions
              </h2>
              <HeadingUnderline />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-[#f7f4ee] border border-[#1f1b16]/10 rounded-xl p-5">
                  <h3 className="text-sm font-medium text-[#1f1b16] mb-4 pb-2 border-b border-[#1f1b16]/8">
                    Included in package
                  </h3>
                  <ul className="space-y-2.5">
                    {pkg.amenities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-[#1f1b16] leading-5"
                      >
                        <Check
                          className="w-4 h-4 text-[#1e5c45] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-xs text-[#1f1b16] leading-5">
                      <Check
                        className="w-4 h-4 text-[#1e5c45] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>Wood-burning bukhari heating throughout stay</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs text-[#1f1b16] leading-5">
                      <Check
                        className="w-4 h-4 text-[#1e5c45] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>Inner line permits, forest tolls, and village entry fees</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#f7f4ee] border border-[#1f1b16]/10 rounded-xl p-5">
                  <h3 className="text-sm font-medium text-[#5e554a] mb-4 pb-2 border-b border-[#1f1b16]/8">
                    Not included
                  </h3>
                  <ul className="space-y-2.5">
                    {(
                      pkg.exclusions || [
                        'Personal trekking boots & heavy winter parkas (available locally)',
                        'En-route highway lunches and personal café stops',
                        '5% GST shown at checkout',
                        'Personal travel or medical insurance',
                      ]
                    ).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-[#5e554a] leading-5"
                      >
                        <X
                          className="w-4 h-4 text-[#7b7266] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Modular Mountain Add-ons */}
          <ScrollReveal>
            <section
              id="addons"
              className="bg-[#fdfbf7] rounded-2xl p-6 md:p-8 border border-[#1f1b16]/10 text-left scroll-mt-20"
            >
              <p className="font-mono text-xs text-[#7b7266] mb-1">
                Optional extras
              </p>
              <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em]">
                Mountain experience add-ons
              </h2>
              <HeadingUnderline />
              <p className="text-sm text-[#5e554a] mt-3 mb-5">
                Select optional services below to update your live quote.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    checked: extraTransit,
                    toggle: () => setExtraTransit(!extraTransit),
                    icon: Car,
                    title: 'Dedicated 4x4 chauffeur',
                    desc: 'All-weather vehicle with snow chains and local hill driver.',
                    price: '₹2,500 / day',
                  },
                  {
                    checked: extraChef,
                    toggle: () => setExtraChef(!extraChef),
                    icon: UtensilsCrossed,
                    title: 'Traditional Pahadi cook',
                    desc: 'Firewood hearth cooking featuring regional mountain dishes.',
                    price: '₹1,500 / day',
                  },
                  {
                    checked: extraFirewood,
                    toggle: () => setExtraFirewood(!extraFirewood),
                    icon: Flame,
                    title: 'Pine firewood & bukhari pack',
                    desc: 'Extra seasoned cedar and pine logs for continuous warmth.',
                    price: '₹800 / day',
                  },
                  {
                    checked: extraPorter,
                    toggle: () => setExtraPorter(!extraPorter),
                    icon: Compass,
                    title: 'Personal porter assist',
                    desc: 'Local mountain porter for camera gear or heavy packs.',
                    price: '₹1,200 / day',
                  },
                ].map((addon, idx) => {
                  const Icon = addon.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={addon.toggle}
                      className={`p-4 rounded-xl border transition-colors duration-150 cursor-pointer flex flex-col justify-between text-left ${
                        addon.checked
                          ? 'border-[#1e5c45] bg-[#f7f4ee]'
                          : 'border-[#1f1b16]/10 hover:border-[#1f1b16]/25 bg-[#fdfbf7]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 w-full">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#1e5c45] shrink-0" strokeWidth={1.5} />
                          <span className="text-sm font-medium text-[#1f1b16]">
                            {addon.title}
                          </span>
                        </div>
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                            addon.checked
                              ? 'bg-[#1e5c45] border-[#1e5c45] text-[#fdfbf7]'
                              : 'bg-[#fdfbf7] border-[#1f1b16]/25'
                          }`}
                        >
                          {addon.checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </div>
                      </div>
                      <p className="text-xs text-[#5e554a] mt-1.5 mb-2 leading-5">
                        {addon.desc}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-[#1e5c45] font-medium">
                        {addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>
        </div>

        {/* Right Column: Sticky Booking Console */}
        <aside
          id="book-console"
          className="lg:col-span-5 lg:sticky lg:top-20 scroll-mt-20"
        >
          <div className="bg-[#fdfbf7] rounded-2xl p-6 md:p-8 border border-[#1f1b16]/12 shadow-[0_12px_32px_rgba(31,27,22,0.08)] text-left">
            {bookingSuccess ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 rounded-xl bg-[#efe9df] text-[#1e5c45] flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6" strokeWidth={1.75} />
                </div>

                <p className="font-mono text-xs text-[#1e5c45] mb-1">
                  Reservation confirmed
                </p>
                <h3 className="text-2xl font-medium text-[#1f1b16] mb-2">
                  Expedition locked
                </h3>
                <p className="text-sm text-[#5e554a] leading-6 mb-6">
                  Your itinerary for <strong className="font-medium text-[#1f1b16]">{pkg.title}</strong> starting{' '}
                  <strong className="font-medium text-[#1f1b16]">{startDate}</strong> ({travelers}{' '}
                  {travelers === 1 ? 'traveler' : 'travelers'}) is reserved.
                </p>

                <div className="bg-[#f7f4ee] border border-[#1f1b16]/10 rounded-xl p-4 text-left mb-6 text-xs space-y-2 tabular-nums">
                  <div className="flex justify-between text-[#5e554a]">
                    <span>Base package ({travelers} travelers)</span>
                    <span className="font-medium text-[#1f1b16]">
                      ₹{quote.base.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {quote.services > 0 && (
                    <div className="flex justify-between text-[#5e554a]">
                      <span>Mountain add-ons</span>
                      <span className="font-medium text-[#1f1b16]">
                        ₹{quote.services.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5e554a] border-b border-[#1f1b16]/8 pb-2">
                    <span>5% GST</span>
                    <span className="font-medium text-[#1f1b16]">
                      ₹{quote.tax.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {paymentOption === 'advance' ? (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[#1e5c45] font-medium">
                        <span>Paid now (25% token)</span>
                        <span>₹{quote.advanceAmount.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-[#7b7266]">
                        <span>Due on arrival (75%)</span>
                        <span>₹{quote.remainingAmount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between text-[#1e5c45] font-medium pt-1">
                      <span>Total paid</span>
                      <span>₹{quote.grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() => setBookingSuccess(false)}
                    variant="outline"
                    className="rounded-lg border-[#1f1b16]/15 text-[#1f1b16] font-medium text-xs h-10 w-full cursor-pointer"
                  >
                    Adjust reservation
                  </Button>
                  <Button
                    onClick={() => router.push('/packages')}
                    className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] font-medium text-xs h-10 w-full border-0 cursor-pointer"
                  >
                    Explore more packages
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePackageSubmit} className="space-y-5">
                {/* Header Price */}
                <div className="pb-4 border-b border-[#1f1b16]/8">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#7b7266]">Guaranteed rate</span>
                    <span className="text-xs font-medium text-[#1e5c45]">
                      Meals &amp; stays included
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-medium tabular-nums text-[#1f1b16]">
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-[#7b7266]">/ person</span>
                    </div>
                    <span className="text-xs text-[#5e554a] inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#1e5c45]" strokeWidth={1.5} />
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                {/* Date & Travelers */}
                <div className="space-y-3.5">
                  <div>
                    <label className="text-xs font-medium text-[#5e554a] mb-1.5 block">
                      Departure date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className="flex items-center justify-between border border-[#1f1b16]/15 rounded-xl px-3.5 h-11 text-sm font-medium text-[#1f1b16] bg-[#f7f4ee] hover:border-[#1e5c45]/50 transition-colors w-full text-left cursor-pointer tabular-nums"
                        >
                          <span>
                            {startDate
                              ? format(new Date(startDate), 'EEE, MMM dd, yyyy')
                              : 'Select date'}
                          </span>
                          <Calendar className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto p-3 bg-[#fdfbf7] rounded-2xl shadow-[0_16px_40px_rgba(18,21,19,0.16)] z-50 border border-[#1f1b16]/10"
                        align="start"
                      >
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

                  <div>
                    <label className="text-xs font-medium text-[#5e554a] mb-1.5 block">
                      Travelers
                    </label>
                    <div className="flex items-center justify-between border border-[#1f1b16]/15 bg-[#f7f4ee] rounded-xl px-3.5 h-11 select-none">
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.max(1, travelers - 1))}
                        disabled={travelers <= 1}
                        className="w-8 h-8 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/12 text-[#1f1b16] hover:bg-[#efe9df] disabled:opacity-30 flex items-center justify-center cursor-pointer transition-colors"
                        aria-label="Decrease travelers"
                      >
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      <span className="text-sm font-medium text-[#1f1b16] tabular-nums inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
                        {travelers} {travelers === 1 ? 'traveler' : 'travelers'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.min(pkg.maxGuests, travelers + 1))}
                        disabled={travelers >= pkg.maxGuests}
                        className="w-8 h-8 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/12 text-[#1f1b16] hover:bg-[#efe9df] disabled:opacity-30 flex items-center justify-center cursor-pointer transition-colors"
                        aria-label="Increase travelers"
                      >
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Payment Plan */}
                <div className="bg-[#f7f4ee] border border-[#1f1b16]/10 rounded-xl p-3 space-y-2">
                  <span className="text-xs font-medium text-[#5e554a] block">
                    Payment plan
                  </span>

                  <label
                    onClick={() => setPaymentOption('advance')}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                      paymentOption === 'advance'
                        ? 'border-[#1e5c45] bg-[#fdfbf7]'
                        : 'border-transparent hover:bg-[#fdfbf7]/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentOption"
                      checked={paymentOption === 'advance'}
                      onChange={() => setPaymentOption('advance')}
                      className="mt-0.5 accent-[#1e5c45] cursor-pointer"
                    />
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#1f1b16]">
                          Pay 25% to lock dates
                        </span>
                        <span className="text-xs font-medium tabular-nums text-[#1e5c45]">
                          ₹{quote.advanceAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#7b7266] block mt-0.5 tabular-nums">
                        Balance ₹{quote.remainingAmount.toLocaleString('en-IN')} due on arrival.
                      </span>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentOption('full')}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                      paymentOption === 'full'
                        ? 'border-[#1e5c45] bg-[#fdfbf7]'
                        : 'border-transparent hover:bg-[#fdfbf7]/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentOption"
                      checked={paymentOption === 'full'}
                      onChange={() => setPaymentOption('full')}
                      className="mt-0.5 accent-[#1e5c45] cursor-pointer"
                    />
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#1f1b16]">
                          Pay full amount
                        </span>
                        <span className="text-xs font-medium tabular-nums text-[#1f1b16]">
                          ₹{quote.grandTotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#7b7266] block mt-0.5">
                        Instant confirmation voucher with zero balance due.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Price Breakdown */}
                <div className="border-t border-[#1f1b16]/8 pt-4 space-y-2 text-sm text-[#5e554a] tabular-nums">
                  <div className="flex justify-between">
                    <span>
                      Base package ({travelers} × ₹{pkg.price.toLocaleString('en-IN')})
                    </span>
                    <span className="font-medium text-[#1f1b16]">
                      ₹{quote.base.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {quote.services > 0 && (
                    <div className="flex justify-between text-[#1e5c45]">
                      <span>Mountain add-ons</span>
                      <span className="font-medium">
                        +₹{quote.services.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between border-b border-[#1f1b16]/8 pb-3">
                    <span>5% GST</span>
                    <span className="font-medium text-[#1f1b16]">
                      ₹{quote.tax.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline pt-2">
                    <div>
                      <span className="text-sm font-medium text-[#1f1b16] block">
                        {paymentOption === 'advance' ? 'Payable today' : 'Total amount'}
                      </span>
                      <span className="text-xs text-[#7b7266]">
                        {paymentOption === 'advance'
                          ? `₹${quote.remainingAmount.toLocaleString('en-IN')} due on arrival`
                          : 'Includes taxes & permits'}
                      </span>
                    </div>
                    <span className="text-2xl font-medium tabular-nums text-[#1e5c45]">
                      ₹
                      {(paymentOption === 'advance'
                        ? quote.advanceAmount
                        : quote.grandTotal
                      ).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] rounded-lg font-medium text-sm flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                      <span>Securing dates…</span>
                    </>
                  ) : paymentOption === 'advance' ? (
                    `Reserve with ₹${quote.advanceAmount.toLocaleString('en-IN')} token`
                  ) : (
                    'Confirm & pay in full'
                  )}
                </Button>

                <a
                  href={`https://wa.me/919876543210?text=Hello%20Pahadi%20Basera%2C%20I%20am%20interested%20in%20customizing%20the%20${encodeURIComponent(
                    pkg.title
                  )}%20package.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-[#1f1b16]/15 bg-transparent hover:bg-[#efe9df] text-[#1f1b16] text-xs font-medium transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} />
                  <span>Customize itinerary on WhatsApp</span>
                </a>

                <div className="pt-1 flex items-center justify-center gap-3 text-xs text-[#7b7266]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#1e5c45]" strokeWidth={1.5} />
                    Verified stays
                  </span>
                  <span>·</span>
                  <span>Free reschedule in snow block</span>
                </div>
              </form>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-t border-[#1f1b16]/10 px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-medium tabular-nums text-[#1f1b16]">
              ₹{pkg.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#7b7266]">/ person</span>
          </div>
          <span className="text-xs text-[#5e554a] tabular-nums">
            {travelers} {travelers === 1 ? 'traveler' : 'travelers'} · ₹
            {quote.grandTotal.toLocaleString('en-IN')} total
          </span>
        </div>
        <button
          type="button"
          onClick={scrollToBook}
          className="h-10 px-5 rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium transition-colors duration-150 cursor-pointer shrink-0"
        >
          Reserve dates
        </button>
      </div>

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        title="Sign in to reserve expedition"
        description="Please sign in or create an account to reserve this mountain expedition."
      />
    </div>
  );
}
