'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MapPin,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import api from '@/lib/api';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';
import { SectionPattern } from '@/components/ui/SectionPattern';

const TravelCommunity = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await api.get<any[]>('/api/blogs');
        if (Array.isArray(data)) {
          const formatted = data.map((b: any) => ({
            id: b.id,
            title: b.title,
            excerpt: b.excerpt,
            altitude: b.altitude || '2,400 m',
            duration: b.duration || '3 days',
            author: {
              name: b.author?.name || b.authorName || 'Himalayan Explorer',
              role: b.author?.role || b.authorRole || 'Trail Chronicler',
              avatar:
                b.author?.avatar ||
                b.authorAvatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
            },
            images:
              Array.isArray(b.images) && b.images.length > 0
                ? b.images
                : [
                    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
                  ],
            views: b.views || '1.2K views',
            tags:
              Array.isArray(b.tags) && b.tags.length > 0
                ? b.tags
                : ['Himalayas', 'Expedition'],
          }));
          setBlogs(formatted);
        }
      } catch {
        setBlogs([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <section
      id="community"
      className="relative overflow-hidden w-full py-14 md:py-20 bg-[#f7f4ee] font-sans"
    >
      <SectionPattern variant="waves" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs tabular-nums text-[#7b7266] mb-1">
              Field notes &amp; trail logs
            </p>
            <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
              Explore mountain journals
            </h2>
            <HeadingUnderline />
            <p className="text-sm text-[#5e554a] mt-2 leading-6">
              High-altitude chronicles, seasonal road notes, and ridge guides written by fellow travelers.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[#1f1b16]/15 bg-[#fdfbf7] hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] self-start sm:self-auto transition-colors duration-150 shrink-0"
          >
            <span>All journals</span>
            <ArrowRight className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
          </Link>
        </ScrollReveal>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/8 p-2 space-y-3"
              >
                <div className="w-full aspect-[16/10] bg-[#efe9df] rounded-xl" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-[#efe9df] rounded w-1/4" />
                  <div className="h-5 bg-[#efe9df] rounded w-4/5" />
                  <div className="h-3 bg-[#efe9df] rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && blogs.length === 0 && (
          <div className="text-center py-12 bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 mb-12">
            <h3 className="text-base font-medium text-[#1f1b16] mb-1">
              Mountain stories incoming
            </h3>
            <p className="text-xs text-[#7b7266]">
              Fresh expedition logs and travel guides are being published soon.
            </p>
          </div>
        )}

        {/* 3-Column Blog Cards Grid */}
        {!isLoading && blogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12 text-left">
            {blogs.slice(0, 3).map((log, idx) => (
              <ScrollReveal key={log.id} delay={idx * 65}>
                <Link
                  href={`/blog/${log.id}`}
                  className="group h-full flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#efe9df]">
                  <img
                    src={log.images[0]}
                    alt={log.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-[#f4f1ea]">
                    <span className="inline-flex items-center gap-1.5 font-medium truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#4cc38a] shrink-0" strokeWidth={1.5} />
                      <span>{log.tags[0] || 'Himalayas'}</span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#f4f1ea]/80">
                      {log.altitude}
                    </span>
                  </div>
                </div>

                <div className="p-3 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#7b7266] mb-2">
                    <span>{log.duration}</span>
                    <span>{log.views}</span>
                  </div>

                  <h3 className="text-base font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors duration-150 leading-snug mb-1.5 line-clamp-2">
                    {log.title}
                  </h3>

                  <p className="text-xs text-[#5e554a] leading-5 mb-4 line-clamp-2">
                    {log.excerpt}
                  </p>

                  <div className="flex-1" />

                  <div className="flex items-center gap-2.5 pt-3 border-t border-[#1f1b16]/8 mt-auto">
                    <img
                      src={log.author.avatar}
                      alt={log.author.name}
                      className="w-8 h-8 rounded-full object-cover bg-[#efe9df] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#1f1b16] truncate">
                        {log.author.name}
                      </p>
                      <p className="text-[11px] text-[#7b7266] truncate">
                        {log.author.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Become a Creator — Join Affiliate Banner */}
        <ScrollReveal className="bg-[#121513] text-[#f4f1ea] rounded-2xl p-8 md:p-12 border border-[#f4f1ea]/10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-[#8e8980] mb-2">
                Creator affiliate program
              </p>
              <h3 className="text-2xl sm:text-3xl font-medium text-[#f4f1ea] tracking-[-0.02em] leading-tight mb-3">
                Become a Creator
                <HeadingUnderline tone="light" />
              </h3>
              <p className="text-sm text-[#c2bdb3] leading-6">
                Write about our mountain stays, receive your personal referral coupon code (5% guest discount), and earn 8% commission on every confirmed booking via UPI.
              </p>
            </div>

            <Link
              href="/community/join"
              className="group/join inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#f4f1ea] hover:bg-[#e5dfd3] active:scale-[0.98] text-[#121513] text-sm font-medium transition-colors duration-150 cursor-pointer shrink-0"
            >
              <span>Join affiliate</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover/join:translate-x-0.5 group-hover/join:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TravelCommunity;
