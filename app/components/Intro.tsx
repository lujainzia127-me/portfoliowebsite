"use client";
import { useEffect, useState } from "react";

// One-time welcome screen on page load. Skipped when the visitor prefers reduced motion.
export default function Intro() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      return;
    }
    const leave = setTimeout(() => setPhase("leave"), 2200);
    const gone = setTimeout(() => setPhase("gone"), 3200);
    return () => { clearTimeout(leave); clearTimeout(gone); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`intro ${phase === "leave" ? "intro--leave" : ""}`} aria-hidden="true">
      <p className="intro__text">Welcome to my portfolio</p>
    </div>
  );
}
