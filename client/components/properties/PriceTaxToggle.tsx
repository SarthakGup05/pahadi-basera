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
  nightsCount = 1,
}: PriceTaxToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#f7f4ee] border border-[#1f1b16]/10 rounded-xl">
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-[#1f1b16]">
            Show total with 5% GST
          </span>
          <span className="group relative cursor-pointer">
            <Info className="w-3.5 h-3.5 text-[#7b7266] hover:text-[#1e5c45] transition-colors" strokeWidth={1.5} />
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 hidden group-hover:block w-48 p-2 bg-[#121513] text-[#f4f1ea] text-[11px] leading-tight rounded-lg shadow-md z-50 text-center">
              Includes 5% GST for {nightsCount} {nightsCount === 1 ? 'night' : 'nights'}.
            </span>
          </span>
        </div>
        <p className="text-[11px] text-[#7b7266]">
          {showTotalWithTaxes
            ? `All-inclusive for ${nightsCount} ${nightsCount === 1 ? 'night' : 'nights'}`
            : 'Base nightly rate'}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={showTotalWithTaxes}
        onClick={() => onToggle(!showTotalWithTaxes)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 focus:outline-none ${
          showTotalWithTaxes ? 'bg-[#1e5c45]' : 'bg-[#1f1b16]/20'
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-[#fdfbf7] shadow-sm transition-transform duration-150 ${
            showTotalWithTaxes ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
