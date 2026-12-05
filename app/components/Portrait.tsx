"use client";
import { useState } from "react";

// Shows /public/portrait.jpg. Until that file exists, a labelled placeholder is shown instead.
export default function Portrait() {
  const [missing, setMissing] = useState(false);
  return (
    <div className="portrait">
      {missing ? (
        <div className="portrait__placeholder">Portrait placeholder</div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/portrait.jpg" alt="Tehreem Gul" onError={() => setMissing(true)} />
      )}
    </div>
  );
}
