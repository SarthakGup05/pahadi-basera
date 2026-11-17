'use client';

import React from 'react';
import { Info } from 'lucide-react';

interface PriceTaxToggleProps {
  showTotalWithTaxes: boolean;
  onToggle: (checked: boolean) => void;
  nightsCount?: number;
}

export default function PriceTaxToggle({
  showTotalWithTaxes,
  onToggle,
  nightsCount = 1
}: PriceTaxToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 p-3.5 sm:p-4 bg-white border border-gray-200/90 rounded-2xl shadow-xs">
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5">
          <span className="text-xs sm:text-sm font-bold text-gray-900 tracking-tight">
            Display total price before taxes or with taxes
          </span>
          <span className="group relative cursor-pointer">
            <Info className="w-3.5 h-3.5 text-gray-400 hover:text-emerald-600 transition-colors" />
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 hidden group-hover:block w-48 p-2 bg-zinc-900 text-white text-[10px] leading-tight rounded-lg shadow-lg z-50 text-center">
              Includes 5% GST and estimated stay total for your dates.
            </span>
          </span>
        </div>
        <p className="text-[11px] text-gray-500 font-medium mt-0.5">
          {showTotalWithTaxes 
            ? `Showing all-inclusive total for ${nightsCount} ${nightsCount === 1 ? 'night' : 'nights'} including 5% GST` 
            : 'Showing base price per night without taxes'}
        </p>
      </div>

      {/* Switch Toggle */}
      <button
        type="button"
        role="switch"
        aria-checked={showTotalWithTaxes}
        onClick={() => onToggle(!showTotalWithTaxes)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
          showTotalWithTaxes ? 'bg-emerald-600' : 'bg-gray-200'
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
            showTotalWithTaxes ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
