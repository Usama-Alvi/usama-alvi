import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Instrument_Serif } from "next/font/google";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Motion from "@/components/Motion";
import Intro from "@/components/Intro";
import Concierge from "@/components/Concierge";
import { site, fullName } from "@/content/site";
import "./globals.css";

const sans = Familjen_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${fullName} — ${site.role}`, template: `%s — ${fullName}` },
  description: site.description,
  openGraph: {
    title: `${fullName} — ${site.role}`,
    description: site.description,
    images: ["/images/og.jpg"],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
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
