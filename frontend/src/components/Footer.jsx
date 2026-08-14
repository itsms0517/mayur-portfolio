import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export const Footer = ({ onTop }) => (
  <footer data-testid="footer" className="relative border-t" style={{ borderColor: "var(--border)" }}>
    <div className="mx-auto max-w-[1600px] px-6 md:px-12 py-16">
      <div className="flex flex-col lg:flex-row justify-between gap-12">
        <div>
          <span className="font-display text-4xl md:text-6xl tracking-tight text-ink">MAYUR<span className="text-accent">.</span></span>
          <p className="text-xs tracking-[0.2em] uppercase text-muted mt-4">Graphic Designer / UI/UX Designer</p>
        </div>
        <div className="flex gap-10">
          {[["Instagram", PROFILE.socials.instagram], ["LinkedIn", PROFILE.socials.linkedin], ["Behance", PROFILE.socials.behance], ["GitHub", PROFILE.socials.github]].map(([l, h]) => (
            <a key={l} href={h} target="_blank" rel="noopener noreferrer" data-testid={`footer-${l.toLowerCase()}`} data-cursor="click" className="text-sm text-muted hover:text-accent transition-colors">{l}</a>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-16 pt-8 border-t" style={{ borderColor: "var(--border)" }}>
        <span className="text-xs text-muted">© 2026 {PROFILE.name}. All rights reserved.</span>
        <button data-testid="back-to-top" data-cursor="click" onClick={onTop} className="group inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-ink">
          Back To Top
          <span className="w-8 h-8 rounded-full border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors" style={{ borderColor: "var(--border)" }}>
            <ArrowUp size={14} className="group-hover:text-black transition-colors" />
          </span>
        </button>
      </div>
    </div>
  </footer>
);
