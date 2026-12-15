"use client";

import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { useLeadPopup } from "@/components/lead/LeadPopup";
import { SITE_CONFIG } from "@/lib/constants";

export default function Hero() {
  const { openLeadPopup } = useLeadPopup();
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative bg-section pt-16 sm:pt-[4.25rem]">
      <div className="w-full overflow-hidden bg-section">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-banner.png?v=f1"
          alt="CODABHI IT SOLUTIONS — Web Development, SEO, SMO"
          width={1024}
          height={426}
          decoding="async"
          fetchPriority="high"
          className="m-0 block h-auto w-full max-w-none select-none"
          style={{ width: "100%", height: "auto" }}
          draggable={false}
        />
      </div>

      <div className="bg-section px-4 pb-12 pt-8 sm:px-6 sm:pb-14 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#ff6a00]">
              {SITE_CONFIG.brandTagline}
            </p>
            <p className="mt-2 max-w-xl text-base text-neutral-600 sm:text-lg">
              {SITE_CONFIG.role} in {SITE_CONFIG.location} — sites that load fast and rank.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollTo("projects")}
              className="w-full sm:w-auto"
            >
              View My Work
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={openLeadPopup}
              className="w-full sm:w-auto"
            >
              Contact Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
