"use client";
import { useState } from "react";

// Shows an image from /public. Until the file exists, a labelled placeholder is shown instead.
export default function Portrait({
  src = "/portrait.jpg", label = "Portrait placeholder", className = "portrait",
}: { src?: string; label?: string; className?: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={className}>
      {missing ? (
        <div className="portrait__placeholder">{label}</div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Tehreem Gul" onError={() => setMissing(true)} />
      )}
    </div>
  );
}
