"use client";
import { useRef } from "react";
import Reveal from "./Reveal";
import { services } from "../data/content";

export default function Services() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, x: 0, left: 0 });

  const scrollByCard = (dir: number) =>
    track.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  // Touch screens swipe natively. This adds click-and-drag for a mouse.
  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { active: true, x: e.clientX, left: track.current.scrollLeft };
    track.current.classList.add("dragging");
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current.active || !track.current) return;
    track.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const up = () => {
    drag.current.active = false;
    track.current?.classList.remove("dragging");
  };

  return (
    <section className="section" id="services">
      <Reveal>
        <div className="services__head">
          <div>
            <p className="eyebrow">Services</p>
            <h2>What I can do for you.</h2>
          </div>
          <div className="arrows">
            <button aria-label="Previous service" onClick={() => scrollByCard(-1)}>&larr;</button>
            <button aria-label="Next service" onClick={() => scrollByCard(1)}>&rarr;</button>
          </div>
        </div>
      </Reveal>
      <div className="track" ref={track} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
        {services.map((s, i) => (
          <article className="card" key={s.title}>
            <span className="card__num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
