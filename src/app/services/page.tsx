import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SEO_PAGES } from "@/lib/seo-pages";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, landing pages, full stack builds, and SEO services from CodAbhi in New Delhi.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services | ${SITE_CONFIG.brand}`,
    description:
      "Website development, landing pages, full stack builds, and SEO services from CodAbhi in New Delhi.",
    url: "/services",
  },
};

export default function ServicesIndexPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Services"
            title="Full-page SEO services built to rank and convert"
            description="Dedicated pages for the searches Delhi businesses use — development, landing pages, and SEO that competitors already publish as separate URLs."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {SEO_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/services/${page.slug}`}
                className="group rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-orange-500/30 sm:p-8"
              >
                <h2 className="text-xl font-bold text-neutral-900 group-hover:text-[#ff6a00]">
                  {page.title}
                </h2>
                <p className="mt-3 text-sm text-neutral-600">{page.intro}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#ff6a00]">
                  Open page
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-[#ff6a00]/5 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-bold text-neutral-900">Need a custom scope?</h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-600">
              Send the project type and city. I will reply with timeline and a starting quote.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href="/#contact" variant="primary" size="lg">
                Start a project
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
