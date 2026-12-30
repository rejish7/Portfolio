import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import type { BlogPost } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Search, Gauge, Code2, Bot } from "lucide-react";
import { SchemaScript } from "@/components/SchemaScript";
import { SectionNav } from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "SEO, AEO, GEO and Web Development Blog",
  description:
    "Read practical guides about technical SEO, AEO, GEO, local SEO, Core Web Vitals, WordPress, Next.js, and search-friendly development.",
  keywords: [
    "SEO blog Nepal",
    "technical SEO blog Nepal",
    "SEO expert Nepal blog",
    "technical SEO articles",
    "Core Web Vitals blog",
    "JavaScript SEO blog",
    "AEO blog Nepal",
    "GEO blog Nepal",
    "web development blog Nepal",
    "SEO tips Nepal",
    "local SEO Nepal blog",
    "SEO audit Nepal articles",
    "Rejish Khanal blog",
  ],
  alternates: {
    canonical: "https://rejishkhanal.com.np/blog",
  },
  openGraph: {
    title: "SEO, AEO, GEO and Web Development Blog | Rejish Khanal",
    description:
      "Read practical guides about technical SEO, AEO, GEO, local SEO, Core Web Vitals, WordPress, Next.js, and search-friendly development.",
    url: "https://rejishkhanal.com.np/blog",
    siteName: "Rejish Khanal",
    type: "website",
    locale: "en_US",
    images: [{ url: "https://rejishkhanal.com.np/assets/images/rejish-khanal-seo-expert-in-nepal.webp", width: 1536, height: 1536, alt: "Rejish Khanal, Technical SEO Expert" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Blog Nepal | Rejish Khanal",
    description:
      "Technical SEO, Core Web Vitals, JavaScript SEO, AEO, GEO, local SEO, and web development articles by Rejish Khanal.",
  },
};

// Serve a cached copy and refresh every 60s: keeps TTFB low for crawlers while
// new posts published through the API appear automatically within a minute
// (the API sleeps when idle on Render, so revalidation only runs on traffic).
export const revalidate = 60;

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.rejishkhanal.com.np";

// Blog posts permanently redirected to service pages (see redirects() in
// next.config.ts and sitemap.ts). Never list them: cards would link through
// a 301 instead of to the final page.
const REDIRECTED_BLOG_SLUGS = new Set([
  "top-seo-expert-nepal-best-seo-freelancer",
  "freelance-seo-web-developer-nepal-2026",
  "seo-specialist-in-kathmandu-nepal",
  "seo-expert-kathmandu-nepal-aeo-geo-technical-seo",
  "how-to-hire-remote-seo-expert",
]);

async function getBlogs(): Promise<BlogPost[]> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/blogs`, {
        signal: AbortSignal.timeout(30000),
        next: { revalidate: 60 },
      });

      if (!res.ok) {
        console.error(`Blog API returned ${res.status}: ${res.statusText} (attempt ${attempt})`);
        if (attempt < 3) continue;
        return [];
      }

      const data = await res.json();

      if (!Array.isArray(data)) {
        console.error("Blog API returned non-array:", typeof data);
        return [];
      }

      // Cards render title/excerpt/metadata only. Dropping the full body here
      // keeps every post's content out of the listing HTML/RSC payload.
      return data.map((post: any) => ({
        id: post._id || post.id,
        slug: post.slug || post._id,
        title: post.title,
        excerpt: post.excerpt,
        content: "",
        image: post.image,
        publishedAt: post.publishedAt,
        updatedAt: post.updatedAt,
        readTime: post.readTime,
        tags: post.tags,
        author: post.author,
        seo: post.seo,
      })).filter((post) => !REDIRECTED_BLOG_SLUGS.has(post.slug));
    } catch (error) {
      console.error(`Failed to fetch blogs (attempt ${attempt}):`, error);
      if (attempt < 3) continue;
      return [];
    }
  }
  return [];
}

export default async function BlogPage() {
  const allPosts = await getBlogs();

  const baseUrl = "https://rejishkhanal.com.np";

  const blogPostsSchema = allPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${baseUrl}/blog/${post.slug}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author || "Rejish Khanal",
      url: baseUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": "https://rejishkhanal.com.np/#person",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
    image: post.image ? post.image : undefined,
    keywords: post.tags?.join(", "),
  }));

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "SEO Blog Nepal by Rejish Khanal",
    description:
      "Practical articles on technical SEO, Core Web Vitals, JavaScript SEO, AEO, GEO, local SEO, SEO audits, and web development from an SEO expert in Nepal.",
    url: `${baseUrl}/blog`,
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": "https://rejishkhanal.com.np/#person",
    },
    publisher: {
      "@type": "Person",
      "@id": "https://rejishkhanal.com.np/#person",
    },
    blogPost: blogPostsSchema,
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SEO Blog Nepal",
    url: `${baseUrl}/blog`,
    description:
      "A collection of SEO tips, technical SEO, Core Web Vitals, JavaScript SEO, AEO, GEO, local SEO, and web development articles by Rejish Khanal.",
    inLanguage: "en",
    about: [
      "SEO Blog Nepal",
      "Technical SEO",
      "Core Web Vitals",
      "JavaScript SEO",
      "AEO",
      "GEO",
      "Local SEO",
      "SEO Audit",
      "Web Development Nepal",
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Latest SEO Blog Posts",
    itemListElement: allPosts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${baseUrl}/blog/${post.slug}`,
      name: post.title,
      description: post.excerpt,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
    ],
  };

  const topics = [
    {
      icon: Search,
      title: "Technical SEO",
      description:
        "Crawlability, indexing, schema markup, internal links, website architecture, and SEO audits.",
      href: "/technical-seo-expert-nepal",
    },
    {
      icon: Gauge,
      title: "Core Web Vitals",
      description:
        "LCP, INP, CLS, page speed, mobile performance, and website performance optimization.",
      href: "/core-web-vitals-optimization",
    },
    {
      icon: Code2,
      title: "JavaScript SEO",
      description:
        "Next.js SEO, React rendering, metadata, server-side rendering, hydration, and crawlability.",
      href: "/nextjs-seo-services",
    },
    {
      icon: Bot,
      title: "AEO and GEO",
      description:
        "Answer Engine Optimization, Generative Engine Optimization, AI search visibility, and structured content.",
      href: "/geo-expert-nepal",
    },
  ];

  return (
    <main id="main-content" className="pt-24 pb-24">
      <SchemaScript schema={blogSchema} />
      <SchemaScript schema={collectionPageSchema} />
      <SchemaScript schema={itemListSchema} />
      <SchemaScript schema={breadcrumbSchema} />

      <SectionNav
        sections={[
          { id: "blog-hero", label: "Introduction" },
          { id: "blog-topics", label: "Topics" },
          { id: "blog-articles", label: "Articles" },
          { id: "blog-services", label: "Services" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section id="blog-hero" className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-4">
            SEO Blog Nepal | Technical SEO | AEO | GEO | Web Development
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold mb-5">
            Technical SEO Blog for Better Rankings, Faster Websites, and AI Search Visibility
          </h1>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            Read practical SEO articles by Rejish Khanal, an SEO expert and
            technical SEO expert in Nepal. This blog covers technical SEO,
            Core Web Vitals, JavaScript SEO, SEO audits, local SEO, AEO, GEO,
            and SEO-friendly web development.
          </p>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            If you want to improve Google rankings, fix website performance
            issues, prepare your content for AI search, or build a stronger SEO
            foundation, these articles are written to give you clear and
            practical insights.
          </p>
        </section>

        {/* Topic Clusters */}
        <section id="blog-topics" className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topics.map((topic) => {
              const Icon = topic.icon;

              return (
                <Link key={topic.href} href={topic.href}>
                  <div className="h-full rounded-lg border bg-card p-6 hover:shadow-lg hover:border-primary/50 transition-all">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>

                    <h2 className="text-lg font-semibold mb-2">
                      {topic.title}
                    </h2>

                    <p className="text-sm text-muted-foreground">
                      {topic.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Blog Posts */}
        <section id="blog-articles">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-3">
                Latest SEO Articles
              </h2>

              <p className="text-muted-foreground max-w-2xl">
                Explore the latest guides, insights, and practical SEO tips for
                technical SEO, website performance, local search, and AI search
                optimization.
              </p>
            </div>

            <Link href="/contact">
              <Button variant="outline" className="group">
                Ask About SEO Services
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {allPosts.length === 0 ? (
            <div className="text-center border rounded-lg p-12 bg-card">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-5" />

              <h2 className="text-2xl font-bold mb-3">
                No Blog Posts Available Yet
              </h2>

              <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                New SEO articles on technical SEO, Core Web Vitals, JavaScript
                SEO, AEO, GEO, and web development will be available soon.
              </p>

              <Link href="/services">
                <Button>
                  View SEO Services
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}
        </section>

        {/* Internal Links */}
        <section id="blog-services" className="mt-20 pt-16 border-t">
          <h2 className="text-2xl font-bold mb-6">
            Explore SEO Services
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/seo-expert-nepal">
              <p className="font-semibold hover:text-primary transition-colors">
                SEO Expert in Nepal
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                SEO strategy, technical SEO, local SEO, AEO, GEO, and organic growth.
              </p>
            </Link>

            <Link href="/technical-seo-expert-nepal">
              <p className="font-semibold hover:text-primary transition-colors">
                Technical SEO Expert in Nepal
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Improve crawlability, indexing, Core Web Vitals, schema, and website architecture.
              </p>
            </Link>

            <Link href="/seo-audit-nepal">
              <p className="font-semibold hover:text-primary transition-colors">
                SEO Audit Services in Nepal
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Find ranking barriers, indexing issues, content gaps, and technical SEO problems.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}