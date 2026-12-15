import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Website SEO Checklist for Freelancers & Small Businesses",
  description:
    "A practical website SEO checklist covering technical SEO, on-page, local listings, and safe backlink sources freelancers in India can use.",
  alternates: {
    canonical: "/resources/website-seo-checklist",
  },
  openGraph: {
    title: "Website SEO Checklist | CodAbhi",
    description:
      "Technical, on-page, local, and backlink checklist for new websites — free resource from CodAbhi.",
    url: "/resources/website-seo-checklist",
  },
};

const checklist = [
  {
    title: "Technical SEO",
    items: [
      "HTTPS live on every page",
      "XML sitemap submitted in Search Console",
      "robots.txt allows important pages",
      "One clear canonical per page",
      "Mobile layout passes without horizontal scroll",
      "Core images compressed and lazy-loaded below the fold",
    ],
  },
  {
    title: "On-page SEO",
    items: [
      "Unique title and meta description per page",
      "One H1 that matches the main search intent",
      "Internal links from home to service and project pages",
      "FAQ block with schema on money pages",
      "Descriptive alt text on meaningful images",
    ],
  },
  {
    title: "Local SEO (Delhi NCR)",
    items: [
      "Google Business Profile claimed and complete",
      "NAP consistent: name, phone, city",
      "Service area and category filled correctly",
      "Photos of real work uploaded",
    ],
  },
  {
    title: "Safe backlink starters",
    items: [
      "GitHub, LinkedIn, and Google Business Profile website link",
      "Justdial / Sulekha listing if you serve local clients",
      "Guest posts on web-dev blogs (EasySailor, Sivah Tech, MTthoughts)",
      "Quora / Reddit answers that help first, link second",
      "Case-study pages competitors can cite",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Website SEO Checklist for Freelancers & Small Businesses",
  description:
    "A practical website SEO checklist covering technical SEO, on-page, local listings, and safe backlink sources.",
  author: {
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
  },
  publisher: {
    "@type": "Organization",
    name: SITE_CONFIG.brand,
    url: SITE_CONFIG.siteUrl,
  },
  mainEntityOfPage: `${SITE_CONFIG.siteUrl}/resources/website-seo-checklist`,
};

export default function WebsiteSeoChecklistPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="pt-28 pb-24">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#ff6a00]">
            Free resource
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Website SEO checklist
          </h1>
          <p className="mt-5 text-lg text-neutral-600">
            Use this when you launch a portfolio, client site, or landing page.
            It mirrors what ranking freelancers in India already do — without
            spam directories or bought link packs.
          </p>

          <div className="mt-12 space-y-10">
            {checklist.map((group) => (
              <section key={group.title}>
                <h2 className="text-2xl font-bold text-neutral-900">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-neutral-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6a00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section className="mt-14 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-neutral-900">Want this done on your site?</h2>
            <p className="mt-3 text-neutral-600">
              CodAbhi builds the pages and applies this checklist during launch —
              titles, schema, sitemap, and local setup included.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/services/seo-services" variant="primary">
                SEO services
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/#contact" variant="secondary">
                Contact
              </Button>
            </div>
          </section>

          <p className="mt-8 text-sm text-neutral-500">
            More services:{" "}
            <Link href="/services" className="text-[#ff6a00] hover:text-[#ff8533]">
              /services
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
