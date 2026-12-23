import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Instrument_Serif } from "next/font/google";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Motion from "@/components/Motion";
import Intro from "@/components/Intro";
import Concierge from "@/components/Concierge";
import { site, fullName } from "@/content/site";
import JsonLd from "@/components/JsonLd";
import { base, og, ogImage, siteGraph } from "@/lib/seo";
import "./globals.css";

const sans = Familjen_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif", display: "swap" });

const summary = `${site.role} in ${site.location}. ${site.description}`;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: `${fullName} — ${site.role}`, template: `%s — ${fullName}` },
  description: summary,
  applicationName: fullName,
  authors: [{ name: fullName, url: base }],
  creator: fullName,
  keywords: [site.role, "UI/UX designer in Lahore", "product designer", "mobile app design", "dashboard design", "website design", "UX research", "design systems"],
  openGraph: { ...og, title: `${fullName} — ${site.role}`, description: summary, images: [ogImage] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#EEF0F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* hide reveal-elements before first paint (only when JS runs) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('no-intro')}catch(e){}" }} />
        <noscript>
          <style>{`.js [data-reveal]{opacity:1!important;translate:none!important;scale:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <JsonLd data={siteGraph()} />
        <Intro />
        <Header />
        <main className="page">{children}</main>
        <Contact />
        <Concierge />
        <Motion />
      </body>
    </html>
  );
}
