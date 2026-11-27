'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { Loader2, AlertCircle, Share2, Heart, ArrowLeft, Star } from 'lucide-react';
import { toast } from 'sonner';

import { PropertyItem, defaultProperties } from '@/lib/propertiesData';
import api from '@/lib/api';

// Import modular page-specific subcomponents
import PropertyGallery from '@/components/property-detail/PropertyGallery';
import LightboxModal from '@/components/property-detail/LightboxModal';
import PropertyDetailsCard from '@/components/property-detail/PropertyDetailsCard';
import StayHighlights from '@/components/property-detail/StayHighlights';
import MountainTerrainCard from '@/components/property-detail/MountainTerrainCard';
import CancellationTimeline from '@/components/property-detail/CancellationTimeline';
import AmenitiesSection from '@/components/property-detail/AmenitiesSection';
import GuidelinesSection from '@/components/property-detail/GuidelinesSection';
import ReviewsSection from '@/components/property-detail/ReviewsSection';
import BillingSection from '@/components/property-detail/BillingSection';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [property, setProperty] = useState<PropertyItem | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Quotation States initialized to dynamic future dates
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    const from = new Date();
    from.setDate(from.getDate() + 7);
    const to = new Date();
    to.setDate(to.getDate() + 11);
    return { from, to };
  });
  const [checkIn, setCheckIn] = useState<string>(() => {
    const from = new Date();
    from.setDate(from.getDate() + 7);
    return format(from, 'yyyy-MM-dd');
  });
  const [checkOut, setCheckOut] = useState<string>(() => {
    const to = new Date();
    to.setDate(to.getDate() + 11);
    return format(to, 'yyyy-MM-dd');
  });
  const [selectedServices, setSelectedServices] = useState<Map<string, boolean>>(new Map());
  const [quotation, setQuotation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch property dynamically from backend (with static fallback)
  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      setPageLoading(true);
      try {
        const { data } = await api.get(`/api/properties/get-property/${id}`);
        if (data) {
          const rawImages: string[] = Array.isArray(data.images)
            ? data.images.map((img: any) => (typeof img === 'string' ? img : img.url)).filter(Boolean)
            : [];

          const defaultImg = 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1920&auto=format&fit=crop';
          const primaryImg = rawImages[0] || data.bgImage || defaultImg;

          const mappedProperty: PropertyItem = {
            id: data.id,
            title: data.title || 'Himalayan Retreat',
            location: data.location || 'Uttarakhand, India',
            tag: data.tag || 'Handcrafted Retreat',
            tagVariant: data.tagVariant || 'green',
            pricePerNight: Number(data.pricePerNight || data.basePrice || 4500),
            rating: Number(data.rating) || 4.9,
            reviewsCount: Array.isArray(data.reviews) ? data.reviews.length : Number(data.reviewsCount) || 0,
            maxGuests: Number(data.maxGuests || data.guests) || 4,
            guests: Number(data.guests) || 2,
            bedrooms: Number(data.bedrooms) || 1,
            bathrooms: Number(data.bathrooms) || 1,
            images: rawImages.length > 0 ? rawImages : [primaryImg],
            bgImage: primaryImg,
            about: data.about || data.description?.slice(0, 150) || 'Scenic sanctuary nestled in the serene high Himalayas.',
            description: data.description || '',
            shortDescription: data.shortDescription || data.description?.slice(0, 120) || '',
            hostName: data.hostName || 'Local Host',
            hostBio: data.hostBio || 'Native Himalayan resident welcoming mindful travellers.',
            hostPhone: data.hostPhone || '+91 98765 43210',
            hostEmail: data.hostEmail || 'host@pahadibasera.com',
            hostAvatar: data.hostAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
            hostResponseTime: data.hostResponseTime || 'Within 2 hours',
            checkInTime: data.checkInTime || data.checkIn || '02:00 PM',
            checkOutTime: data.checkOutTime || data.checkOut || '11:00 AM',
            checkIn: data.checkInTime || data.checkIn || '02:00 PM',
            checkOut: data.checkOutTime || data.checkOut || '11:00 AM',
            selfCheckIn: data.selfCheckIn || 'Self check-in available',
            petsAllowed: data.petsAllowed || false,
            smokingPolicy: data.smokingPolicy || 'Designated outdoor zones only',
            cancellationPolicy: data.cancellationPolicy || 'Flexible 48-hour cancellation policy',
            amenities: Array.isArray(data.amenities) ? data.amenities : [],
            altitude: Number(data.altitude) || 2200,
            type: data.type || 'COTTAGE',
            services: Array.isArray(data.services) ? data.services : []
          };
          setProperty(mappedProperty);

          // Save to user's recently viewed in localStorage
          try {
            const prev = JSON.parse(localStorage.getItem('pb_recently_viewed') || '[]');
            const next = [mappedProperty.id, ...prev.filter((itemId: string) => itemId !== mappedProperty.id)].slice(0, 8);
            localStorage.setItem('pb_recently_viewed', JSON.stringify(next));
          } catch (e) {}

          // Map real DB reviews if present
          if (Array.isArray(data.reviews) && data.reviews.length > 0) {
            setReviews(data.reviews.map((r: any, idx: number) => ({
              id: r.id || idx + 1,
              author: r.user?.fullName || r.userName || 'Verified Explorer',
              role: 'Mountain Traveler',
              date: r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recent',
              rating: Number(r.rating) || 5,
              avatar: r.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
              comment: r.comment || r.content || 'Exceptional experience in the lap of nature.'
            })));
          } else {
            setReviews([]);
          }
          return;
        }

        // Try local fallback
        const localMatch = defaultProperties.find((p) => p.id === id);
        if (localMatch) {
          setProperty(localMatch);
          try {
            const prev = JSON.parse(localStorage.getItem('pb_recently_viewed') || '[]');
            const next = [localMatch.id, ...prev.filter((itemId: string) => itemId !== localMatch.id)].slice(0, 8);
            localStorage.setItem('pb_recently_viewed', JSON.stringify(next));
          } catch (e) {}
        } else {
          setNotFound(true);
        }
      } catch (err) {
        // Fallback to local catalog if API is offline
        const localMatch = defaultProperties.find((p) => p.id === id);
        if (localMatch) {
          setProperty(localMatch);
          try {
            const prev = JSON.parse(localStorage.getItem('pb_recently_viewed') || '[]');
            const next = [localMatch.id, ...prev.filter((itemId: string) => itemId !== localMatch.id)].slice(0, 8);
            localStorage.setItem('pb_recently_viewed', JSON.stringify(next));
          } catch (e) {}
        } else {
          setNotFound(true);
        }
      } finally {
        setPageLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  // Keep string checkIn/checkOut synchronized with dateRange picker selection
  useEffect(() => {
    if (dateRange?.from) {
      setCheckIn(format(dateRange.from, 'yyyy-MM-dd'));
    }
    if (dateRange?.to) {
      setCheckOut(format(dateRange.to, 'yyyy-MM-dd'));
    }
  }, [dateRange]);

  // Gallery Interactive State
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  // Call dynamic backend quotation API
  const calculateQuote = async () => {
    if (!property || !dateRange?.from || !dateRange?.to) {
      setQuotation(null);
      return;
    }
    setIsLoading(true);
    try {
      const servicesPayload = Array.from(selectedServices.keys())
        .filter(key => selectedServices.get(key) === true)
        .map(key => ({
          serviceId: key,
          quantity: 1
        }));

      const { data } = await api.post('/api/properties/calculate-quotation', {
        propertyId: id,
        checkIn,
        checkOut,
        selectedServices: servicesPayload
      });

      setQuotation(data);
    } catch (err: any) {
      // Local fallback calculation based on fetched property details
      const date1 = new Date(checkIn);
      const date2 = new Date(checkOut);
      const nights = Math.max(1, Math.ceil((date2.getTime() - date1.getTime()) / (1000 * 3600 * 24)));
      
      const baseStayCost = (property.pricePerNight || 4500) * nights;
      let servicesCost = 0;
      const servicesBreakdown: any[] = [];
      
      (property.services || []).forEach((s: any) => {
        if (selectedServices.get(s.id) === true) {
          const unitPrice = Number(s.pricePerUnit) || 0;
          servicesCost += unitPrice;
          servicesBreakdown.push({
            serviceType: s.serviceType || 'Service',
            subtotal: unitPrice
          });
        }
      });

      const securityDeposit = property.securityDeposit || 0;
      const taxableAmount = baseStayCost + servicesCost;
      const taxAmount = parseFloat((taxableAmount * 0.05).toFixed(2));
      const totalWithoutTaxes = taxableAmount + securityDeposit;
      const totalWithTaxes = totalWithoutTaxes + taxAmount;

      setQuotation({
        nights,
        baseStayCost,
        servicesCost,
        securityDeposit,
        taxAmount,
        totalWithoutTaxes,
        totalWithTaxes,
        servicesBreakdown
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (property) {
      calculateQuote();
    }
  }, [checkIn, checkOut, selectedServices, property]);

  const handleToggleService = (serviceId: string) => {
    setSelectedServices(prev => {
      const next = new Map(prev);
      next.set(serviceId, !prev.get(serviceId));
      return next;
    });
  };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col items-center justify-center p-8">
        <Loader2 className="w-6 h-6 text-[#1e5c45] animate-spin mb-3" strokeWidth={1.5} />
        <p className="text-xs font-mono text-[#7b7266]">Loading stay details…</p>
      </div>
    );
  }

  if (notFound || !property) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-[#efe9df] flex items-center justify-center text-[#1f1b16] mb-4">
          <AlertCircle className="w-6 h-6" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-medium text-[#1f1b16] mb-2">
          Homestay not found
        </h2>
        <p className="text-sm text-[#5e554a] max-w-md mb-6">
          The property you requested does not exist or may have been unlisted.
        </p>
        <Button asChild className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] px-5 h-10 text-xs font-medium">
          <Link href="/properties">Return to stays</Link>
        </Button>
      </div>
    );
  }

  const galleryImages = property.images && property.images.length > 0
    ? property.images
    : [property.bgImage || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1920&auto=format&fit=crop'];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Stay link copied to clipboard');
    } catch {
      toast.info('Copy the URL from your browser address bar to share');
    }
  };

  const scrollToBooking = () => {
    const el = document.getElementById('booking-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-24 lg:pb-16 font-sans text-[#1f1b16] antialiased relative">
      {/* 1. Immediate Editorial Header */}
      <header className="max-w-6xl mx-auto px-6 md:px-8 pt-24 md:pt-28 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>All Himalayan stays</span>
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
              onClick={() => setIsWishlisted(!isWishlisted)}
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
          {property.title}
        </h1>
        <HeadingUnderline />

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5e554a]">
          <span className="font-medium text-[#1f1b16]">{property.location}</span>
          <span className="text-[#1f1b16]/25">·</span>
          <span className="font-mono text-xs tabular-nums text-[#7b7266]">
            {(property.altitude || 2200).toLocaleString()} m
          </span>
          <span className="text-[#1f1b16]/25">·</span>
          <span className="inline-flex items-center gap-1 text-[#1f1b16] font-medium tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#1f1b16] text-[#1f1b16]" strokeWidth={1.5} />
            {property.rating || '4.95'}
            <span className="text-[#7b7266] font-normal">
              ({property.reviewsCount || 28} reviews)
            </span>
          </span>
        </div>
      </header>

      {/* 2. Photo Gallery */}
      <PropertyGallery
        property={property}
        galleryImages={galleryImages}
        onPhotoClick={setActivePhotoIdx}
      />

      {/* 3. Main Split Container: Details (Left) & Sticky Booking / Query Card (Right) */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 mt-8 md:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <ScrollReveal>
              <PropertyDetailsCard property={property} />
            </ScrollReveal>
            <ScrollReveal delay={50}>
              <StayHighlights property={property} />
            </ScrollReveal>
            <ScrollReveal delay={50}>
              <MountainTerrainCard property={property} />
            </ScrollReveal>
            <ScrollReveal delay={50}>
              <AmenitiesSection property={property} />
            </ScrollReveal>
            <ScrollReveal delay={50}>
              <CancellationTimeline
                policyText={property.cancellationPolicy}
                checkInDate={dateRange?.from}
              />
            </ScrollReveal>
            <ScrollReveal delay={50}>
              <GuidelinesSection property={property} />
            </ScrollReveal>
            <ScrollReveal delay={50}>
              <ReviewsSection property={property} reviews={reviews} />
            </ScrollReveal>
          </div>

          <BillingSection
            property={property}
            dateRange={dateRange}
            setDateRange={setDateRange}
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            quotation={quotation}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-t border-[#1f1b16]/10 px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-medium tabular-nums text-[#1f1b16]">
              ₹{(property.pricePerNight || 4500).toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#7b7266]">/ night</span>
          </div>
          {quotation?.nights ? (
            <span className="text-xs text-[#5e554a] tabular-nums">
              Total ₹{Number(quotation.totalWithTaxes).toLocaleString('en-IN')} · {quotation.nights} nights
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={scrollToBooking}
          className="h-10 px-5 rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium transition-colors duration-150 cursor-pointer shrink-0"
        >
          Book or inquire
        </button>
      </div>

      {/* 4. Fullscreen Lightbox Modal */}
      {activePhotoIdx !== null && (
        <LightboxModal
          property={property}
          galleryImages={galleryImages}
          activePhotoIdx={activePhotoIdx}
          onClose={() => setActivePhotoIdx(null)}
          onPrev={() =>
            setActivePhotoIdx((prev) =>
              prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null
            )
          }
          onNext={() =>
            setActivePhotoIdx((prev) =>
              prev !== null ? (prev + 1) % galleryImages.length : null
            )
          }
          onThumbnailClick={setActivePhotoIdx}
        />
      )}
    </div>
  );
}
