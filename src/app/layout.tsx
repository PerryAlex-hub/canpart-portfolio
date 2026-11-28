import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { SmoothScroll } from "@/lib/scroll";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cursor, ProgressRail, Veil } from "@/components/Chrome";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono-jb",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — ${site.role}`,
    template: `%s — ${site.shortName}`,
  },
  description: site.summary,
  keywords: [
    "graphic designer",
    "Nigeria",
    "brand identity",
    "event identity",
    "publication design",
    "visual storytelling",
    site.brand,
    site.name,
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    title: `${site.shortName} — ${site.role}`,
    description: site.tagline,
    siteName: site.brand,
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} — ${site.role}`,
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04060c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${instrument.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="grain antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <ProgressRail />
          <Cursor />
          <Header />
          <Veil>
            <main id="main">{children}</main>
            <Footer />
          </Veil>
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              alternateName: site.brand,
              jobTitle: site.role,
              email: site.email,
              telephone: site.phone,
              url: site.url,
              sameAs: [site.linkedin],
              address: { "@type": "PostalAddress", addressLocality: "Akure", addressCountry: "NG" },
              knowsAbout: [
                "Graphic Design",
                "Brand Identity",
                "Event Identity",
                "Publication Design",
                "Visual Storytelling",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
