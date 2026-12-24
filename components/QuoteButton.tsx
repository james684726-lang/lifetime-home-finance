import Link from "next/link";
import Icon from "@/components/Icon";

/** Floating button. Opens the contact section, where phone, email and booking all work. */
export default function QuoteButton() {
  return <Link className="h-quote" href="/#contact"><Icon name="wrench" /><span>Request a Quote</span></Link>;
}
