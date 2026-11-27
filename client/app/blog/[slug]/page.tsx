'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  Eye,
  ShieldCheck,
  Heart,
  Share2,
  Info,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BlogItem } from '@/lib/blogData';
import api from '@/lib/api';
import { toast } from 'sonner';
import { ScrollReveal, HeadingUnderline } from '@/components/ui/ScrollReveal';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [mounted, setMounted] = useState(false);
  const [blog, setBlog] = useState<BlogItem | null>(null);
  const [recommendedBlogs, setRecommendedBlogs] = useState<BlogItem[]>([]);
  const [likes, setLikes] = useState(42);
  const [hasLiked, setHasLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    async function fetchBlog() {
      try {
        const { data } = await api.get(`/api/blogs/${slug}`);
        if (data && data.id) {
          const mapped: BlogItem = {
            id: data.id,
            title: data.title,
            excerpt: data.excerpt,
            content: data.content,
            altitude: data.altitude,
            duration: data.duration,
            author: {
              name: data.authorName || data.author?.name || 'Explorer',
              role: data.authorRole || data.author?.role || 'Trail Chronicler',
              avatar:
                data.authorAvatar ||
                data.author?.avatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
              socials: { instagram: '#', twitter: '#', substack: '#' },
            },
            images:
              Array.isArray(data.images) && data.images.length > 0
                ? data.images
                : [
                    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
                  ],
            views: data.views || '1.2K views',
            tags: Array.isArray(data.tags) ? data.tags : ['Himalayas'],
            difficulty: (data.difficulty as any) || 'Moderate',
            bestSeason: data.bestSeason || 'Year-round',
            gearList: Array.isArray(data.gearList)
              ? data.gearList
              : ['Thermal layer', 'Hiking boots', 'Water filter'],
            routeCoordinates: Array.isArray(data.routeCoordinates)
              ? data.routeCoordinates
              : [],
          };
          setBlog(mapped);
          setLikes(Math.floor(parseFloat(mapped.views) * 10) + 12);
        } else {
          setBlog(null);
        }

        try {
          const { data: recData } = await api.get('/api/blogs');
          if (Array.isArray(recData)) {
            const mappedRecs: BlogItem[] = recData
              .filter((b: any) => b.id !== slug)
              .slice(0, 3)
              .map((b: any) => ({
                id: b.id,
                title: b.title,
                excerpt: b.excerpt,
                content: b.content,
                altitude: b.altitude || '2,400 m',
                duration: b.duration || '3 days',
                author: {
                  name: b.authorName || 'Explorer',
                  role: b.authorRole || 'Writer',
                  avatar:
                    b.authorAvatar ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
                  socials: { instagram: '#', twitter: '#', substack: '#' },
                },
                images:
                  Array.isArray(b.images) && b.images.length > 0
                    ? b.images
                    : [
                        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
                      ],
                views: b.views || '1.1K views',
                tags: Array.isArray(b.tags) ? b.tags : [],
                difficulty: b.difficulty || 'Moderate',
                bestSeason: b.bestSeason || 'All season',
                gearList: b.gearList || [],
                routeCoordinates: b.routeCoordinates || [],
              }));
            setRecommendedBlogs(mappedRecs);
          }
        } catch {
          // Ignore recommended error
        }
      } catch {
        setBlog(null);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-[#1e5c45] animate-spin" strokeWidth={1.5} />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="w-12 h-12 rounded-xl bg-[#efe9df] text-[#1f1b16] flex items-center justify-center mb-4">
          <Info className="w-6 h-6" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-medium text-[#1f1b16] mb-2">
          Journal not found
        </h2>
        <p className="text-sm text-[#5e554a] leading-6 mb-6 max-w-sm">
          We couldn&apos;t locate the mountain journal &ldquo;{slug}&rdquo;.
        </p>
        <Button
          asChild
          className="rounded-lg bg-[#1e5c45] hover:bg-[#164634] text-[#fdfbf7] px-5 h-10 text-xs font-medium border-0 cursor-pointer"
        >
          <Link href="/blog" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Return to journals</span>
          </Link>
        </Button>
      </div>
    );
  }

  const handleLike = () => {
    setLikes((prev) => (hasLiked ? prev - 1 : prev + 1));
    setHasLiked(!hasLiked);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Journal link copied to clipboard');
    } catch {
      toast.info('Copy the URL from your browser address bar to share');
    }
  };

  return (
    <div className="bg-[#f7f4ee] min-h-screen pb-20 font-sans text-[#1f1b16] antialiased">
      {/* 1. Immediate Editorial Article Header */}
      <header className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5e554a] hover:text-[#1f1b16] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to journals</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLike}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                hasLiked
                  ? 'bg-[#efe9df] border-[#1e5c45]/30 text-[#1e5c45]'
                  : 'bg-[#fdfbf7] border-[#1f1b16]/12 text-[#1f1b16] hover:bg-[#efe9df]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  hasLiked ? 'fill-[#1e5c45] text-[#1e5c45]' : 'text-[#5e554a]'
                }`}
                strokeWidth={1.5}
              />
              <span>{likes}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/12 hover:bg-[#efe9df] text-xs font-medium text-[#1f1b16] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#5e554a]" strokeWidth={1.5} />
              <span>Share</span>
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl leading-[1.12] tracking-[-0.02em] font-medium text-[#1f1b16] max-w-3xl">
          {blog.title}
        </h1>
        <HeadingUnderline />

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5e554a]">
          <span className="font-mono text-xs tabular-nums text-[#1e5c45]">
            {blog.altitude}
          </span>
          <span className="text-[#1f1b16]/25">·</span>
          <span className="inline-flex items-center gap-1.5 text-xs tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#7b7266]" strokeWidth={1.5} />
            {blog.duration}
          </span>
          <span className="text-[#1f1b16]/25">·</span>
          <span className="inline-flex items-center gap-1.5 text-xs tabular-nums">
            <Eye className="w-3.5 h-3.5 text-[#7b7266]" strokeWidth={1.5} />
            {blog.views}
          </span>
        </div>

        <div className="mt-6 w-full h-[260px] sm:h-[360px] lg:h-[440px] rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#efe9df]">
          <img
            src={blog.images[0]}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* 2. Reading Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Article */}
        <ScrollReveal className="lg:col-span-8">
          <article className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#1f1b16]/10 text-left">
            <div className="flex items-center justify-between pb-5 border-b border-[#1f1b16]/8 mb-6 flex-wrap gap-4">
              <Link
                href={`/community/creator/${blog.author.name
                  .toLowerCase()
                  .replace(/\s+/g, '-')}`}
                className="flex items-center gap-3 group"
              >
                <img
                  src={blog.author.avatar}
                  alt={blog.author.name}
                  className="w-10 h-10 rounded-full object-cover bg-[#efe9df]"
                />
                <div>
                  <p className="text-sm font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors">
                    {blog.author.name}
                  </p>
                  <p className="text-xs text-[#7b7266]">{blog.author.role}</p>
                </div>
              </Link>
            </div>

            <div
              className="prose prose-stone max-w-none text-[#1f1b16]/90 leading-7"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {blog.images.length > 1 && (
              <div className="mt-8 rounded-xl overflow-hidden border border-[#1f1b16]/10">
                <img
                  src={blog.images[1]}
                  alt="Trail scenery"
                  className="w-full h-72 sm:h-80 object-cover"
                />
              </div>
            )}

            <div className="flex items-center gap-2 mt-8 pt-5 border-t border-[#1f1b16]/8 flex-wrap">
              <span className="text-xs text-[#7b7266] mr-1">Topics:</span>
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-[#1e5c45] bg-[#f7f4ee] border border-[#1f1b16]/10 px-2.5 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </ScrollReveal>

        {/* Right Column: Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <ScrollReveal>
            <div className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 text-left">
              <p className="font-mono text-xs text-[#7b7266] mb-1">
                Trek parameters
              </p>
              <h2 className="text-xl font-medium text-[#1f1b16]">
                Expedition stats
              </h2>
              <HeadingUnderline />

              <div className="space-y-3 mt-5 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-[#1f1b16]/8">
                  <span className="text-[#5e554a]">Difficulty</span>
                  <span className="font-medium text-[#1f1b16] bg-[#f7f4ee] border border-[#1f1b16]/10 px-2.5 py-0.5 rounded-md">
                    {blog.difficulty}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#1f1b16]/8">
                  <span className="text-[#5e554a]">Best season</span>
                  <span className="font-medium text-[#1f1b16]">{blog.bestSeason}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#1f1b16]/8">
                  <span className="text-[#5e554a]">Duration</span>
                  <span className="font-medium text-[#1f1b16] tabular-nums">
                    {blog.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-[#5e554a]">Peak altitude</span>
                  <span className="font-mono font-medium tabular-nums text-[#1e5c45]">
                    {blog.altitude}
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {blog.routeCoordinates.length > 0 && (
            <ScrollReveal delay={60}>
              <div className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 text-left">
                <h2 className="text-xl font-medium text-[#1f1b16]">
                  Altitude timeline
                </h2>
                <HeadingUnderline />

                <div className="relative pl-5 border-l border-[#1e5c45]/30 space-y-5 ml-2 mt-5">
                  {blog.routeCoordinates.map((coord, idx) => (
                    <div key={idx} className="relative text-left">
                      <div className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-[#fdfbf7] border-2 border-[#1e5c45]" />
                      <div>
                        <h3 className="text-xs font-medium text-[#1f1b16]">
                          {coord.name}
                        </h3>
                        <span className="font-mono text-[11px] tabular-nums text-[#1e5c45]">
                          {coord.alt}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal delay={100}>
            <div className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 text-left">
              <p className="font-mono text-xs text-[#7b7266] mb-1">
                Recommended gear
              </p>
              <h2 className="text-xl font-medium text-[#1f1b16]">
                Essential alpine kit
              </h2>
              <HeadingUnderline />

              <ul className="space-y-2.5 mt-5">
                {blog.gearList.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-[#5e554a] leading-5"
                  >
                    <ShieldCheck
                      className="w-4 h-4 text-[#1e5c45] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </aside>
      </div>

      {/* 3. Recommended Journals */}
      {recommendedBlogs.length > 0 && (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 mt-14 border-t border-[#1f1b16]/10 pt-12 text-left">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1f1b16] tracking-[-0.02em]">
              More expedition chronicles
            </h2>
            <HeadingUnderline />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recommendedBlogs.map((rec, idx) => (
              <ScrollReveal key={rec.id} delay={idx * 55}>
                <Link
                  href={`/blog/${rec.id}`}
                  className="group h-full flex flex-col bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 p-2.5 shadow-[0_1px_2px_rgba(31,27,22,0.04)] hover:shadow-[0_10px_28px_rgba(31,27,22,0.08)] hover:border-[#1f1b16]/20 transition-[border-color,box-shadow] duration-150"
                >
                  <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#efe9df]">
                    <img
                      src={rec.images[0]}
                      alt={rec.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <span className="font-mono text-[11px] tabular-nums text-[#1e5c45] mb-1.5">
                      {rec.altitude}
                    </span>
                    <h3 className="font-medium text-[#1f1b16] text-base leading-snug line-clamp-2 group-hover:text-[#1e5c45] transition-colors mb-1.5">
                      {rec.title}
                    </h3>
                    <p className="text-xs text-[#5e554a] line-clamp-2 leading-5 mb-3">
                      {rec.excerpt}
                    </p>
                    <div className="flex-1" />
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1f1b16] group-hover:text-[#1e5c45] transition-colors pt-2 border-t border-[#1f1b16]/8">
                      <span>Read log</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
