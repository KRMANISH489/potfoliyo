import type { Metadata } from "next";
import Link from "next/link";
import { Home, ArrowRight, FolderKanban, Mail, Terminal } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import BrandLogo from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page does not exist on CodAbhi.",
  robots: {
    index: false,
    follow: false,
  },
};

const quickLinks = [
  { href: "/#projects", label: "Projects", icon: FolderKanban },
  { href: "/#services", label: "Services", icon: Terminal },
  { href: "/#contact", label: "Contact", icon: Mail },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-24 pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-brand-glow" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.3]" />
        </div>

        <div className="relative w-full max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <BrandLogo size="md" href="/" />
          </div>

          <div className="relative mx-auto mb-8 inline-block">
            <p
              aria-hidden
              className="select-none font-mono text-[7.5rem] font-bold leading-none tracking-tighter text-neutral-900/[0.04] sm:text-[10rem]"
            >
              404
            </p>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-black/10 bg-white/80 px-5 py-3 shadow-2xl shadow-black/10 sm:px-8 sm:py-4">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#ff6a00]/80">
                  error · not_found
                </p>
                <p className="mt-2 bg-gradient-to-r from-[#ff8533] to-[#ff6a00] bg-clip-text font-mono text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
                  404
                </p>
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            This route doesn&apos;t exist
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-neutral-600 sm:text-lg">
            The page may have moved, or the URL is off by a character. Head home
            or jump into the work that is live.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/" variant="primary" size="lg">
              <Home className="h-5 w-5" />
              Back to Home
            </Button>
            <Button href="/#projects" variant="secondary" size="lg">
              View Projects
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          <div className="mx-auto mt-10 grid max-w-lg gap-3 sm:grid-cols-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:border-orange-500/30 hover:text-[#ff6a00]"
              >
                <link.icon className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-[#ff6a00]" />
                {link.label}
              </Link>
            ))}
          </div>

          <p className="mt-10 text-sm text-neutral-500">
            Need help fast?{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-medium text-[#ff6a00] transition-colors hover:text-[#ff8533]"
            >
              {SITE_CONFIG.email}
            </a>
            {" · "}
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
              className="font-medium text-[#ff6a00] transition-colors hover:text-[#ff8533]"
            >
              {SITE_CONFIG.phone}
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
