import { SITE } from "@/lib/content";

const FACTS = ["5.0★ Yelp Rating", `NMLS #${SITE.nmls}`, SITE.licensed, "Equal Housing Opportunity"];

export default function TrustBar() {
  return (
    <div className="trust">
      <div className="wrap"><ul>{FACTS.map((f) => <li key={f}>{f}</li>)}</ul></div>
    </div>
  );
}
