'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from '@/config/blog';

type BlogFilter = 'All' | BlogCategory;

export function BlogClient() {
  const [activeCategory, setActiveCategory] = useState<BlogFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'guide-1': true,
  });

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        activeCategory === 'All' || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const toggleGuide = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: BlogFilter[] = ['All', ...BLOG_CATEGORIES];

  return (
    <div>
      {/* Filter Tabs + Search Row (Matching Screenshot 3) */}
      <div className="flex flex-col gap-3 border-b border-rose-950/70 pb-5 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Blog categories" className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-rose-500 bg-gradient-to-r from-[#800020] to-[#be123c] text-white'
                    : 'border-rose-950 bg-[#120b0e] text-zinc-300 hover:border-rose-800 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <label htmlFor="blog-search" className="sr-only">
            Search guides
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides..."
            className="w-full rounded-full border border-rose-900/50 bg-[#120b0e] py-1.5 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Blog Guide Cards */}
      <div className="mt-6 space-y-4">
        {filteredPosts.map((post) => {
          const isOpen = Boolean(expandedIds[post.id]);
          return (
            <article
              key={post.id}
              className="rounded-2xl border border-rose-900/50 bg-[#120b0e] p-5 transition-colors hover:border-rose-700/70 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
                <span>•</span>
                <span className="font-bold text-rose-400">{post.category}</span>
              </div>

              <h2 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
                {post.title}
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {post.excerpt}
              </p>

              {/* Key Takeaways (kept in DOM for SEO, toggled visually) */}
              <div
                className={`mt-4 rounded-xl border border-rose-950/80 bg-[#0b0608] p-4 ${
                  isOpen ? 'block' : 'hidden'
                }`}
              >
                <ul className="space-y-2">
                  {post.takeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGuide(post.id)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-300"
              >
                <span>{isOpen ? 'Hide guide' : 'Read guide'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
