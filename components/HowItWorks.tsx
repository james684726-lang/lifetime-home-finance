import SectionHead from "@/components/SectionHead";
import { BookButton } from "@/components/Buttons";
import { STEPS } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section className="sec dark" id="how-it-works">
      <div className="wrap">
        <SectionHead
          label="Three Steps"
          title="How It Works"
          text="Getting a mortgage with Lifetime Home Finance is straightforward, transparent, and stress-free."
        />
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.number}><span className="num">{s.number}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>
          ))}
        </ol>
        <div className="after"><BookButton style="gold">Book a FREE Assessment Call</BookButton></div>
      </div>
    </section>
  );
}
