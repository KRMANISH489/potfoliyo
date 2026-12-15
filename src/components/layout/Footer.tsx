import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { SEO_PAGES } from "@/lib/seo-pages";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-section-alt">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <BrandLogo href="/" variant="full" size="md" />
            <p className="mt-4 text-sm text-neutral-600">
              by <span className="text-neutral-700">{SITE_CONFIG.name}</span> — {SITE_CONFIG.role},{" "}
              based in {SITE_CONFIG.location}.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-[#ff6a00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
              SEO Pages
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/services"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#ff6a00]"
                >
                  All Services
                </Link>
              </li>
              {SEO_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/services/${page.slug}`}
                    className="text-sm text-neutral-600 transition-colors hover:text-[#ff6a00]"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resources/website-seo-checklist"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#ff6a00]"
                >
                  SEO Checklist
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
              Connect
            </h3>
            <div className="mt-4 flex gap-3">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-black/[0.03] text-neutral-600 transition-colors hover:border-orange-500/50 hover:text-[#ff6a00]"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-black/[0.03] text-neutral-600 transition-colors hover:border-orange-500/50 hover:text-[#ff6a00]"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-black/[0.03] text-neutral-600 transition-colors hover:border-orange-500/50 hover:text-[#ff6a00]"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 sm:flex-row">
          <p className="text-sm text-neutral-500">
            © {year} {SITE_CONFIG.brand} · {SITE_CONFIG.name}
          </p>
          <Link
            href="/admin/login"
            className="text-xs text-neutral-500 transition-colors hover:text-neutral-600"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
