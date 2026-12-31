import Icon from "@/components/Icon";
import SectionHead from "@/components/SectionHead";
import HowItWorks from "@/components/HowItWorks";
import ClosingCta from "@/components/ClosingCta";
import { ApplyButton, BookButton } from "@/components/Buttons";
import { SITE, type LoanPageContent } from "@/lib/content";

/** One loan specialty page, built from the same sections and cards as the home page. */
export default function LoanPage({ page }: { page: LoanPageContent }) {
  return (
    <>
      <section className="sec dark loan-top">
        <div className="wrap">
          <p className="eyebrow">Loan Specialties</p>
          <h1>{page.title}</h1>
          <p className="intro">{page.intro}</p>
          <ul className="ticks">{page.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="btns">
            <ApplyButton style="gold">Start My Application</ApplyButton>
            <a className="btn btn-ghost" href={SITE.phoneHref}>Call Salem</a>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead
            label={page.name}
            title="How This Loan Can Help"
            text="Every project is different. Salem compares the options with you and explains each number."
          />
          <ul className="loans">
            {page.cards.map((c) => (
              <li className="loan" key={c.title}>
                <span className="loan-ic"><Icon name={c.icon} big /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec surface">
        <div className="wrap">
          <div className="loan-ready">
            <h2>{page.prepare.title}</h2>
            <p>{page.prepare.text}</p>
            <ul className="ticks">{page.prepare.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <p className="fine">
              {SITE.licensed}. Loan programs, eligibility, and terms vary by state. All loans subject to approval.
            </p>
            <BookButton style="line">Book a FREE Assessment Call</BookButton>
          </div>
        </div>
      </section>
      <HowItWorks />
      <ClosingCta />
    </>
  );
}
