import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import { siteJsonLd } from "@/lib/seo";
import ChatBotLoader from "@/components/chatbot/ChatBotLoader";
import { LeadPopupProvider } from "@/components/lead/LeadPopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const socialTitle = `${SITE_CONFIG.brand} | ${SITE_CONFIG.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: socialTitle,
    template: `%s | ${SITE_CONFIG.brand}`,
  },
  description: SITE_CONFIG.metaDescription,
  keywords: [
    "Full Stack Developer Delhi",
    "Freelance Web Developer New Delhi",
    "Website Development Services",
    "Landing Page Development",
    "Next.js Developer India",
    "React Developer Delhi",
    "SEO Services Delhi",
    "Technical SEO",
    "Local SEO Delhi NCR",
    "Shopify Developer",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.brand,
    title: socialTitle,
    description: SITE_CONFIG.metaDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: socialTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: SITE_CONFIG.metaDescription,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    google: "CxF2_TfH4zccdR3z9xzz_QpMflc5ctBlW7vf8XaayDI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f1f1f1] text-neutral-900 antialiased">
        <Script id="gtag-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-THH359M5"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        <LeadPopupProvider>
          {children}
          <ChatBotLoader />
        </LeadPopupProvider>
      </body>
    </html>
  );
}
