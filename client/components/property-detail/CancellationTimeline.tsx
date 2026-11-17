'use client';

import React from 'react';
import { ShieldCheck, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { format, subDays, addDays } from 'date-fns';

interface CancellationTimelineProps {
  checkInDate?: Date;
  policyText?: string;
}

export default function CancellationTimeline({
  checkInDate = addDays(new Date(), 7),
  policyText
}: CancellationTimelineProps) {
  const fullRefundDate = subDays(checkInDate, 3);
  const partialRefundDate = subDays(checkInDate, 1);

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs text-left">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 block mb-1">
            Flexibility Guarantee
          </span>
          <h3 className="text-xl font-bold tracking-tight text-gray-900">
            Cancellation Policy Timeline
          </h3>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Flexible Stays</span>
        </div>
      </div>

      {policyText && (
        <p className="text-xs text-gray-500 mb-6 leading-relaxed">
          {policyText}
        </p>
      )}

      {/* Visual Stepper Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-500 space-y-6">
        
        {/* Step 1: Full Refund */}
        <div className="relative">
          <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h4 className="text-sm font-bold text-gray-900">
              Full 100% Refund Window
            </h4>
            <span className="text-xs font-bold text-emerald-600">
              Until {format(fullRefundDate, 'MMM dd, h:mm a')}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Cancel before this date to receive a full 100% refund of your stay cost. No questions asked.
          </p>
        </div>

        {/* Step 2: Partial Refund */}
        <div className="relative">
          <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs">
            <Clock className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h4 className="text-sm font-bold text-gray-900">
              50% Refund Window
            </h4>
            <span className="text-xs font-bold text-amber-600">
              Until {format(partialRefundDate, 'MMM dd, h:mm a')}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Cancel up to 24 hours prior to check-in for a 50% refund (minus standard gateway processing).
          </p>
        </div>

        {/* Step 3: Check-in / Non-refundable */}
        <div className="relative">
          <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-5 h-5 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center shadow-xs">
            <AlertCircle className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h4 className="text-sm font-bold text-gray-900">
              Check-In (Non-refundable)
            </h4>
            <span className="text-xs font-bold text-gray-500">
              {format(checkInDate, 'MMM dd, 2:00 PM')}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Non-refundable after check-in begins. The host has prepared the chalet specifically for your arrival.
          </p>
        </div>

      </div>

    </div>
  );
}
