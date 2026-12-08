import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import {
  SEO_PAGES,
  getSeoPage,
  getAllSeoPageSlugs,
  serviceJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo-pages";
import { SITE_CONFIG } from "@/lib/constants";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSeoPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return { title: "Service Not Found" };

  const path = `/services/${page.slug}`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function ServiceSeoPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) notFound();

  const related = SEO_PAGES.filter((item) => item.slug !== page.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(page)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(page)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(page)) }}
      />

      <Navbar />
      <main className="pt-28 pb-24">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-cyan-400">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-300">{page.title}</span>
          </nav>

          <p className="mt-8 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            {SITE_CONFIG.location}
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-400">{page.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#contact" variant="primary" size="lg">
              Get a Quote
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="/#projects" variant="secondary" size="lg">
              View Projects
            </Button>
          </div>

          <div className="mt-14 space-y-10">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-white">{section.heading}</h2>
                <p className="mt-3 text-slate-400">{section.body}</p>
                {section.bullets && (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-white">Frequently asked questions</h2>
            <div className="mt-6 space-y-4">
              {page.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-[#12121a] p-5 sm:p-6"
                >
                  <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                  <p className="mt-2 text-sm text-slate-400 sm:text-base">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-violet-600/10 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-bold text-white">{page.cta}</h2>
            <p className="mt-3 text-slate-400">
              Email {SITE_CONFIG.email} or call {SITE_CONFIG.phone}.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href="/#contact" variant="primary" size="lg">
                Contact CodAbhi
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="text-xl font-bold text-white">Related services</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="rounded-xl border border-white/10 bg-[#12121a] p-4 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-500/30 hover:text-cyan-400"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
