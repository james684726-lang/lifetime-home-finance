import SectionHead from "@/components/SectionHead";
import { BookButton } from "@/components/Buttons";
import { FAQS } from "@/lib/content";

export default function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap">
        <SectionHead
          label="FAQ"
          title="Common Questions"
          text="Straight answers about credit, income, down payments, and how approval works."
        />
        <div className="qa">
          {FAQS.map((f) => (
            <details key={f.question}>
              <summary><h3>{f.question}</h3><span className="pm" aria-hidden="true" /></summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="after">
          <p className="ask">Have a different question?</p>
          <BookButton style="gold">Book a FREE Assessment Call</BookButton>
        </div>
      </div>
    </section>
  );
}
