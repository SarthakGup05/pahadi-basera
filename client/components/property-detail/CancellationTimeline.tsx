'use client';

import React from 'react';
import { ShieldCheck, Check, Clock, AlertCircle } from 'lucide-react';
import { format, subDays, addDays } from 'date-fns';

interface CancellationTimelineProps {
  checkInDate?: Date;
  policyText?: string;
}

export default function CancellationTimeline({
  checkInDate = addDays(new Date(), 7),
  policyText,
}: CancellationTimelineProps) {
  const fullRefundDate = subDays(checkInDate, 3);
  const partialRefundDate = subDays(checkInDate, 1);

  return (
    <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 md:p-8 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <p className="font-mono text-xs text-[#7b7266] mb-1">
            Refund schedule
          </p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#1f1b16] tracking-[-0.015em]">
            Cancellation policy
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/10 text-[#1e5c45] text-xs font-medium self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
          <span>Flexible stays</span>
        </div>
      </div>

      {policyText && (
        <p className="text-sm text-[#5e554a] mb-6 leading-6">{policyText}</p>
      )}

      <div className="relative pl-6 border-l border-[#1f1b16]/15 space-y-6">
        <div className="relative">
          <div className="absolute -left-[33px] top-0 w-4 h-4 rounded-full bg-[#1e5c45] text-[#fdfbf7] flex items-center justify-center">
            <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="text-sm font-medium text-[#1f1b16]">
              Full 100% refund
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#1e5c45]">
              Until {format(fullRefundDate, 'MMM dd, h:mm a')}
            </span>
          </div>
          <p className="text-xs text-[#5e554a] mt-1 leading-5">
            Cancel before this cutoff for a full refund of your stay amount.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -left-[33px] top-0 w-4 h-4 rounded-full bg-[#efe9df] border border-[#1f1b16]/25 text-[#5e554a] flex items-center justify-center">
            <Clock className="w-2.5 h-2.5" strokeWidth={2} />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="text-sm font-medium text-[#1f1b16]">
              50% refund window
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#5e554a]">
              Until {format(partialRefundDate, 'MMM dd, h:mm a')}
            </span>
          </div>
          <p className="text-xs text-[#5e554a] mt-1 leading-5">
            Cancel up to 24 hours before check-in for a 50% stay refund.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -left-[33px] top-0 w-4 h-4 rounded-full bg-[#efe9df] border border-[#1f1b16]/25 text-[#7b7266] flex items-center justify-center">
            <AlertCircle className="w-2.5 h-2.5" strokeWidth={2} />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="text-sm font-medium text-[#1f1b16]">
              Check-in (non-refundable)
            </h3>
            <span className="font-mono text-xs tabular-nums text-[#7b7266]">
              {format(checkInDate, 'MMM dd, h:mm a')}
            </span>
          </div>
          <p className="text-xs text-[#5e554a] mt-1 leading-5">
            Bookings cancelled within 24 hours of check-in are non-refundable.
          </p>
        </div>
      </div>
    </div>
  );
}
