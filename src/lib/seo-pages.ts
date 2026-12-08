import { SITE_CONFIG } from "@/lib/constants";

export type SeoPage = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  keywords: string[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  cta: string;
};

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "full-stack-developer-delhi",
    title: "Full Stack Developer in Delhi",
    metaTitle: "Full Stack Developer in Delhi NCR | React, Next.js & SEO",
    metaDescription:
      "Hire a full stack developer in New Delhi for React, Next.js, Node.js, and MongoDB websites that load fast and rank. CodAbhi builds landing pages, business sites, and web apps.",
    h1: "Full Stack Developer in Delhi NCR",
    intro:
      "CodAbhi helps businesses in New Delhi and across India ship production websites and web apps — with React/Next.js on the front, Node.js on the back, and SEO built into the structure from day one.",
    keywords: [
      "full stack developer Delhi",
      "freelance full stack developer New Delhi",
      "React developer Delhi",
      "Next.js developer India",
      "hire full stack developer Delhi NCR",
    ],
    sections: [
      {
        heading: "What you get when you hire CodAbhi",
        body: "A single developer who can design the flow, build the UI, connect the API, deploy the site, and set up the SEO basics competitors often leave for later.",
        bullets: [
          "Landing pages and multi-page business websites",
          "Custom web apps with auth, dashboards, and forms",
          "Shopify and WordPress builds when a CMS is the right fit",
          "On-page, technical, and local SEO for Delhi NCR searches",
          "Speed work for Core Web Vitals and mobile users",
        ],
      },
      {
        heading: "Why Delhi businesses pick a full-stack freelancers",
        body: "Agencies split design, development, and SEO across teams. That slows feedback. With CodAbhi you talk to one person who owns the build from brief to live URL.",
      },
      {
        heading: "Stack and delivery",
        body: "Most projects ship on Next.js, React, Node.js, Express, MongoDB, Tailwind CSS, Vercel or cPanel. You get a clear timeline, mobile-first layouts, and a handover you can maintain.",
      },
    ],
    faqs: [
      {
        question: "Do you only work with Delhi clients?",
        answer:
          "No. The studio is based in New Delhi and serves clients across India and the UAE, including remote projects.",
      },
      {
        question: "Can you handle SEO with development?",
        answer:
          "Yes. Titles, meta, headings, internal links, schema, sitemap, and local SEO setup are part of the build when you need the site to get found.",
      },
      {
        question: "How fast can a project start?",
        answer:
          "Most informative pages start within 1–2 days after the brief is clear. Business sites and stores usually take 3–5 days depending on scope.",
      },
    ],
    cta: "Tell me about your project — I reply within 24 hours.",
  },
  {
    slug: "website-development",
    title: "Website Development Services",
    metaTitle: "Website Development Services | Business Sites, Stores & Web Apps",
    metaDescription:
      "Website development for landing pages, business sites, Shopify stores, and custom web apps. Fast, mobile-first builds with SEO-ready structure from CodAbhi.",
    h1: "Website Development That Converts",
    intro:
      "Whether you need a one-page offer, a five-page company site, or an online store, CodAbhi builds clean websites that are easy to update, fast on mobile, and ready for search.",
    keywords: [
      "website development services",
      "business website developer India",
      "freelance web developer",
      "Shopify website development",
      "WordPress developer India",
    ],
    sections: [
      {
        heading: "Website types I build",
        body: "Pick the format that matches your goal — leads, sales, or product demos.",
        bullets: [
          "High-converting landing pages",
          "Business and clinic websites",
          "E-commerce on Shopify or WooCommerce",
          "Custom dashboards and internal tools",
          "Redesigns for slow or outdated sites",
        ],
      },
      {
        heading: "SEO-friendly from the first commit",
        body: "Every site ships with sensible URLs, heading hierarchy, meta tags, sitemap, robots rules, and schema where it helps. That is how competitor freelancers rank — and how your site can too.",
      },
      {
        heading: "Clear pricing, no fluff",
        body: "Informative pages, business websites, and e-commerce packages start from published rates on the homepage. Domain and hosting stay with you.",
      },
    ],
    faqs: [
      {
        question: "Will my website work on mobile?",
        answer:
          "Yes. Layouts are mobile-first and checked on phone-width screens before launch.",
      },
      {
        question: "Can I update content myself later?",
        answer:
          "For WordPress and Shopify builds, yes. For custom Next.js sites, we agree what you need to edit and keep that path simple.",
      },
      {
        question: "Do you fix slow websites?",
        answer:
          "Yes. Speed work covers images, caching, script load order, and Core Web Vitals issues that hurt both users and rankings.",
      },
    ],
    cta: "Share your brief and I will suggest the right package.",
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    metaTitle: "SEO Services for Websites I Build | On-Page, Technical & Local",
    metaDescription:
      "On-page, technical, and local SEO for business websites. Keyword research, Search Console, schema, and rank tracking from a Delhi-based full stack developer.",
    h1: "SEO Services Built Into the Website",
    intro:
      "Most freelancers hand you a pretty site and leave ranking for later. CodAbhi pairs development with on-page, technical, and local SEO so the pages you publish can actually get found.",
    keywords: [
      "SEO services Delhi",
      "freelance SEO India",
      "on-page SEO",
      "technical SEO",
      "local SEO New Delhi",
    ],
    sections: [
      {
        heading: "What SEO work includes",
        body: "Practical fixes tied to the site you ship — not a vague monthly report with no changes.",
        bullets: [
          "Keyword research mapped to real pages",
          "Title, meta, H1–H2, and internal linking",
          "Technical checks: crawl, index, sitemap, robots",
          "Local SEO for Delhi NCR businesses",
          "Search Console setup and rank tracking",
        ],
      },
      {
        heading: "How this beats generic SEO agencies",
        body: "Because I also build the site, SEO recommendations get implemented in code the same week — schema, speed, canonicals, and content structure stay aligned.",
      },
      {
        heading: "Backlinks the safe way",
        body: "I do not sell spam directories or PBN packages. For client sites and for CodAbhi, link growth comes from profiles, guest posts, citations, and useful resources worth linking to.",
      },
    ],
    faqs: [
      {
        question: "Do you guarantee #1 rankings?",
        answer:
          "No ethical SEO professional can. I focus on technical readiness, relevant content, and measurable improvements in impressions and leads.",
      },
      {
        question: "Is SEO only for new websites?",
        answer:
          "No. Existing sites can get audits, on-page fixes, and speed work even if another team built them.",
      },
      {
        question: "How soon will I see results?",
        answer:
          "Technical and on-page fixes help crawl quality quickly. Ranking movement usually takes weeks to months depending on competition.",
      },
    ],
    cta: "Send your URL for a short SEO review.",
  },
  {
    slug: "landing-page-development",
    title: "Landing Page Development",
    metaTitle: "Landing Page Development | High-Converting Pages That Rank",
    metaDescription:
      "Landing page development for ads, clinics, and offers. Fast React pages with clear CTAs, mobile layout, and on-page SEO from CodAbhi in New Delhi.",
    h1: "Landing Pages Built to Convert",
    intro:
      "When traffic comes from ads or a single offer, a full brochure site gets in the way. CodAbhi builds focused landing pages with one message, one action, and clean SEO structure.",
    keywords: [
      "landing page development",
      "landing page designer India",
      "high converting landing page",
      "React landing page",
      "clinic landing page developer",
    ],
    sections: [
      {
        heading: "Built for one job",
        body: "Each page leads with the offer, proof, and booking or enquiry path — no clutter above the fold.",
        bullets: [
          "Offer-first hero and CTA",
          "Mobile layout for high-intent traffic",
          "Forms, WhatsApp, and call paths",
          "On-page SEO for the offer keyword",
          "Fast load for ad Quality Score",
        ],
      },
      {
        heading: "Industries already shipped",
        body: "Dental implants, eye care, preschool enrolment, off-plan property, and e-commerce offers — with case studies on the portfolio.",
      },
    ],
    faqs: [
      {
        question: "How long does a landing page take?",
        answer:
          "Most informative landing pages launch in 1–2 days after content and assets are ready.",
      },
      {
        question: "Can you connect Google Ads tracking?",
        answer:
          "Yes. Conversion events and basic tag setup can be added so you know which traffic turns into leads.",
      },
    ],
    cta: "Send the offer and audience — I will draft the page plan.",
  },
];

export function getSeoPage(slug: string) {
  return SEO_PAGES.find((page) => page.slug === slug) ?? null;
}

export function getAllSeoPageSlugs() {
  return SEO_PAGES.map((page) => page.slug);
}

export function serviceJsonLd(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    description: page.metaDescription,
    provider: {
      "@type": "ProfessionalService",
      name: SITE_CONFIG.brand,
      url: SITE_CONFIG.siteUrl,
      telephone: SITE_CONFIG.phone.replace(/\s/g, ""),
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "New Delhi",
    },
    url: `${SITE_CONFIG.siteUrl}/services/${page.slug}`,
  };
}

export function faqJsonLd(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_CONFIG.siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: `${SITE_CONFIG.siteUrl}/services/${page.slug}`,
      },
    ],
  };
}
