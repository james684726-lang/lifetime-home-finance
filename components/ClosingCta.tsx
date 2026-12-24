import { ApplyButton, BookButton } from "@/components/Buttons";

export default function ClosingCta() {
  return (
    <section className="closing" aria-labelledby="closing-h">
      <div className="wrap closing-in">
        <h2 id="closing-h">Your Home Loan Main Person Is One Call Away</h2>
        <p>
          Whether you are buying, refinancing, or just trying to understand your options, Salem will walk you through the
          numbers and help you take the next right step.
        </p>
        <div className="btns">
          <ApplyButton style="gold">Start My Application</ApplyButton>
          <BookButton style="line">Book a FREE Assessment Call</BookButton>
        </div>
      </div>
    </section>
  );
}
