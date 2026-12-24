import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4/opsz.css";
import "./globals.css";
import "./hero.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import QuoteButton from "@/components/QuoteButton";
import { LIVE_URL, SITE } from "@/lib/content";

const title = "Home Loans in Laguna Niguel, CA & All 50 States | Lifetime Home Finance";
const description =
  "Work directly with Salem Aljawad, NMLS #1844772, from first question to final approval. Purchase, refinance, FHA, VA, jumbo, reverse mortgage and HELOC options.";

export const metadata: Metadata = {
  metadataBase: new URL(LIVE_URL),
  title: { default: title, template: "%s | Lifetime Home Finance" },
  description,
  openGraph: { type: "website", siteName: SITE.name, title, description, images: ["/images/hero-coastal.png"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
};

export const viewport: Viewport = { themeColor: "#6e5300" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <QuoteButton />
      </body>
    </html>
  );
}
