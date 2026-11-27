'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, MapPin, ArrowRight, ArrowLeft, Compass, RotateCcw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BlogItem } from '@/lib/blogData';
import api from '@/lib/api';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

export default function BlogFeedPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const { data } = await api.get('/api/blogs');
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((post: any) => ({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            altitude: post.altitude,
            duration: post.duration,
            author: {
              name: post.authorName || 'Explorer',
              role: post.authorRole || 'Trail Chronicler',
              avatar:
                post.authorAvatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
              socials: { instagram: '#', twitter: '#', substack: '#' },
            },
            images: post.images,
            views: post.views,
            tags: post.tags,
            difficulty: post.difficulty as any,
            bestSeason: post.bestSeason,
            gearList: post.gearList,
            routeCoordinates: post.routeCoordinates || [],
          }));
          setBlogs(mapped);
          return;
        }
      } catch {
        // Fallback empty
      }
      setBlogs([]);
    }
    fetchBlogs().finally(() => setLoading(false));
  }, []);

  const allTags = Array.from(new Set(blogs.flatMap((log) => log.tags)));

  const filteredBlogs = blogs.filter((log) => {
    const matchesSearch =
      log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag = !selectedTag || log.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const featuredBlog = blogs[0];
  const gridBlogs =
    !searchQuery && !selectedTag && featuredBlog
      ? filteredBlogs.filter((b) => b.id !== featuredBlog.id)
      : filteredBlogs;

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTag(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-[#1e5c45] animate-spin" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-20 font-sans text-[#1f1b16] antialiased">
      {/* 1. Compact Editorial Header */}
      <section className="relative w-full bg-[#121513] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-himalayas.jpg"
            alt="Himalayan ridge and timber cottage"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121513] via-[#121513]/70 to-[#121513]/50 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#f4f1ea]/75 hover:text-[#f4f1ea] mb-4 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to home</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.02em] font-medium text-[#f4f1ea]">
            Mountain journals
          </h1>
          <HeadingUnderline tone="light" />
          <p className="mt-3 text-sm sm:text-base text-[#f4f1ea]/80 max-w-xl">
            Unfiltered travel logs, high-altitude trail notes, local food stories, and stargazing chronicles written directly from the ridges.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-8">
        {/* 2. Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 max-w-full">
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`h-9 px-3.5 rounded-lg text-xs font-medium border transition-colors shrink-0 cursor-pointer ${
                selectedTag === null
                  ? 'bg-[#1f1b16] border-[#1f1b16] text-[#fdfbf7]'
                  : 'bg-[#f7f4ee] border-[#1f1b16]/10 text-[#5e554a] hover:border-[#1f1b16]/25 hover:text-[#1f1b16]'
              }`}
            >
              All logs
            </button>
            {allTags.map((tag) => (
              <button
                type="button"
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`h-9 px-3.5 rounded-lg text-xs font-medium border transition-colors shrink-0 cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#1e5c45] border-[#1e5c45] text-[#fdfbf7]'
                    : 'bg-[#f7f4ee] border-[#1f1b16]/10 text-[#5e554a] hover:border-[#1f1b16]/25 hover:text-[#1f1b16]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#7b7266] absolute left-3 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <Input
              type="text"
              placeholder="Search journals or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 border-[#1f1b16]/15 focus:border-[#1e5c45] rounded-lg text-sm bg-[#f7f4ee] focus:bg-[#fdfbf7]"
            />
          </div>
        </div>

        {/* 3. Featured Journal Spotlight */}
        {!searchQuery && !selectedTag && featuredBlog && (
          <ScrollReveal className="mb-12">
            <div className="mb-5">
              <p className="font-mono text-xs text-[#7b7266] mb-1">
                Featured journal
              </p>
              <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
                Editor&apos;s pick from the ridge
              </h2>
              <HeadingUnderline />
            </div>

            <Link
              href={`/blog/${featuredBlog.id}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2.5 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <div className="lg:col-span-7 h-64 sm:h-80 lg:h-[400px] rounded-xl overflow-hidden relative bg-[#efe9df]">
                <img
                  src={featuredBlog.images[0]}
                  alt={featuredBlog.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 text-[#f4f1ea] text-xs font-medium">
                  <MapPin className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.5} />
                  <span>{featuredBlog.routeCoordinates[0]?.name || 'Himalayas'}</span>
                </div>
              </div>

              <div className="lg:col-span-5 p-4 lg:py-6 lg:pr-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-[#7b7266] mb-4">
                    <span className="px-2.5 py-1 rounded-md bg-[#f7f4ee] border border-[#1f1b16]/10 text-[#1e5c45]">
                      {featuredBlog.altitude}
                    </span>
                    <span>·</span>
                    <span>{featuredBlog.duration}</span>
                    <span>·</span>
                    <span>{featuredBlog.views}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-medium text-[#1f1b16] tracking-[-0.015em] leading-snug mb-3 group-hover:text-[#1e5c45] transition-colors duration-150">
                    {featuredBlog.title}
                  </h3>

                  <p className="text-sm text-[#5e554a] leading-6 mb-6 line-clamp-4">
                    {featuredBlog.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#1f1b16]/8">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredBlog.author.avatar}
                      alt={featuredBlog.author.name}
                      className="w-9 h-9 rounded-full object-cover bg-[#efe9df]"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#1f1b16]">
                        {featuredBlog.author.name}
                      </p>
                      <p className="text-[11px] text-[#7b7266]">
                        {featuredBlog.author.role}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#1e5c45] group-hover:bg-[#164634] text-[#fdfbf7] text-xs font-medium transition-colors duration-150">
                    <span>Read log</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        )}

        {/* 4. Journal Feed Grid */}
        <div>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] font-medium text-[#1f1b16]">
                {searchQuery || selectedTag ? 'Matching journals' : 'All expedition journals'}
              </h2>
              <HeadingUnderline />
            </div>
            <span className="font-mono text-xs tabular-nums text-[#7b7266]">
              {filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {gridBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {gridBlogs.map((log, idx) => (
                <ScrollReveal key={log.id} delay={(idx % 3) * 55}>
                  <Link
                    href={`/blog/${log.id}`}
                    className="group h-full flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2.5 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#efe9df]">
                      <img
                        src={log.images[0]}
                        alt={log.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-[#f4f1ea]">
                        <span className="inline-flex items-center gap-1.5 font-medium truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#4cc38a] shrink-0" strokeWidth={1.5} />
                          <span className="truncate">{log.tags[0] || 'Himalayas'}</span>
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-[#f4f1ea]/85 shrink-0">
                          {log.altitude}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 flex flex-col flex-1">
                      <div className="flex items-center justify-between font-mono text-xs tabular-nums text-[#7b7266] mb-2">
                        <span>{log.duration}</span>
                        <span>{log.views}</span>
                      </div>

                      <h3 className="text-lg font-medium text-[#1f1b16] leading-snug mb-1.5 line-clamp-2 group-hover:text-[#1e5c45] transition-colors duration-150">
                        {log.title}
                      </h3>

                      <p className="text-xs text-[#5e554a] leading-5 mb-4 line-clamp-2">
                        {log.excerpt}
                      </p>

                      <div className="flex-1" />

                      <div className="flex items-center justify-between pt-3 border-t border-[#1f1b16]/8 mt-auto">
                        <div className="flex items-center gap-2.5 min-w-0">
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

                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors shrink-0">
                          <span>Read</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-12 flex flex-col items-center justify-center text-center max-w-md mx-auto mt-6">
              <div className="w-11 h-11 rounded-xl bg-[#f7f4ee] border border-[#1f1b16]/10 text-[#1e5c45] flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-medium text-[#1f1b16] mb-1.5">
                No journals found
              </h3>
              <p className="text-xs text-[#5e554a] leading-5 mb-5">
                Try clearing your search query or selecting a different topic.
              </p>
              <Button
                onClick={handleResetFilters}
                className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] px-5 h-10 text-xs font-medium border-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-2" strokeWidth={1.5} />
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
