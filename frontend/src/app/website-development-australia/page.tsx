import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Code2,
  Gauge,
  Globe,
  Leaf,
  Mail,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { AustraliaLeadForm } from "@/components/landing/AustraliaLeadForm";
import { StickyCtaBar } from "@/components/landing/StickyCtaBar";
import { TrackedCta } from "@/components/landing/TrackedCta";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FAQSection } from "@/components/FAQSection";
import { ProjectCard } from "@/components/ProjectCard";
import { SchemaScript } from "@/components/SchemaScript";
import { Button } from "@/components/ui/button";
import { fetchProjects } from "@/lib/projects";
import type { Project } from "@/lib/types";

const PAGE_URL = "https://rejishkhanal.com.np/website-development-australia";
const PAGE_TITLE = "Website Development Australia | From US$500";
const PAGE_DESCRIPTION =
  "Professional business websites for Australian small businesses. Get responsive web development and essential SEO setup from US$500.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "website development Australia",
    "small business website Australia",
    "affordable website development",
    "business website from US$500",
    "website with SEO setup",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "Rejish Khanal",
    images: [
      {
        url: `${PAGE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Website Development Australia — professional business websites from US$500",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    creator: "@KhanalRejish",
    images: [`${PAGE_URL}/opengraph-image`],
  },
  robots: { index: true, follow: true },
};

const trustPoints = [
  "Direct communication with your developer",
  "Mobile-friendly development",
  "Essential technical SEO included",
  "Transparent starting price",
];

const audiences = [
  {
    icon: Wrench,
    title: "Plumbers and Electricians",
    description:
      "Show your services, service areas and licence details clearly, and make it easy for customers to call or send an enquiry straight from their phone.",
  },
  {
    icon: Sparkles,
    title: "Cleaning Businesses",
    description:
      "Present your services clearly, highlight your reliability, and let customers request a quote through a simple contact form.",
  },
  {
    icon: Leaf,
    title: "Landscaping Services",
    description:
      "Showcase your work with photos and explain services such as garden maintenance, lawn care and landscaping in one clear place.",
  },
  {
    icon: MapPin,
    title: "Local Service Providers",
    description:
      "A clear, mobile-friendly home for your services, contact details and service areas — set up so search engines can understand and index your pages.",
  },
];

const included = [
  "Up to 5 responsive website pages",
  "Modern professional design",
  "Mobile and tablet optimisation",
  "Basic on-page SEO",
  "SEO titles and meta descriptions",
  "XML sitemap",
  "Robots.txt configuration",
  "Google Search Console setup",
  "Google Analytics 4 integration",
  "Basic relevant structured data",
  "Contact form integration",
  "Performance-focused development",
  "Two rounds of revisions",
  "Deployment assistance",
];

const notIncluded = [
  "Domain registration",
  "Hosting subscriptions",
  "Paid third-party services",
  "Ecommerce functionality",
  "Complex booking systems",
  "Custom dashboards",
  "Extensive copywriting",
  "Ongoing SEO campaigns",
];

const capabilities = [
  {
    icon: Code2,
    title: "Full-stack development",
    description: "Complete business websites built with modern, maintainable technology.",
  },
  {
    icon: Search,
    title: "Technical SEO implementation",
    description: "Titles, meta data, sitemaps and structured data set up correctly from day one.",
  },
  {
    icon: Gauge,
    title: "Performance optimisation",
    description: "Fast, performance-focused builds that load quickly on mobile connections.",
  },
  {
    icon: Globe,
    title: "Crawlability & indexing",
    description: "Robots.txt, XML sitemap and Search Console configuration so Google can find your pages.",
  },
  {
    icon: Smartphone,
    title: "Responsive development",
    description: "Your website works well on phones, tablets and desktop from the start.",
  },
  {
    icon: ShieldCheck,
    title: "Practical site architecture",
    description: "Clean page structure that is easy for visitors — and search engines — to navigate.",
  },
];

const steps = [
  {
    title: "Tell Me About Your Business",
    description:
      "Fill in the short form below with your business type and what you need. It takes a minute.",
  },
  {
    title: "Confirm Your Website Requirements",
    description:
      "We confirm the pages, content and features you need, and I send a clear, fixed quote.",
  },
  {
    title: "Design and Development",
    description:
      "I design and build your website, then share it with you for feedback and revisions.",
  },
  {
    title: "SEO Setup and Testing",
    description:
      "Essential SEO is configured and the site is tested across devices before launch.",
  },
  {
    title: "Website Launch",
    description:
      "Your website goes live, with deployment assistance included in the package.",
  },
];

const faqs = [
  {
    question: "What is included in the US$500 website package?",
    answer:
      "The starting package covers up to 5 responsive pages with a modern professional design, a contact form, and essential SEO setup: SEO titles and meta descriptions, an XML sitemap, robots.txt configuration, Google Search Console and Google Analytics 4 setup, and basic relevant structured data. It also includes two rounds of revisions and deployment assistance. Final pricing depends on your project requirements, and anything beyond this scope is quoted upfront before work begins.",
  },
  {
    question: "How long does website development take?",
    answer:
      "Most projects in the starting package take 7–10 business days after I receive the materials I need from you — such as your logo, text and photos — subject to project scope. I'll confirm a timeline with your quote before we start.",
  },
  {
    question: "Is SEO included in the package?",
    answer:
      "Yes. Essential technical and on-page SEO setup is included: SEO titles and meta descriptions, an XML sitemap, robots.txt configuration, Google Search Console setup, Google Analytics 4 integration, and basic structured data. Ongoing SEO campaigns and content marketing are not part of this package.",
  },
  {
    question: "Do I need to purchase hosting and a domain?",
    answer:
      "Yes. Domain registration and hosting subscriptions are purchased separately in your name and are not included in the package price. I'll help you understand your options and assist with deployment to your hosting.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. Website redesigns are quoted like new website projects. If your requirements fit the starting package scope, pricing starts at US$500. Anything beyond that scope is quoted clearly before work begins, so there are no surprises.",
  },
  {
    question: "Do you work with Australian businesses remotely?",
    answer:
      "Yes. I'm based in Kathmandu, Nepal, and deliver projects remotely for clients in Australia and elsewhere. You communicate directly with me — the person designing and building your website — throughout the project.",
  },
  {
    question: "Will my website rank on Google?",
    answer:
      "No one can guarantee rankings, and I won't promise one. What the SEO setup does is make your website technically sound: easy for Google to crawl, understand and index, with the essential foundations in place. Rankings also depend on competition, content and many other factors over time.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}/#service`,
  name: "Business Website Development with Basic SEO Setup",
  serviceType: "Website Development",
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  provider: { "@id": "https://rejishkhanal.com.np/#person" },
  areaServed: { "@type": "Country", name: "Australia" },
  offers: {
    "@type": "Offer",
    url: PAGE_URL,
    price: "500",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    description:
      "Starting price for the Business Website Launch package. Final pricing depends on project requirements.",
  },
};

/** Trim fetched projects to the fields the card needs (same mapping as /projects). */
function toCard(project: Project): Project {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    description: project.description,
    summary: project.summary,
    industry: project.industry,
    category: project.category,
    technologies: project.technologies,
    results: project.results,
    liveUrl: project.liveUrl,
    seo: project.seo,
  };
}

