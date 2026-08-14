import React from "react";
import { motion } from "framer-motion";
import { PLAYGROUND, PROFILE, IMAGES } from "../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

export const Playground = () => (
  <section data-testid="playground" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)" }}>
    <div className="mx-auto max-w-[1600px] px-6 md:px-12">
      <SectionLabel index="11 /">Playground</SectionLabel>
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-14">
        <h2 className="font-display uppercase leading-none tracking-tighter text-ink" style={{ fontSize: "clamp(2.5rem,7vw,6rem)" }}>
          Playground
        </h2>
        <p className="text-sm tracking-[0.15em] uppercase text-muted">Not client work.<br /><span className="text-accent">Just creativity.</span></p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {PLAYGROUND.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.05}>
            <div
              className="group relative overflow-hidden rounded-sm"
              style={{ border: "1px solid var(--border)", aspectRatio: i % 5 === 0 ? "1/1.3" : "1/1" }}
              data-cursor="view"
              data-testid={`playground-${i}`}
            >
              <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.75), transparent 60%)" }}>
                <span className="font-display uppercase text-white text-sm md:text-base">{p.title}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const Personal = () => (
  <section data-testid="personal" className="relative py-24 md:py-36 border-t overflow-hidden" style={{ borderColor: "var(--border)" }}>
    <div className="mx-auto max-w-[1600px] px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <Reveal className="lg:col-span-5">
        <div className="relative overflow-hidden rounded-sm aspect-[4/5]" style={{ border: "1px solid var(--border)" }} data-cursor="view">
          <img src={IMAGES.portrait} alt="Mayur" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </Reveal>
      <div className="lg:col-span-7">
        <Reveal>
          <h2 className="font-display uppercase leading-[0.9] tracking-tighter" style={{ fontSize: "clamp(2.6rem,7vw,6.5rem)" }}>
            <span className="text-ink">Design.</span><br />
            <span className="text-muted">Create.</span><br />
            <span className="text-ink">Explore.</span><br />
            <span className="text-accent">Repeat.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-10">
            {[PROFILE.location, "Graphic Designer", "UI/UX Designer", "Visual Creative"].map((t) => (
              <span key={t} className="text-xs tracking-[0.15em] uppercase text-muted">{t}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
