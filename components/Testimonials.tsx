"use client";

import { useRef } from "react";
import Icon from "@/components/Icon";
import SectionHead from "@/components/SectionHead";
import { REVIEWS } from "@/lib/content";

export default function Testimonials() {
  const list = useRef<HTMLUListElement>(null);

  // Moves one card. At either end it goes round to the other side.
  const move = (direction: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const card = (el.firstElementChild as HTMLElement).offsetWidth + 24;
    let left = el.scrollLeft + direction * card;
    if (direction === 1 && el.scrollLeft >= max - 4) left = 0;
    if (direction === -1 && el.scrollLeft <= 4) left = max;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section className="sec surface" id="testimonials">
      <div className="wrap">
        <SectionHead
          label="Client Reviews"
          title="What Our Clients Say"
          text="Real stories from real families who achieved their homeownership goals with Lifetime Home Finance."
        />
        <ul className="revs" ref={list} tabIndex={0} aria-label="Client reviews">
          {REVIEWS.map((r) => (
            <li key={r.name}>
              <figure>
                <span className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote><p className="hl">“{r.highlight}”</p><p>{r.text}</p></blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">{r.name[0]}</span>
                  <span><strong>{r.name}</strong>{r.place}<br />{r.loan}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="rev-nav">
          <button type="button" aria-label="Previous review" onClick={() => move(-1)}><Icon name="left" /></button>
          <button type="button" aria-label="Next review" onClick={() => move(1)}><Icon name="right" /></button>
        </div>
      </div>
    </section>
  );
}
