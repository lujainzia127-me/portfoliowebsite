export default function Home() {
  return (
    <>
      <nav className="nav">
        <span className="wordmark">TEHREEM GUL</span>
        <a className="btn" href="#contact">Let&rsquo;s talk</a>
      </nav>
      <main>
        <section className="hero" id="home">
          <div>
            <h1>TEHREEM<br />GUL</h1>
            <p>Beyond definitions. Beyond expectations. Beyond ordinary.</p>
            <a className="btn" href="#contact">Start a project</a>
          </div>
        </section>
        <section id="contact" style={{ minHeight: "40vh", padding: "80px 24px", textAlign: "center", color: "var(--muted)" }}>
          Contact section coming on Day 5.
        </section>
      </main>
    </>
  );
}
