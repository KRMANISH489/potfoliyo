import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Home } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your message was sent successfully.",
  alternates: {
    canonical: "/thank-you",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[80vh] items-center justify-center px-4 pb-24 pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-56 w-56 rounded-full bg-violet-600/15 blur-3xl" />
        </div>

        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#12121a] p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/15">
            <CheckCircle2 className="h-9 w-9 text-cyan-400" />
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Thank you
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Your details are saved. I&apos;ll reply by email within 24 hours
            {SITE_CONFIG.name ? ` — ${SITE_CONFIG.name.split(" ")[0]}` : ""}.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button href="/" variant="primary" size="lg">
              <Home className="h-5 w-5" />
              Back to Home
            </Button>
            <Button href="/#projects" variant="secondary" size="lg">
              View Projects
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Prefer email now?{" "}
            <Link
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-medium text-cyan-400 hover:text-cyan-300"
            >
              {SITE_CONFIG.email}
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
