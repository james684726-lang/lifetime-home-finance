import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the Lifetime Home Finance website and any inquiry or mortgage application submitted through it.",
  alternates: { canonical: `${SITE.url}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="January 2026">
      <p>These terms govern your use of this website and any inquiry or mortgage application you submit through it. By using this site, you agree to these terms.</p>
      <h2>Informational Use Only</h2>
      <p>Content on this site is for general information about mortgage products and the services of Lifetime Home Finance. Nothing on this site is financial, legal, or tax advice, and nothing here is a commitment to lend. Rates, terms, and product availability are estimates only, subject to change without notice, and dependent on credit approval, property evaluation, and program requirements.</p>
      <h2>Inquiries and Applications</h2>
      <p>When you submit an inquiry or application, you confirm that the information you provide is accurate and complete to the best of your knowledge. You authorize Lifetime Home Finance and its service providers to verify that information, including credit checks, as needed to evaluate and process your loan. Submitting an application does not guarantee approval or a specific rate.</p>
      <h2>Acceptable Use</h2>
      <ul>
        <li>Do not use this site for any unlawful purpose</li>
        <li>Do not attempt to gain unauthorized access to the site or its systems</li>
        <li>Do not scrape, reproduce, or resell site content without written permission</li>
        <li>Do not misrepresent your identity or the information you submit</li>
      </ul>
      <h2>Intellectual Property</h2>
      <p>All content on this site, including text, design, and branding, belongs to Lifetime Home Finance or its licensors and may not be copied or used commercially without written consent.</p>
      <h2>Limitation of Liability</h2>
      <p>To the fullest extent permitted by law, Lifetime Home Finance is not liable for indirect, incidental, or consequential damages arising from your use of this site or reliance on its content, including decisions made based on estimates shown by the mortgage calculator before speaking with Salem.</p>
      <h2>Changes to These Terms</h2>
      <p>We may update these terms at any time. Continued use of this site after publication means you accept the revised terms.</p>
      <h2>Contact</h2>
      <p>Salem, Senior Loan Officer &amp; Founder — NMLS #1844772. Lifetime Home Finance, licensed mortgage lender serving Los Angeles and all 50 states. Call <a href="tel:+19497775444">949-777-5444</a> with questions about these terms.</p>
    </LegalPage>
  );
}
