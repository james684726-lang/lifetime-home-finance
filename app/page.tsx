import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import LoanPrograms from "@/components/LoanPrograms";
import WhySalem from "@/components/WhySalem";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Calculator from "@/components/Calculator";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import ClosingCta from "@/components/ClosingCta";
import { FAQS, LIVE_URL, SITE } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: SITE.url } };

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: SITE.name,
    url: SITE.url,
    telephone: "+1-949-777-5444",
    email: SITE.email,
    image: `${LIVE_URL}/images/hero-coastal.png`,
    address: { "@type": "PostalAddress", addressLocality: "Laguna Niguel", addressRegion: "CA", addressCountry: "US" },
    areaServed: { "@type": "Country", name: "United States" },
    employee: {
      "@type": "Person",
      name: "Salem Aljawad",
      jobTitle: "Senior Loan Officer & Founder",
      identifier: `NMLS #${SITE.nmls}`,
    },
    sameAs: [SITE.linkedin, SITE.facebook],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TrustBar />
      <LoanPrograms />
      <WhySalem />
      <HowItWorks />
      <About />
      <Calculator />
      <Testimonials />
      <Faq />
      <Contact />
      <ClosingCta />
    </>
  );
}
