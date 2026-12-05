import Portrait from "./Portrait";
import Reveal from "./Reveal";
import { aboutText, highlights } from "../data/content";

export default function About() {
  return (
    <section className="section about" id="about">
      <Reveal>
        <Portrait src="/about.jpg" label="About photo placeholder" className="about__photo" />
      </Reveal>
      <div className="about__copy">
        <Reveal><p className="eyebrow">About</p></Reveal>
        <Reveal delay={100}><h2>Creative thinking, built with technology.</h2></Reveal>
        {aboutText.map((t, i) => (
          <Reveal key={i} delay={200 + i * 100}><p className="about__text">{t}</p></Reveal>
        ))}
        <Reveal delay={450}>
          <ul className="stats">
            {highlights.map((h, i) => (
              <li key={i}><strong>{h.value}</strong><span>{h.label}</span></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
