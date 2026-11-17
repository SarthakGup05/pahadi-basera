'use client';

import React, { useEffect, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Star, Flame, ShieldCheck } from 'lucide-react';
import SearchBox from './Searchbox';

const slides = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920&auto=format&fit=crop',
];

const HeroSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    duration: 40,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [emblaApi, onSelect]);

  return (
    <section className="w-full min-h-[100svh] relative overflow-hidden bg-zinc-900">
      
      {/* Background and Content Container */}
      <div className="relative w-full h-full min-h-[100svh] flex flex-col items-center justify-center pt-28 pb-12 lg:py-0 group">
        
        {/* Embla Slider Viewport */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full w-full">
            {slides.map((slide, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0 h-full relative">
                <img
                  src={slide}
                  alt={`Mountain Peak Slide ${index + 1}`}
                  className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-out ${
                    selectedIndex === index ? 'scale-110' : 'scale-100'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Cinematic Multi-Layered Overlays for Depth */}
        <div className="absolute inset-0 bg-black/25 z-10 pointer-events-none mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/85 z-10 pointer-events-none" />

        {/* Hero Typography Container */}
        <div className="relative z-20 text-center text-white max-w-5xl mx-auto flex flex-col items-center pointer-events-none px-4 lg:-mt-16">
          
          {/* Subtle Himalayan Trust Pill */}
          <div className="mb-4 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg animate-fade-in flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-white/95">
              The Himalayan Homestay Platform
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-[5.8rem] leading-[1.05] font-light mb-4 tracking-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-fade-in duration-1000">
            Find your mountain <br/>
            <span className="italic font-medium text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 relative">
              sanctuary
              <svg className="absolute w-full h-4 -bottom-1 left-0 text-[#10b981]/60" viewBox="0 0 100 12" preserveAspectRatio="none">
                <path d="M0,10 Q50,0 100,10" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span> here.
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg font-normal text-white/90 drop-shadow-md max-w-2xl animate-fade-in duration-1000 delay-200 mb-5">
            Curated high-altitude chalets, pine-forest cottages, and native homestays across the serene ridges of Himachal & Uttarakhand.
          </p>

          {/* Social Proof & Urgency Bar (MMT / Airbnb conversion drivers) */}
          <div className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center text-xs font-semibold text-white/85 mb-2 pointer-events-auto">
            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>4.96/5 Rating</span>
              <span className="text-white/40">•</span>
              <span className="text-emerald-300">1,480+ Stays</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span>86% Weekend Chalets Booked</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Warmth & Heating Guarantee</span>
            </div>
          </div>
        </div>

        {/* Slide Indicators (Dots) - Hidden on desktop, visible on mobile */}
        <div className="relative z-20 mt-4 mb-2 flex md:hidden items-center justify-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`transition-all duration-500 ease-out rounded-full cursor-pointer border border-white/30 backdrop-blur-sm ${
                selectedIndex === index 
                  ? 'w-10 h-2 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' 
                  : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Left & Right Slider Controls */}
        <button 
          onClick={scrollPrev}
          className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 w-13 h-13 rounded-full bg-black/20 hover:bg-[#10b981] active:scale-90 text-white items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-lg hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] border border-white/20 cursor-pointer group/arrow-left hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6 transition-transform duration-300 group-hover/arrow-left:-translate-x-0.5" />
        </button>
        <button 
          onClick={scrollNext}
          className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 w-13 h-13 rounded-full bg-black/20 hover:bg-[#10b981] active:scale-90 text-white items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-lg hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] border border-white/20 cursor-pointer group/arrow-right hover:scale-110"
        >
          <ChevronRight className="w-6 h-6 transition-transform duration-300 group-hover/arrow-right:translate-x-0.5" />
        </button>

        {/* SearchBox Container */}
        <div className="relative lg:absolute lg:bottom-6 lg:left-0 lg:right-0 w-full px-4 z-30 mt-6 lg:mt-0">
          <div className="max-w-[1250px] mx-auto animate-fade-in duration-1000 delay-300">
            <SearchBox />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
