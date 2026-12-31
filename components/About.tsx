import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/Buttons";
import { SITE, SPECIALTIES } from "@/lib/content";

const CREDENTIALS = [
  `NMLS #${SITE.nmls}`,
  "MSc, CSU Northridge",
  "Laguna Niguel, California",
  "Serving all 50 states, subject to state-specific program availability",
];

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap about">
        <div className="photo">
          <Image src="/images/salem-portrait.jpg" alt="Salem Aljawad, Senior Loan Officer and Founder of Lifetime Home Finance" width={512} height={512} sizes="(max-width: 479px) 80vw, 400px" />
          <div className="badge"><b>5.0★</b><span>Yelp Rating<br />500+ Families Helped</span></div>
        </div>
        <div className="about-text">
          <p className="eyebrow">About Salem</p>
          <h2>Meet Salem Aljawad</h2>
          <p className="role">Senior Loan Officer &amp; Founder</p>
          <p>
            Salem is a mortgage loan officer based in Laguna Niguel, California, with more than 30 years of experience
            across every corner of the real estate industry — from negotiations and deal structuring to financing and
            business planning. He founded Lifetime Home Finance to give families a direct, personal alternative to
            impersonal call-center lending.
          </p>
          <p>
            He holds a Master of Science in Industrial Engineering and Management from California State University,
            Northridge, and brings an analytical, detail-driven approach to every loan. Whether you are a first-time
            buyer, refinancing, or investing, Salem stays with you personally from your first question to final signature.
          </p>
          <ul className="ticks">{CREDENTIALS.map((c) => <li key={c}>{c}</li>)}</ul>
          <h3>Loan Specialties</h3>
          <ul className="pills">
            {SPECIALTIES.map((s) => (
              <li key={s.name}>{s.href ? <Link href={s.href}>{s.name}</Link> : <span>{s.name}</span>}</li>
            ))}
          </ul>
          <div className="btns">
            <BookButton style="gold">Book a FREE Assessment Call</BookButton>
            <a className="btn btn-line" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">View LinkedIn Profile</a>
          </div>
        </div>
      </div>
    </section>
  );
}
