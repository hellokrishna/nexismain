import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/schema";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

// Google Tag Manager container for Google Analytics. Override with NEXT_PUBLIC_GTM_ID.
const googleTagId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-57JS7XQS";

const title = "Nexfit by Nexis | Gym Management Software in Nepal";

export const viewport: Viewport = {
  themeColor: "#0c0e0b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: title,
    template: "%s | Nexfit",
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: getSiteUrl() }],
  creator: site.name,
  publisher: site.name,
  category: "business",
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    // Google Search Console HTML-tag code. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to override.
    google: [
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
      "JVb4LDDdJNQC5o5_KP2wtsJCx0U-p7-xADKh0D71qlo",
      "_xr7lIIOzm6V2hg1aMJ-f4rHTAdb5IAA2bfOzYU8DHk",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });`}
        </Script>
        <Script
          id="google-tag-manager"
          src={`https://www.googletagmanager.com/gtm.js?id=${googleTagId}`}
          strategy="afterInteractive"
        />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}
