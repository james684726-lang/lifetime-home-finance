import Icon from "@/components/Icon";
import SectionHead from "@/components/SectionHead";
import { BookButton } from "@/components/Buttons";
import { LOANS, SITE } from "@/lib/content";

export default function LoanPrograms() {
  return (
    <section className="sec" id="loans">
      <div className="wrap">
        <SectionHead
          label="Home Loans"
          title="Home Loans for Every Stage of Life"
          text="Whether you are buying your first home, refinancing, or investing — we can help you look for the right loan program."
        />
        <ul className="loans">
          {LOANS.map((loan) => (
            <li className="loan" id={loan.slug} key={loan.slug}>
              <span className="loan-ic"><Icon name={loan.icon} big /></span>
              <h3>{loan.name}</h3>
              <p>{loan.text}</p>
              <ul className="ticks">{loan.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a
                className="btn btn-line apply"
                href={SITE.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Apply for This Loan: ${loan.name}`}
              >
                Apply for This Loan
              </a>
            </li>
          ))}
        </ul>
        <div className="after">
          <p className="fine">Loan programs, eligibility, and terms vary by state. All loans subject to approval.</p>
          <p className="ask">Not sure which loan is right for you?</p>
          <BookButton style="gold">Book a FREE Assessment Call</BookButton>
        </div>
      </div>
    </section>
  );
}
