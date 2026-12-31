import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { LOANS, SITE } from "@/lib/content";

const COMPANY = [
  { label: "Why Salem", id: "why-us" },
  { label: "About", id: "about" },
  { label: "Calculator", id: "calculator" },
  { label: "Reviews", id: "testimonials" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const external = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <span className="logo-tile"><Image src="/images/logo-footer.png" alt="Lifetime Home Finance logo" width={500} height={500} sizes="160px" /></span>
            <p className="foot-name">{SITE.name}</p>
            <p>A modern mortgage experience with old-school personal service.</p>
            <p>NMLS #{SITE.nmls}</p>
            <ul className="foot-contact">
              <li><Icon name="phone" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><Icon name="mail" /><a href={SITE.emailHref}>{SITE.email}</a></li>
              <li><Icon name="pin" /><span>Laguna Niguel, California</span></li>
            </ul>
          </div>
          <nav aria-label="Loan products">
            <h2>Loan Products</h2>
            <ul>
              {LOANS.filter((l) => l.name !== "Cash-Out Refinance").map((l) => (
                <li key={l.slug}><Link href={`/#${l.slug}`}>{l.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {COMPANY.map((c) => <li key={c.id}><Link href={`/#${c.id}`}>{c.label}</Link></li>)}
              <li><a href={SITE.applyUrl} {...external}>Apply Now</a></li>
              <li><a href={SITE.feeds} {...external}>Feeds</a></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <h2>Legal</h2>
            <ul>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/nmls-disclosure">NMLS Disclosure</Link></li>
            </ul>
            <h2 className="follow">Follow</h2>
            <ul>
              <li><a href={SITE.linkedin} {...external}>LinkedIn</a></li>
              <li><a href={SITE.facebook} {...external}>Facebook</a></li>
            </ul>
          </nav>
        </div>
        <div className="foot-legal">
          <Image className="foot-eho" src="/images/equal-housing-opportunity.png" alt="Equal Housing Opportunity" width={283} height={302} sizes="88px" />
          <div>
            <p>
              Lifetime Home Finance is a licensed mortgage lender. Equal Housing Opportunity. Rates and terms subject to
              change without notice. Not a commitment to lend. All loans subject to approval.
            </p>
            <p>{SITE.licensed}, subject to applicable state and program restrictions.</p>
            <p>© 2026 Lifetime Home Finance. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
