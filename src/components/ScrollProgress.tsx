"use client";

import { useEffect, useState } from "react";

const BAR_GRADIENT =
  "linear-gradient(90deg, #8b5cf6 0%, #d946ef 45%, #f472b6 70%, #fbbf24 100%)";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? root.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1.5 bg-white/10">
      <div
        className="h-full"
        style={{
          width: `${Math.max(progress * 100, 2)}%`,
          background: BAR_GRADIENT,
          boxShadow: "0 0 14px rgba(217, 70, 239, 0.7)",
        }}
      />
    </div>
  );
}
