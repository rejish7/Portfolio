"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const caseStudies = [
  {
    category: "E-Commerce",
    slug: "technical-seo-ecommerce",
    title: "Eliminated 45,000+ Duplicate URLs to Reclaim Indexation",
    problem: "Poor search visibility, slow page loads and indexing issues across the catalogue, traced to broken canonical tags, oversized JavaScript bundles, unoptimized product images and a disorganized XML sitemap.",
    actions: "Fixed canonical tags, optimized JavaScript code splitting, compressed and lazy-loaded images, restructured the sitemap to prioritize product pages, improved server response times, and added Product schema.",
    result: "45%",
    resultLabel: "Organic traffic increase in three months",
    resultDetail: "LCP improved from 5.2s to 1.9s, 28 new keywords reached page one, and bounce rate decreased by 18%.",
    status: "Resolved",
  },
  {
    category: "SaaS",
    slug: "core-web-vitals-saas",
    title: "Fixed Next.js Core Web Vitals to Pass Mobile Thresholds",
    problem: "SaaS platform with LCP consistently above 4 seconds, high CLS from dynamic content loading, and sluggish mobile INP after a Google page-experience algorithm update.",
    actions: "Optimized server-side rendering, implemented image preloading, reduced CSS and JavaScript payload, added font-display: swap, and optimized the server response pipeline.",
    result: "1.8s",
    resultLabel: "LCP improved · CLS 0.05 · INP below 200ms",
    resultDetail: "Conversions increased by 32% and bounce rate decreased by 15%.",
    status: "Passed CrUX",
    resultColor: "text-green-600",
  },
  {
    category: "Hospitality",
    slug: "local-seo-restaurant",
    title: "Built Entity Graphs for Multi-Location Local SEO",
    problem: "Unclaimed Google Business Profile, inconsistent NAP citations across directories, no local landing pages, and limited reviews — local search visibility was nearly nonexistent.",
    actions: "Claimed and fully optimized the Google Business Profile, fixed NAP consistency across 15+ directories, created Kathmandu landing pages, implemented LocalBusiness schema, and set up a review strategy.",
    result: "Top 3",
    resultLabel: "Map-pack positioning across Kathmandu",
    resultDetail: "Google Maps views up 156%, website clicks from Maps up 89%, and phone calls from search up 120%.",
    status: "Ongoing",
  },
];

export function CaseStudiesPreview() {
  return (
    <section className="py-20 md:py-24 bg-accent/20" aria-labelledby="cases-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-3 max-w-3xl"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">
              Engineering Impact
            </span>
            <h2 id="cases-heading" className="text-3xl sm:text-4xl font-bold">
              Technical SEO Case Studies with Measured Results
            </h2>
            <p className="text-lg text-muted-foreground">
              Not theory. These are actual technical SEO engagements by Rejish Khanal with measured outcomes across e-commerce, SaaS, and hospitality in Nepal and worldwide.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="flex flex-col gap-6">
            {caseStudies.map((cs, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 md:p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row gap-8 items-stretch"
              >
                {/* Left: Details */}
                <div className="lg:w-7/12 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-accent text-xs font-semibold text-foreground">
                        {cs.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug">{cs.title}</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p><strong className="text-foreground">Problem:</strong> {cs.problem}</p>
                      <p><strong className="text-foreground">Fix:</strong> {cs.actions}</p>
                    </div>
                  </div>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-sm font-semibold text-foreground hover:bg-accent/80 transition-colors w-fit"
                  >
                    Read Case Study <span className="font-mono" aria-hidden="true">→</span>
                  </Link>
                </div>

                {/* Right: Result */}
                <div className="lg:w-5/12 p-6 rounded-xl bg-accent/50 flex flex-col justify-center gap-3">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verified Result</span>
                  <div className={`text-5xl font-bold leading-tight ${cs.resultColor || "text-primary"}`}>{cs.result}</div>
                  <p className="text-sm font-semibold text-foreground">{cs.resultLabel}</p>
                  <p className="text-sm text-muted-foreground">{cs.resultDetail}</p>
                  <div className="mt-2 p-2.5 rounded-lg bg-background text-xs font-mono text-muted-foreground flex items-center justify-between">
                    <span>Status: {cs.status}</span>
                    <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              View all SEO, AEO &amp; GEO projects{" "}
              <span className="font-mono" aria-hidden="true">
                →
              </span>
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-card border border-border text-sm font-semibold text-foreground hover:border-primary/50 transition-colors"
            >
              All technical SEO case studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
