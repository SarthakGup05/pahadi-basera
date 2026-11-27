'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  CalendarDays,
  Users,
  MapPin,
  ArrowRight,
  Compass,
  Phone,
  Clock,
  Tag,
  Mountain,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

function ThankYouContent() {
  const searchParams = useSearchParams();

  const queryType = searchParams.get('type') || 'stay';
  const refCode = searchParams.get('ref') || '';
  const title = searchParams.get('title') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '';
  const total = searchParams.get('total') || '';
  const coupon = searchParams.get('coupon') || '';

  const headlineMap: Record<string, string> = {
    stay: 'Your stay query is with our mountain hosts',
    package: 'Your expedition inquiry has been received',
    contact: 'Thank you for writing to Pahadi Basera',
    query: 'Your travel query has been received',
  };

  const subtitleMap: Record<string, string> = {
    stay: 'Our local concierge team is reviewing your dates and preferences and will reach out shortly with availability and next steps.',
    package: 'Our expedition desk is checking trail permits, seasonal weather windows, and guide availability for your selected dates.',
    contact: 'A member of our Uttarakhand hospitality desk will reply within 24 hours.',
    query: 'Our local concierge team will reach out shortly with tailored recommendations.',
  };

  const headline = headlineMap[queryType] || headlineMap.query;
  const subtitle = subtitleMap[queryType] || subtitleMap.query;

  const formattedTotal = total && !Number.isNaN(Number(total))
    ? `₹${Number(total).toLocaleString('en-IN')}`
    : '';

  return (
    <div className="bg-[#f7f4ee] min-h-screen flex flex-col justify-center py-10 sm:py-14 px-4 sm:px-6 font-sans text-[#1f1b16]">
      <div className="max-w-[1160px] w-full mx-auto space-y-8">
        {/* Top Brand Mark (Dark Contrast on Warm Paper) */}
        <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-3 duration-500 fill-mode-both">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-[10px] bg-[#1f1b16] text-[#fdfbf7] flex items-center justify-center transition-transform duration-200 group-hover:scale-95">
              <Mountain className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span className="text-lg sm:text-xl font-light tracking-[0.2em] uppercase text-[#1f1b16]">
              Pahadi <span className="font-semibold text-[#1e5c45]">Basera</span>
            </span>
          </Link>

          <Link
            href="/"
            className="text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] transition-colors duration-150"
          >
            Return home
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Confirmation, Summary & Next Steps */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[#efe9df] border border-[#1f1b16]/10 text-[#1e5c45] text-xs font-medium animate-in fade-in zoom-in-95 duration-500 delay-75 fill-mode-both">
              <CheckCircle2 className="w-4 h-4 animate-in zoom-in-50 duration-500 delay-150 fill-mode-both" strokeWidth={1.75} />
              <span>Query submitted</span>
              {refCode && (
                <span className="font-mono text-[#1f1b16] pl-2 border-l border-[#1f1b16]/15">
                  #{refCode}
                </span>
              )}
            </div>

            <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.02em] leading-[1.12] text-[#1f1b16]">
                {headline}
              </h1>
              <p className="text-base text-[#5e554a] leading-relaxed max-w-xl">
                {subtitle}
              </p>
            </div>

            {/* Query Summary Card */}
            {(title || checkIn || guests || formattedTotal || coupon) && (
              <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 shadow-[0_2px_8px_rgba(31,27,22,0.04)] space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 fill-mode-both">
                <div className="flex items-center justify-between border-b border-[#1f1b16]/8 pb-3">
                  <span className="text-xs font-medium text-[#7b7266]">
                    Inquiry summary
                  </span>
                  <span className="text-xs font-medium text-[#1e5c45]">
                    Awaiting host confirmation
                  </span>
                </div>

                {title && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                      <MapPin className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#7b7266]">Selected experience</span>
                      <span className="text-sm font-medium text-[#1f1b16]">{title}</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {checkIn && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                        <CalendarDays className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="block text-xs text-[#7b7266]">Dates</span>
                        <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
                          {checkIn}{checkOut ? ` to ${checkOut}` : ''}
                        </span>
                      </div>
                    </div>
                  )}

                  {guests && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                        <Users className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="block text-xs text-[#7b7266]">Travellers</span>
                        <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
                          {guests} {Number(guests) === 1 ? 'guest' : 'guests'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {(coupon || formattedTotal) && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1f1b16]/8">
                    {coupon ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1e5c45] bg-[#efe9df] px-2.5 py-1 rounded-md">
                        <Tag className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Coupon <span className="font-mono">{coupon}</span> applied
                      </span>
                    ) : (
                      <span className="text-xs text-[#7b7266]">Estimated stay total</span>
                    )}
                    {formattedTotal && (
                      <span className="text-base font-medium text-[#1f1b16] tabular-nums">
                        {formattedTotal}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* What Happens Next */}
            <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
              <h2 className="text-sm font-medium text-[#1f1b16]">
                What happens next
              </h2>
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1f1b16]">Host availability check</p>
                    <p className="text-xs text-[#5e554a] mt-0.5">
                      Our desk confirms live room availability and seasonal road conditions with the local caretaker.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                    <Phone className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1f1b16]">Personal itinerary call or message</p>
                    <p className="text-xs text-[#5e554a] mt-0.5">
                      We reach out on your email or phone with transfer options, meal preferences, and confirmation details.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-[8px] bg-[#efe9df] flex items-center justify-center text-[#1e5c45] shrink-0">
                    <Compass className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1f1b16]">Slow-travel arrival guide</p>
                    <p className="text-xs text-[#5e554a] mt-0.5">
                      Once confirmed, you receive offline route notes, packing tips, and direct caretaker contact.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1 animate-in fade-in slide-in-from-bottom-3 duration-500 delay-300 fill-mode-both">
              <Button
                asChild
                className="h-11 px-6 rounded-[10px] bg-[#1e5c45] hover:bg-[#174836] text-[#fdfbf7] text-sm font-medium transition-colors duration-150"
              >
                <Link href="/properties" className="inline-flex items-center gap-2">
                  <span>Browse more stays</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 px-6 rounded-[10px] bg-[#fdfbf7] hover:bg-[#efe9df] text-[#1f1b16] border-[#1f1b16]/15 text-sm font-medium transition-colors duration-150"
              >
                <Link href="/regions">
                  Explore regions
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: Editorial Tourism Photograph */}
          <div className="lg:col-span-5 animate-in fade-in slide-in-from-bottom-6 zoom-in-95 duration-700 delay-200 fill-mode-both">
            <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-3 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#efe9df]">
                <img
                  src="/images/thank-you-himalayas.jpg"
                  alt="Warm chai on a Himalayan wooden veranda overlooking misty mountain peaks"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = 'true';
                      img.src = '/images/hero-himalayas.jpg';
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-[#1f1b16]">
                    Warm welcome from Uttarakhand
                  </p>
                  <p className="text-xs text-[#7b7266]">
                    Handpicked stone cottages, pine ridges, and local hospitality
                  </p>
                </div>
                <span className="font-mono text-xs text-[#7b7266] shrink-0">
                  2,200m+
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f7f4ee] min-h-screen pt-32 px-4 text-center text-sm text-[#5e554a]">
          Loading confirmation...
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
