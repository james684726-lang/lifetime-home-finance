import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "NMLS Disclosure",
  description: "NMLS licensing and disclosure information for Salem Aljawad, NMLS #1844772, and Lifetime Home Finance.",
  alternates: { canonical: `${SITE.url}/nmls-disclosure` },
};

export default function NmlsDisclosurePage() {
  return (
    <LegalPage title="NMLS Disclosure" updated="January 2026">
      <p>Lifetime Home Finance is a licensed mortgage lender. Salem, Senior Loan Officer &amp; Founder, originates mortgage loans under the Nationwide Multistate Licensing System &amp; Registry (NMLS). This page contains the licensing and disclosure information required of us under NMLS rules.</p>
      <h2>Licensing</h2>
      <ul>
        <li><strong>NMLS #1844772</strong> — Salem, Senior Loan Officer &amp; Founder</li>
        <li>Licensed to originate mortgage loans in all 50 states</li>
        <li>Licensing information is publicly available at the <a href="https://www.nmlsconsumeraccess.org/" target="_blank" rel="noopener">NMLS Consumer Access</a> website</li>
        <li>To verify our licensing, visit NMLS Consumer Access and search for NMLS ID #1844772 or “Salem” under individual or company search</li>
      </ul>
      <h2>Licensing Disclosures</h2>
      <p>Rates and terms are subject to change without notice. All loans are subject to credit approval, underwriting review, and program terms, including satisfactory appraisal, title, and income documentation. Certain loan products may not be available in every state. Loan program availability, eligibility, and restrictions vary by state; contact us for details about licensing and loan programs where you live.</p>
      <h2>Not a Commitment to Lend</h2>
      <p>Nothing on this website is a commitment by Lifetime Home Finance to make a loan or extend credit. Content on this site is for general information about mortgage products and services and does not constitute an offer to originate a loan on any terms. Loan approval, rate, and terms depend on credit review, property evaluation, and program requirements. Submitting an inquiry, booking a call, or starting an application does not guarantee approval or a specific rate.</p>
      <h2>State Licensing</h2>
      <p>Lifetime Home Finance originates mortgage loans in all 50 states. State-specific licensing disclosures and restrictions may apply. Where required by state law, additional licensing statements appear on loan documents. Contact Salem at <a href="tel:+19497775444">949-777-5444</a> for state-specific licensing information.</p>
      <h2>Consumer Inquiries</h2>
      <p>If you have a question or concern about your loan, our licensing, or this disclosure, contact Salem at <a href="tel:+19497775444">949-777-5444</a> or <a href="mailto:salem.laguna@gmail.com">salem.laguna@gmail.com</a>. We aim to respond within one business day. You may also verify licensing or file a complaint through the <a href="https://www.nmlsconsumeraccess.org/" target="_blank" rel="noopener">NMLS Consumer Access</a> website.</p>
      <h2>Contact</h2>
      <p>Salem, Senior Loan Officer &amp; Founder — Lifetime Home Finance, serving Los Angeles and all 50 states. Call <a href="tel:+19497775444">949-777-5444</a> with questions about licensing or your loan.</p>
      <p><strong>Equal Housing Opportunity — NMLS #1844772</strong></p>
    </LegalPage>
  );
}
