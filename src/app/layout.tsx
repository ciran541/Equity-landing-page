import type { Metadata, Viewport } from "next";
import { Nanum_Pen_Script, Schibsted_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StickyBar } from "@/components/layout/StickyBar";
import { EnquiryProvider } from "@/components/providers/EnquiryProvider";
import { MetaPixel } from "@/components/providers/MetaPixel";
import { site } from "@/data/site";
import "./globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

/** Handwriting for the notes on the building. Below the fold, so never preloaded. */
const pen = Nanum_Pen_Script({
  weight: "400",
  preload: false,
  display: "swap",
  variable: "--font-pen",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Home Equity Loans in Singapore | The Loan Connection",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "home equity loan Singapore",
    "equity term loan",
    "cash out refinancing Singapore",
    "mortgage broker Singapore",
    "property equity",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: site.url,
    siteName: site.name,
    title: "How much cash is sitting in your home?",
    description: site.description,
    images: [{ url: "/images/brand/share.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How much cash is sitting in your home?",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-SG" className={`${sans.variable} ${pen.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <EnquiryProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <StickyBar />
        </EnquiryProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
