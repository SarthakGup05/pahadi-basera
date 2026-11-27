'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, ArrowUpRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/thank-you')) return null;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#121513] text-[#c2bdb3] border-t border-[#f4f1ea]/10 pt-16 pb-10 px-4 md:px-6 font-sans">
      <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
        
        {/* Brand & Description */}
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <span className="text-xl font-light tracking-[0.2em] uppercase text-[#f4f1ea]">
              Pahadi <span className="font-semibold text-[#1e5c45]">Basera</span>
            </span>
          </Link>
          <p className="text-sm text-[#8e8980] leading-relaxed">
            Curating mountain homestays, stone cottages, and slow-travel expeditions across Uttarakhand and the Indian Himalayas.
          </p>
          <div className="flex items-center gap-3">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Instagram"
              className="w-10 h-10 rounded-[10px] bg-[#f4f1ea]/5 border border-[#f4f1ea]/10 hover:border-[#1e5c45] flex items-center justify-center text-[#c2bdb3] hover:text-[#f4f1ea] transition-colors duration-150"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Facebook"
              className="w-10 h-10 rounded-[10px] bg-[#f4f1ea]/5 border border-[#f4f1ea]/10 hover:border-[#1e5c45] flex items-center justify-center text-[#c2bdb3] hover:text-[#f4f1ea] transition-colors duration-150"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-5">
          <h4 className="text-sm font-medium text-[#f4f1ea]">
            Explore
          </h4>
          <nav className="flex flex-col gap-2.5 text-sm">
            <Link href="/" className="hover:text-[#f4f1ea] transition-colors">Home</Link>
            <Link href="/properties" className="hover:text-[#f4f1ea] transition-colors">Baseras &amp; Stays</Link>
            <Link href="/packages" className="hover:text-[#f4f1ea] transition-colors">Packages &amp; Treks</Link>
            <Link href="/regions" className="hover:text-[#f4f1ea] transition-colors">Explore Regions</Link>
            <Link href="/blog" className="hover:text-[#f4f1ea] transition-colors">Expedition Blogs</Link>
            <Link href="/our-story" className="hover:text-[#f4f1ea] transition-colors">Our Story</Link>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-5">
          <h4 className="text-sm font-medium text-[#f4f1ea]">
            Concierge &amp; Contact
          </h4>
          <div className="flex flex-col gap-3.5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#1e5c45] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span>Mukteshwar, Nainital District, Uttarakhand — 263138</span>
            </div>
            <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-[#f4f1ea] transition-colors">
              <Phone className="w-4 h-4 text-[#1e5c45] flex-shrink-0" strokeWidth={1.5} />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:hospitality@pahadibasera.com" className="flex items-center gap-3 hover:text-[#f4f1ea] transition-colors">
              <Mail className="w-4 h-4 text-[#1e5c45] flex-shrink-0" strokeWidth={1.5} />
              <span>hospitality@pahadibasera.com</span>
            </a>
            <Link href="/contact" className="text-xs font-medium text-[#f4f1ea] hover:underline underline-offset-4 w-fit pt-1">
              Send a message →
            </Link>
          </div>
        </div>

        {/* Creator Affiliate Column */}
        <div className="flex flex-col gap-5">
          <h4 className="text-sm font-medium text-[#f4f1ea]">
            Creator Affiliate Program
          </h4>
          <p className="text-sm text-[#8e8980] leading-relaxed">
            Share stories about our mountain stays, unlock your personal referral coupon, and earn 8% commission via UPI on confirmed bookings.
          </p>
          <div className="flex flex-col gap-2.5">
            <Button
              asChild
              className="rounded-[10px] bg-[#1e5c45] hover:bg-[#174836] text-[#fdfbf7] px-5 text-sm font-medium transition-colors duration-150 flex items-center justify-center gap-2 group border-0 h-11"
            >
              <Link href="/community/join">
                <Users className="w-4 h-4" strokeWidth={1.5} />
                <span>Become a Creator</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </Link>
            </Button>
            <Link href="/community" className="text-xs text-[#8e8980] hover:text-[#f4f1ea] transition-colors text-center">
              Browse community stories
            </Link>
          </div>
        </div>

      </div>

      {/* Copyright & Subfooter */}
      <div className="max-w-[1250px] mx-auto border-t border-[#f4f1ea]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#8e8980]">
        <p>© {currentYear} Pahadi Basera Hospitality Group. All rights reserved.</p>
        <p>Crafted for slow travel in the Indian Himalayas</p>
      </div>
    </footer>
  );
};

export default Footer;