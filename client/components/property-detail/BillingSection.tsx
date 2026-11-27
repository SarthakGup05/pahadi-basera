'use client';

import React, { useState } from 'react';
import { ArrowLeft, Check, Star, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { PropertyItem } from '@/lib/propertiesData';
import BookingForm from './BookingForm';
import { toast } from 'sonner';

interface BillingSectionProps {
  property: PropertyItem;
  dateRange: DateRange | undefined;
  setDateRange: (range: DateRange | undefined) => void;
  selectedServices: Map<string, boolean>;
  onToggleService: (id: string) => void;
  quotation: any;
  isLoading: boolean;
}

type PanelMode = 'quote' | 'book' | 'inquiry';

export default function BillingSection({
  property,
  dateRange,
  setDateRange,
  selectedServices,
  onToggleService,
  quotation,
  isLoading,
}: BillingSectionProps) {
  const [panelMode, setPanelMode] = useState<PanelMode>('quote');
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryContact, setInquiryContact] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryContact.trim() || !inquiryMessage.trim()) {
      toast.error('Please fill in your name, contact, and question.');
      return;
    }
    setInquirySent(true);
    toast.success('Your query has been sent to the host.');
  };

  return (
    <aside
      id="booking-card"
      className="lg:col-span-5 lg:sticky lg:top-24 bg-[#fdfbf7] border border-[#1f1b16]/12 rounded-2xl shadow-[0_12px_32px_rgba(31,27,22,0.08)] text-left overflow-hidden"
    >
      {panelMode === 'quote' && (
        <div className="p-6 md:p-8">
          {/* Rate & Rating Header */}
          <div className="flex items-baseline justify-between gap-4 pb-5 mb-5 border-b border-[#1f1b16]/8">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-medium tabular-nums text-[#1f1b16]">
                ₹{(property.pricePerNight || 4500).toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-[#7b7266]">/ night</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs text-[#1f1b16] font-medium tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#1f1b16] text-[#1f1b16]" strokeWidth={1.5} />
              <span>{property.rating || '4.95'}</span>
              <span className="text-[#7b7266] font-normal">
                ({property.reviewsCount || 28})
              </span>
            </div>
          </div>

          {/* Date Range Picker */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="w-full grid grid-cols-2 border border-[#1f1b16]/15 rounded-xl mb-5 overflow-hidden cursor-pointer hover:border-[#1e5c45]/50 transition-colors duration-150 bg-[#f7f4ee] divide-x divide-[#1f1b16]/10 text-left"
              >
                <div className="flex flex-col px-4 py-3">
                  <span className="text-xs text-[#7b7266] mb-0.5">Check-in</span>
                  <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
                    {dateRange?.from ? format(dateRange.from, 'MMM dd, yyyy') : 'Select date'}
                  </span>
                </div>
                <div className="flex flex-col px-4 py-3">
                  <span className="text-xs text-[#7b7266] mb-0.5">Check-out</span>
                  <span className="text-sm font-medium text-[#1f1b16] tabular-nums">
                    {dateRange?.to ? format(dateRange.to, 'MMM dd, yyyy') : 'Select date'}
                  </span>
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto p-4 bg-[#fdfbf7] border border-[#1f1b16]/10 shadow-[0_16px_40px_rgba(18,21,19,0.16)] rounded-2xl z-[1000] overflow-hidden"
              align="end"
            >
              <ShadcnCalendar
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
                disabled={{ before: new Date() }}
                className="rounded-xl border-0 p-0"
              />
            </PopoverContent>
          </Popover>

          {/* Optional Add-on Services */}
          {property.services && property.services.length > 0 && (
            <div className="flex flex-col gap-2.5 mb-5">
              <span className="text-xs font-medium text-[#5e554a]">
                Add-on experiences
              </span>
              {property.services.map((service) => {
                const isSelected = selectedServices.get(service.id) === true;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    className={`w-full flex items-center justify-between border rounded-xl px-3.5 py-2.5 cursor-pointer transition-colors duration-150 text-left ${
                      isSelected
                        ? 'border-[#1e5c45] bg-[#f7f4ee]'
                        : 'border-[#1f1b16]/10 hover:border-[#1f1b16]/25'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#1e5c45] border-[#1e5c45] text-[#fdfbf7]'
                            : 'bg-[#fdfbf7] border-[#1f1b16]/25'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </div>
                      <span className="text-sm text-[#1f1b16] truncate">
                        {service.label || service.serviceType}
                      </span>
                    </div>
                    <span className="text-xs font-medium tabular-nums text-[#5e554a] shrink-0 ml-2">
                      +₹{Number(service.pricePerUnit).toLocaleString('en-IN')}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Price Breakdown */}
          {isLoading ? (
            <div className="py-8 border-t border-[#1f1b16]/8 text-center">
              <span className="text-xs text-[#7b7266]">Calculating stay quote…</span>
            </div>
          ) : quotation ? (
            <div className="border-t border-[#1f1b16]/8 pt-5">
              <div className="space-y-2.5 text-sm text-[#5e554a]">
                <div className="flex items-center justify-between">
                  <span>
                    Base stay ({quotation.nights}{' '}
                    {quotation.nights === 1 ? 'night' : 'nights'})
                  </span>
                  <span className="font-medium tabular-nums text-[#1f1b16]">
                    ₹{Number(quotation.baseStayCost).toLocaleString('en-IN')}
                  </span>
                </div>

                {quotation.servicesCost > 0 && (
                  <div className="flex items-center justify-between">
                    <span>Add-on experiences</span>
                    <span className="font-medium tabular-nums text-[#1f1b16]">
                      ₹{Number(quotation.servicesCost).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                {quotation.securityDeposit > 0 && (
                  <div className="flex items-center justify-between">
                    <span>Refundable deposit</span>
                    <span className="font-medium tabular-nums text-[#1f1b16]">
                      ₹{Number(quotation.securityDeposit).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between pb-3 border-b border-[#1f1b16]/8">
                  <span>Estimated taxes (5%)</span>
                  <span className="font-medium tabular-nums text-[#1f1b16]">
                    ₹{Number(quotation.taxAmount).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between mt-4 mb-5">
                <div>
                  <span className="block text-sm font-medium text-[#1f1b16]">
                    Total estimate
                  </span>
                  <span className="text-xs text-[#7b7266]">
                    You won&apos;t be charged until host confirms
                  </span>
                </div>
                <span className="text-2xl font-medium tabular-nums text-[#1e5c45]">
                  ₹{Number(quotation.totalWithTaxes).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setPanelMode('book')}
                  className="w-full h-11 rounded-lg bg-[#1e5c45] hover:bg-[#164634] active:scale-[0.98] text-[#fdfbf7] text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                >
                  Request to book
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setInquirySent(false);
                    setPanelMode('inquiry');
                  }}
                  className="w-full h-10 rounded-lg border border-[#1f1b16]/15 bg-transparent hover:bg-[#efe9df] text-[#1f1b16] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
                  <span>Ask host a question</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-6 border-t border-[#1f1b16]/8 text-center">
              <p className="text-xs text-[#7b7266]">
                Select check-in and check-out dates above to see your stay estimate.
              </p>
              <button
                type="button"
                onClick={() => {
                  setInquirySent(false);
                  setPanelMode('inquiry');
                }}
                className="mt-4 w-full h-10 rounded-lg border border-[#1f1b16]/15 bg-transparent hover:bg-[#efe9df] text-[#1f1b16] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
                <span>Ask host a question</span>
              </button>
            </div>
          )}
        </div>
      )}

      {panelMode === 'book' && (
        <div className="p-6 md:p-8">
          <button
            type="button"
            onClick={() => setPanelMode('quote')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] mb-5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to estimate</span>
          </button>

          <BookingForm
            property={property}
            checkIn={dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : '2026-06-01'}
            checkOut={dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : '2026-06-05'}
            selectedServices={selectedServices}
            totalAmount={quotation?.totalWithTaxes ?? 0}
            nights={quotation?.nights ?? 0}
            onClose={() => setPanelMode('quote')}
          />
        </div>
      )}

      {panelMode === 'inquiry' && (
        <div className="p-6 md:p-8">
          <button
            type="button"
            onClick={() => setPanelMode('quote')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] mb-5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to estimate</span>
          </button>

          {inquirySent ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#efe9df] flex items-center justify-center mx-auto text-[#1e5c45]">
                <CheckCircle2 className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium text-[#1f1b16]">
                Query received
              </h3>
              <p className="text-sm text-[#5e554a] leading-6">
                {property.hostName || 'The host'} typically responds{' '}
                {property.hostResponseTime?.toLowerCase() || 'within 2 hours'}.
              </p>
              <button
                type="button"
                onClick={() => setPanelMode('quote')}
                className="mt-2 h-10 px-5 rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium transition-colors cursor-pointer"
              >
                Return to stay quote
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div>
                <h3 className="text-xl font-medium text-[#1f1b16]">
                  Ask {property.hostName || 'the host'}
                </h3>
                <p className="text-xs text-[#7b7266] mt-1">
                  Ask about road conditions, snowfall, cab pickup, or custom group stays.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5e554a] mb-1.5">
                  Your name
                </label>
                <input
                  type="text"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full h-10 px-3 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/15 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus:outline-none focus:border-[#1e5c45]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5e554a] mb-1.5">
                  Phone or email
                </label>
                <input
                  type="text"
                  value={inquiryContact}
                  onChange={(e) => setInquiryContact(e.target.value)}
                  placeholder="+91 98765 43210 or email"
                  className="w-full h-10 px-3 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/15 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus:outline-none focus:border-[#1e5c45]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5e554a] mb-1.5">
                  Your question
                </label>
                <textarea
                  rows={3}
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Is the approach road clear for a hatchback this weekend?"
                  className="w-full p-3 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/15 text-sm text-[#1f1b16] placeholder:text-[#7b7266]/70 focus:outline-none focus:border-[#1e5c45] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#1e5c45] hover:bg-[#164634] active:scale-[0.98] text-[#fdfbf7] text-sm font-medium transition-colors duration-150 cursor-pointer"
              >
                Send inquiry
              </button>
            </form>
          )}
        </div>
      )}
    </aside>
  );
}
