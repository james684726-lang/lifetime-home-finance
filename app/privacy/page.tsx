import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lifetime Home Finance collects, uses, shares, and protects personal information when you visit this site, inquire about a home loan, or apply online.",
  alternates: { canonical: `${SITE.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="January 2026">
      <p>Lifetime Home Finance respects your privacy. This policy explains what personal information we collect when you visit this site, inquire about a home loan, or apply online, and how we use and protect it.</p>
      <h2>Information We Collect</h2>
      <p>When you submit an inquiry or start an application, we collect the information you provide directly, which may include:</p>
      <ul>
        <li>Your name, email address, and phone number</li>
        <li>Details about your home, income, and financial situation needed to evaluate a loan</li>
        <li>Information you share during a call, email, or text with Salem</li>
      </ul>
      <p>We also collect standard technical data automatically, such as your browser type, pages visited, and approximate location derived from your IP address.</p>
      <h2>How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to your inquiry and prepare a loan pre-approval or rate quote</li>
        <li>Process your mortgage application and required disclosures</li>
        <li>Communicate with you about your loan, by phone, email, or text</li>
        <li>Improve this website and our services</li>
        <li>Meet legal, regulatory, and record-keeping obligations</li>
      </ul>
      <h2>Sharing Your Information</h2>
      <p>We do not sell your personal information. We share it only as needed to originate your loan, including with credit bureaus, appraisal management companies, title and escrow providers, and other service providers acting on our behalf, and when required by law.</p>
      <h2>Cookies and Analytics</h2>
      <p>This site may use standard cookies and analytics tools to understand how visitors use the site. You can control cookies through your browser settings.</p>
      <h2>Data Security</h2>
      <p>We use commercially reasonable measures to protect the personal information you share with us. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
      <h2>Your Choices</h2>
      <p>You may ask us to update or delete your personal information, or opt out of marketing communications, by contacting Salem at <a href="tel:+19497775444">949-777-5444</a>. Regulatory and transaction records may be retained as required by law.</p>
      <h2>Contact Us</h2>
      <p>Salem, Senior Loan Officer &amp; Founder — NMLS #1844772. Lifetime Home Finance, licensed mortgage lender serving Los Angeles and all 50 states. Call <a href="tel:+19497775444">949-777-5444</a> with questions about this policy.</p>
    </LegalPage>
  );
}
