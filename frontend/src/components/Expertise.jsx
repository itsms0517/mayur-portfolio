import React, { useState } from "react";
import { motion } from "framer-motion";
import { PROCESS, SKILLS, TOOLS, TIMELINE } from "../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

export const Expertise = () => {
  const [hover, setHover] = useState(null);
  return (
    <section id="expertise" data-testid="expertise" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="07 /">Design Process</SectionLabel>

        {/* Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px mb-28" style={{ background: "var(--border)" }}>
          {PROCESS.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 0.06}>
              <div className="p-8 h-full" style={{ background: "var(--bg)" }} data-testid={`process-${s.n}`}>
                <span className="font-display text-accent text-sm">{s.n}</span>
                <h3 className="font-display uppercase tracking-tight text-ink mt-4 text-2xl">{s.title}</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Skills */}
        <SectionLabel index="08 /">Skills</SectionLabel>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-28">
          {SKILLS.map((s, gi) => (
            <Reveal key={s.group} delay={gi * 0.08}>
              <h3 className="font-display uppercase tracking-tight text-ink text-xl mb-6">{s.group}</h3>
              <ul className="space-y-3">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm text-muted border-b pb-3" style={{ borderColor: "var(--border)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />{it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Tools */}
        <SectionLabel index="09 /">Tools</SectionLabel>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px mb-28" style={{ background: "var(--border)" }}>
          {TOOLS.map((t, i) => (
            <div
              key={t.name}
              className="relative p-6 h-40 flex flex-col justify-between overflow-hidden transition-colors duration-300"
              style={{ background: hover === i ? "var(--accent)" : "var(--bg)" }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              data-cursor="click"
              data-testid={`tool-${i}`}
            >
              <span className="text-xs font-display" style={{ color: hover === i ? "#080808" : "var(--text-2)" }}>0{i + 1}</span>
              <div>
                <h3 className="font-display uppercase tracking-tight text-lg" style={{ color: hover === i ? "#080808" : "var(--text)" }}>{t.name}</h3>
                <motion.div initial={false} animate={{ height: hover === i ? "auto" : 0, opacity: hover === i ? 1 : 0 }} className="overflow-hidden">
                  <div className="flex flex-wrap gap-x-3 pt-2">
                    {t.specs.map((sp) => (
                      <span key={sp} className="text-[10px] uppercase tracking-[0.1em]" style={{ color: "#080808" }}>{sp}</span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <SectionLabel index="10 /">Experience</SectionLabel>
        <div className="relative pl-6 md:pl-10">
          <span className="absolute left-0 top-2 bottom-2 w-px" style={{ background: "var(--border)" }} />
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.08}>
              <div className="relative mb-14 last:mb-0">
                <span className="absolute -left-6 md:-left-10 top-2 w-3 h-3 rounded-full bg-accent -translate-x-1/2" />
                <span className="font-display text-ink" style={{ fontSize: "clamp(2rem,5vw,4rem)" }}>{t.year}</span>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
                  {t.items.map((it) => (
                    <span key={it} className="text-sm text-muted">{it}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
