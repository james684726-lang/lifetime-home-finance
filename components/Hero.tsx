import Image from "next/image";
import CountUp from "@/components/CountUp";
import HeroVideo from "@/components/HeroVideo";
import { SITE } from "@/lib/content";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Hero() {
  return (
    <section className="h-hero" id="top">
      {/* Shown while the video loads, or if it cannot play */}
      <Image className="h-hero-image" src="/images/hero-coastal.png" alt="" width={1024} height={1024} sizes="100vw" loading="eager" fetchPriority="high" />
      <HeroVideo />
      <div className="h-hero-lines" aria-hidden="true" />
      <div className="h-container">
        <div className="h-hero-content">
          <p className="h-label">Laguna Niguel, CA · Licensed in All 50 States</p>
          <h1>A modern mortgage experience with old-school <span>personal service</span>.</h1>
          <p className="h-sub">
            Work directly with Salem from your first question to final approval. No call centers. No handoffs. Just clear
            guidance, competitive loan options, and a process built around your life.
          </p>
          <div className="h-hero-actions">
            <a className="h-btn h-btn-primary h-btn-glow" href={SITE.applyUrl} {...external}>Start My Application</a>
            <a className="h-btn h-btn-outline" href={SITE.calendlyUrl} {...external}>Book a FREE Assessment Call</a>
          </div>
          <dl className="h-stats">
            <div><dt>Families Helped</dt><dd><CountUp to={500} />+</dd></div>
            <div><dt>Yelp Rating</dt><dd>5.0<span>★</span></dd></div>
            <div><dt>Pre-Approval</dt><dd>24<span>hr</span></dd></div>
            <div><dt>States Licensed</dt><dd>50</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
