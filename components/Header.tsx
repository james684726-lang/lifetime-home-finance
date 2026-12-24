"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { NAV, SITE, TOP_NAV } from "@/lib/content";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // See-through only at the top of the home page, over the video
  const clear = pathname === "/" && !scrolled && !open;

  return (
    <header className={clear ? "h-header is-clear" : "h-header"}>
      <div className="h-topbar">
        <div className="h-container h-topbar-inner">
          <span className="h-license"><Icon name="shield" />NMLS #{SITE.nmls} · Licensed in all 50 states</span>
          <div className="h-topbar-right">
            <a href={SITE.phoneHref}><Icon name="phone" />{SITE.phone}</a>
            <a href={SITE.calendlyUrl} {...external}><Icon name="cal" />Book a Call</a>
          </div>
        </div>
      </div>
      <div className="h-container">
        <div className="h-bar">
          <Link className="h-logo" href="/#top" aria-label="Lifetime Home Finance home">
            <Image src="/images/logo.png" alt="" width={500} height={500} sizes="96px" loading="eager" />
          </Link>
          <nav className="h-nav" aria-label="Main">
            {TOP_NAV.map((n) => <Link key={n.id} href={`/#${n.id}`}>{n.label}</Link>)}
          </nav>
          <div className="h-actions">
            <a className="h-phone" href={SITE.phoneHref}><Icon name="phone" />{SITE.phone}</a>
            <a className="h-btn h-btn-primary h-btn-sm" href={SITE.applyUrl} {...external}>Start My Application</a>
          </div>
          <button
            ref={toggle}
            className="h-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <div className="h-mobile" id="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n) => <Link key={n.id} href={`/#${n.id}`} onClick={() => setOpen(false)}>{n.label}</Link>)}
        </nav>
        <div className="h-mobile-cta">
          <a className="h-btn h-btn-primary" href={SITE.applyUrl} {...external}>Start My Application</a>
          <a className="h-btn h-btn-outline" href={SITE.calendlyUrl} {...external}>Book a FREE Assessment Call</a>
        </div>
      </div>
    </header>
  );
}
