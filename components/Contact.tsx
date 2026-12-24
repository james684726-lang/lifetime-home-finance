import Icon from "@/components/Icon";
import { BookButton } from "@/components/Buttons";
import { SITE } from "@/lib/content";

export default function Contact() {
  return (
    <section className="sec band" id="contact">
      <div className="wrap contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Get in Touch</h2>
          <p>A dedicated loan officer will respond within one business hour. No pressure, no obligation.</p>
          <dl className="ways">
            <div><dt><span><Icon name="phone" /></span>Phone</dt><dd><a href={SITE.phoneHref}>{SITE.phone}</a></dd></div>
            <div><dt><span><Icon name="mail" /></span>Email</dt><dd><a href={SITE.emailHref}>{SITE.email}</a></dd></div>
            <div>
              <dt><span><Icon name="pin" /></span>Service Area</dt>
              <dd>Licensed in All 50 States<small>Loan programs and eligibility vary by state.</small></dd>
            </div>
          </dl>
          <div className="btns">
            <a className="btn btn-gold" href={SITE.phoneHref}>Call Salem</a>
            <a className="btn btn-ghost" href={SITE.emailHref}>Send Email</a>
            <BookButton style="ghost">Book a Consultation</BookButton>
          </div>
        </div>
        <div className="book">
          <div className="book-h">
            <h3>Schedule a free 30-min call</h3>
            <p>
              Pick a day and time below. If the calendar does not appear,{" "}
              <a href={SITE.calendlyUrl} target="_blank" rel="noopener noreferrer">open it on Calendly</a>.
            </p>
          </div>
          <iframe
            src={`${SITE.calendlyUrl}?embed_domain=lifetimehomefinance.com&embed_type=Inline`}
            title="Book a free 30-minute call with Salem on Calendly"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