export default async function WebsiteDevelopmentAustraliaPage() {
  const allProjects = await fetchProjects();
  const featuredProjects = [...allProjects]
    .sort(
      (a, b) =>
        Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
        (b.updatedAt || "").localeCompare(a.updatedAt || "")
    )
    .slice(0, 3)
    .map(toCard);

  return (
    <main id="main-content">
      <SchemaScript schema={serviceSchema} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-48 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Website Development Australia" },
            ]}
          />

          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Website Development for Australian Businesses
            </p>
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Professional Business Websites Starting at{" "}
              <span className="text-primary">US$500</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Get a modern, mobile-friendly business website with essential
              SEO setup, built to help customers discover your services and
              contact your business.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackedCta
                href="#get-quote"
                ctaLabel="Hero primary CTA"
                size="lg"
                className="h-12 w-full px-8 text-base sm:w-auto"
              >
                Get My Website Quote
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </TrackedCta>
              <TrackedCta
                href="#package"
                ctaLabel="Hero secondary CTA"
                variant="outline"
                size="lg"
                className="h-12 w-full px-8 text-base sm:w-auto"
              >
                See What&apos;s Included
              </TrackedCta>
            </div>

            <p className="mt-10">
              <span className="text-4xl font-bold tracking-tight sm:text-5xl">
                US$500
              </span>{" "}
              <span className="ml-1 text-sm font-medium text-muted-foreground sm:text-base">
                one-time starting price
              </span>
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Final pricing depends on project requirements.
            </p>

            <ul className="mx-auto mt-10 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 rounded-full border border-border bg-card/70 px-4 py-2.5 text-sm font-medium shadow-sm backdrop-blur-sm"
                >
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Who it's for ---------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Who it&apos;s for
            </p>
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
              Built for Small Businesses Ready to Grow Online
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              A professional website gives local service businesses one clear
              place to explain what they do, where they work, and how to get
              in touch.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              return (
                <article
                  key={audience.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-2.5">
                    <Icon className="h-5 w-5 text-primary" aria-hidden />
                  </div>
                  <h3 className="text-base font-semibold">{audience.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {audience.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Package ---------- */}
      <section id="package" className="scroll-mt-24 bg-accent/30 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              The package
            </p>
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
              Everything You Need to Get Your Business Online
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              One clear starting package — with essential SEO built in, not
              bolted on afterwards.
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
              <div>
                <h3 className="text-xl font-semibold sm:text-2xl">
                  Business Website Launch
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  A complete small business website with basic SEO setup.
                </p>
              </div>
              <p className="text-right">
                <span className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Starting at
                </span>
                <span className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                  US$500
                </span>
                <span className="block text-xs text-muted-foreground">
                  one-time · final price depends on requirements
                </span>
              </p>
            </div>

            <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest">
              What&apos;s included
            </h4>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-8 border-t border-border pt-8 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest">
                  <Clock className="h-4 w-4 text-primary" aria-hidden />
                  Estimated delivery
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  7–10 business days after receiving the required materials,
                  subject to project scope. I&apos;ll confirm the timeline
                  with your quote.
                </p>
                <TrackedCta
                  href="#get-quote"
                  ctaLabel="Package CTA"
                  size="lg"
                  className="mt-6 h-12 w-full px-8 text-base sm:w-auto"
                >
                  Request My Website Quote
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </TrackedCta>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-widest">
                  Not included
                </h4>
                <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {notIncluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Domain and hosting are set up in your name; I&apos;ll guide
                  you through suitable options and help with deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Why work with Rejish ---------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
                Why work with me
              </p>
              <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
                Your Website Developer and SEO Specialist in One
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m Rejish Khanal, a full-stack website developer and
                  technical SEO specialist based in Kathmandu, Nepal. I
                  deliver projects remotely for clients in Australia and
                  elsewhere — and you communicate directly with me, the
                  person implementing your website.
                </p>
                <p>
                  That matters for your launch: the person structuring your
                  pages is the same person configuring your SEO titles,
                  sitemap, Search Console and analytics, so nothing gets lost
                  between a designer, a developer and an SEO contractor.
                </p>
                <p>
                  You can read more{" "}
                  <Link
                    href="/about"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    about my background
                  </Link>
                  , browse my{" "}
                  <Link
                    href="/projects"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    projects
                  </Link>
                  , or see my full{" "}
                  <Link
                    href="/services"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    services
                  </Link>{" "}
                  before you enquire.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-accent/50 px-4 py-2.5 text-sm font-medium text-foreground/80">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden />
                  Kathmandu, Nepal — working remotely with Australian clients
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-accent/50 px-4 py-2.5 text-sm font-medium text-foreground/80">
                  <MessageSquare className="h-4 w-4 text-primary" aria-hidden />
                  Direct communication, in English
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {capabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <div
                    key={capability.title}
                    className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                  >
                    <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-2.5">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                    </div>
                    <h3 className="text-sm font-semibold">{capability.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {capability.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Explore my work ---------- */}
      <section className="bg-accent/30 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Portfolio
            </p>
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
              Explore My Work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              A selection of real client projects — development, performance
              and search visibility, measured.
            </p>
          </div>

          {featuredProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : null}

          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/projects">
              <Button size="lg" variant="outline" className="group w-full sm:w-auto">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Button>
            </Link>
            <Link href="/case-studies">
              <Button size="lg" variant="ghost" className="group w-full sm:w-auto">
                Read Case Studies
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              The process
            </p>
            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
              A Simple Process From Idea to Launch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              No account managers or hand-offs — just a clear, step-by-step
              build from first message to launch day.
            </p>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="text-sm font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Lead form ---------- */}
      <section id="get-quote" className="scroll-mt-24 bg-accent/30 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
                Get a quote
              </p>
              <h2 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
                Let&apos;s Build Your Business Website
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Tell me a little about your business and I&apos;ll reply with
                a clear, personalised quote. There&apos;s no obligation to
                proceed.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Free quote, confirmed before any work begins",
                  "Starting package US$500 one-time — final price depends on your requirements",
                  "You deal directly with me, from first message to launch",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed sm:text-base">
                    <span className="mt-0.5 shrink-0 rounded-full bg-primary/10 p-1">
                      <Check className="h-4 w-4 text-primary" aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                Prefer email? Write to{" "}
                <a
                  href="mailto:contact@rejishkhanal.com.np"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  contact@rejishkhanal.com.np
                </a>
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-8">
              <AustraliaLeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ (component renders heading + FAQPage schema) ---------- */}
      <FAQSection items={faqs} title="Frequently Asked Questions" />

      {/* ---------- Final CTA ---------- */}
      <section className="pb-24 pt-4 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent px-6 py-14 text-center shadow-lg sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl">
              Ready to Launch Your Business Website?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Tell me about your business and get a clear, personalised
              website development quote.
            </p>
            <TrackedCta
              href="#get-quote"
              ctaLabel="Final CTA"
              size="lg"
              className="mt-8 h-12 w-full px-8 text-base sm:w-auto"
            >
              Get My Website Quote
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </TrackedCta>
          </div>
        </div>
      </section>

      <StickyCtaBar />
    </main>
  );
}
