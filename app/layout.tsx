import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { images } from "@/content/site";
import "./globals.css";

// Brandon Grotesque (the wordmark font) comes from Adobe Fonts; Jost is the close fallback until the kit is set.
const fallback = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "700"], variable: "--font-fallback", display: "swap" });
const typekitId = process.env.NEXT_PUBLIC_TYPEKIT_ID;

// Rebuild the static pages daily so date-driven content (the Yin YTT intake) never goes stale.
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blueearthvillage.com"),
  title: {
    default: "Blue Earth Village — Yoga, Freediving & Rooms in Amed, Bali",
    template: "%s · Blue Earth Village",
  },
  description:
    "An evolving space of connection for nature lovers, freedivers, and students of the mind-body connection — between sea and volcano in Amed, Bali.",
  openGraph: {
    type: "website",
    siteName: "Blue Earth Village",
    images: [{ url: images.yogaShala.src.src, width: images.yogaShala.src.width, height: images.yogaShala.src.height }],
  },
};

export const viewport: Viewport = {
  themeColor: "#242d6a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fallback.variable}>
      <head>
        {typekitId && (
          <>
            <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
            <link rel="stylesheet" href={`https://use.typekit.net/${typekitId}.css`} />
          </>
        )}
      </head>
      <body>
        <a href="#main" className="caps sr-only z-[70] rounded-full bg-white px-5 py-3 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
