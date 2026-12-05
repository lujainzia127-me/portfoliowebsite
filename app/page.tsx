import Intro from "./components/Intro";
import Portrait from "./components/Portrait";
import About from "./components/About";
import Services from "./components/Services";

export default function Home() {
  return (
    <>
      <Intro />
      <nav className="nav">
        <a className="wordmark" href="#home">TEHREEM GUL</a>
        <div className="nav__links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#reviews">Reviews</a>
        </div>
        <a className="btn" href="#contact">Let&rsquo;s talk</a>
      </nav>
      <main>
        <section className="hero" id="home">
          <Portrait />
          <div className="hero__copy">
            <h1>TEHREEM<br />GUL</h1>
            <p>Beyond definitions. Beyond expectations. Beyond ordinary.</p>
            <a className="btn" href="#contact">Start a project</a>
          </div>
        </section>
        <About />
        <Services />
        <section id="work" className="section soon">Portfolio coming on Day 4.</section>
        <section id="contact" className="section soon">Contact section coming on Day 5.</section>
      </main>
    </>
  );
}
