import React from "react";

const WORDS = ["Graphic Design", "UI/UX", "Branding", "Visual Design", "Creative Direction", "Motion"];

export const Marquee = () => (
  <div
    data-testid="marquee"
    className="relative overflow-hidden border-y py-6 md:py-9"
    style={{ borderColor: "var(--border)" }}
  >
    <div className="flex whitespace-nowrap animate-marquee will-change-transform">
      {[0, 1].map((r) => (
        <div key={r} className="flex items-center" aria-hidden={r === 1}>
          {WORDS.map((w, i) => (
            <span key={i} className="flex items-center">
              <span className="font-display uppercase tracking-tight text-ink px-6" style={{ fontSize: "clamp(1.6rem,4vw,3.4rem)" }}>
                {w}
              </span>
              <span className="text-accent text-2xl md:text-4xl">•</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
