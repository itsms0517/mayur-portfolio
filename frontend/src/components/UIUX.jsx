import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PROJECTS } from "../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

export const UIUX = () => {
  const navigate = useNavigate();
  const studies = PROJECTS.filter((p) => p.category === "uiux").slice(0, 3);
  const steps = ["Discover", "Research", "User Flow", "Wireframes", "UI Design", "Prototype", "Development"];

  return (
    <section data-testid="uiux" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="06 /">Interface / Experience</SectionLabel>

        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-8">
          <h2 className="font-display uppercase leading-none tracking-tighter text-ink" style={{ fontSize: "clamp(2.2rem,5.5vw,5rem)" }}>
            Interface<br /><span className="text-muted">Experience</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-14">
          {steps.map((s, i) => (
            <span key={s} className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 rounded-full" style={{ border: "1px solid var(--border)", color: "var(--text-2)" }}>
              <span className="text-accent mr-1.5">0{i + 1}</span>{s}
            </span>
          ))}
        </div>

        <div className="space-y-6">
          {studies.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <div
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-4 lg:p-6 rounded-sm cursor-pointer transition-colors duration-500"
                style={{ border: "1px solid var(--border)" }}
                data-cursor="view"
                data-testid={`uiux-study-${p.id}`}
                onClick={() => navigate(`/work/${p.id}`)}
              >
                <div className={`lg:col-span-7 overflow-hidden rounded-sm ${i % 2 === 1 ? "lg:order-2" : ""}`} style={{ border: "1px solid var(--border)" }}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.thumbnail} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="text-xs tracking-[0.2em] uppercase text-accent">{p.categoryLabel}</span>
                  <h3 className="font-display uppercase tracking-tight text-ink mt-3" style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", lineHeight: 1 }}>{p.title}</h3>
                  <p className="text-sm text-muted mt-4 leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {p.tools.map((t) => (
                      <span key={t} className="text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-full" style={{ border: "1px solid var(--border)", color: "var(--text-2)" }}>{t}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm text-ink mt-6 group-hover:text-accent transition-colors">View Case Study <ArrowUpRight size={16} /></span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
