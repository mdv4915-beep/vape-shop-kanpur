import type { Metadata } from 'next';
import type { Blog, BlogPosting, BreadcrumbList, Graph, WebPage } from 'schema-dts';
import { BookOpen } from 'lucide-react';
import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import { BlogClient } from '@/components/sections/BlogClient';
import { BLOG_POSTS } from '@/config/blog';
import { METADATA_BASE_URL, SITE_CONFIG, SITE_URL } from '@/config/seo';

const baseUrl = SITE_URL ?? METADATA_BASE_URL;
const canonicalPath = '/blog';

export const metadata: Metadata = {
  title: `Vape Buying Guides & Kanpur Delivery Blog | ${SITE_CONFIG.brandName}`,
  description:
    'Read buying guides, IQOS ILUMA i vs disposable vape comparisons, QR authenticity verification tips, and Kanpur same-day delivery updates.',
  alternates: {
    canonical: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_URL ? `${baseUrl}${canonicalPath}` : canonicalPath,
    siteName: SITE_CONFIG.brandName,
    title: `Buying Guides & Reviews | ${SITE_CONFIG.brandName}`,
    description:
      'Helpful vape guides, QR verification checklists, and Kanpur express delivery insights.',
  },
};

export default function BlogPage() {
  const webPage: WebPage = {
    '@type': 'WebPage',
    '@id': `${baseUrl}${canonicalPath}#webpage`,
    url: `${baseUrl}${canonicalPath}`,
    name: `Vape Shop Kanpur Blog & Buying Guides`,
    description:
      'Product comparisons, authenticity verification tips, and Kanpur delivery guides.',
    inLanguage: SITE_CONFIG.language,
  };

  const breadcrumb: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${baseUrl}${canonicalPath}`,
      },
    ],
  };

  const blogPostings: BlogPosting[] = BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  }));

  const blogSchema: Blog = {
    '@type': 'Blog',
    '@id': `${baseUrl}${canonicalPath}#blog`,
    name: `${SITE_CONFIG.brandName} Buying Guides`,
    url: `${baseUrl}${canonicalPath}`,
    blogPost: blogPostings,
  };

  const graph: Graph = {
    '@context': 'https://schema.org',
    '@graph': [webPage, blogSchema, breadcrumb],
  };

  const serializedJsonLd = JSON.stringify(graph).replace(/</g, '\\u003c');

  return (
    <div className="flex min-h-screen flex-col bg-[#060507] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <Header />

      <main className="flex-1 py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-800/50 bg-[#1a0a10] px-3 py-1 text-[11px] font-semibold text-rose-300">
              <BookOpen className="h-3 w-3 text-rose-400" aria-hidden="true" />
              <span>Knowledge Hub • 18+ Adult Guides</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Vape Shop Kanpur —{' '}
              <span className="text-rose-400">Guides &amp; Product Insights</span>
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Practical buying guides, QR authenticity checklists, and delivery updates
              for adult vapers across Kanpur.
            </p>
          </div>

          <BlogClient />
        </div>
      </main>

      <Footer />
    </div>
  );
}
