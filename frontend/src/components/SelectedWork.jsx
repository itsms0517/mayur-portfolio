import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PROJECTS, FILTERS } from "../data/portfolio";
import { SectionLabel } from "./Reveal";

const spanClass = {
  full: "md:col-span-12",
  wide: "md:col-span-8",
  tall: "md:col-span-4",
};
const aspectClass = {
  full: "aspect-[16/8]",
  wide: "aspect-[16/10]",
  tall: "aspect-[3/4]",
};

const Card = ({ p, onOpen }) => (
  <motion.article
    layout
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    className={`group cursor-pointer col-span-1 ${spanClass[p.span] || "md:col-span-6"}`}
    data-cursor="view"
    data-testid={`project-card-${p.id}`}
    onClick={() => onOpen(p.id)}
  >
    <div className={`relative overflow-hidden rounded-sm ${aspectClass[p.span] || "aspect-[4/3]"}`} style={{ border: "1px solid var(--border)" }}>
      <img
        src={p.thumbnail}
        alt={p.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.72), transparent 60%)" }} />
      <div className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500" style={{ background: "var(--accent)" }}>
        <ArrowUpRight size={18} color="#080808" />
      </div>
    </div>
    <div className="flex items-start justify-between gap-4 mt-4">
      <div className="flex gap-4 items-baseline">
        <span className="font-display text-xs text-accent">{String(p.id).padStart(2, "0")}</span>
        <div>
          <h3 className="font-display uppercase tracking-tight text-ink text-lg md:text-xl transition-transform duration-300 group-hover:translate-x-1">{p.title}</h3>
          <span className="text-xs tracking-[0.15em] uppercase text-muted">{p.categoryLabel}</span>
        </div>
      </div>
      <span className="text-xs text-muted font-display">{p.year}</span>
    </div>
  </motion.article>
);

export const SelectedWork = () => {
  const [active, setActive] = useState("all");
  const navigate = useNavigate();
  const filtered = useMemo(
    () => (active === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section id="work" data-testid="selected-work" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="02 /">Selected Work</SectionLabel>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <h2 className="font-display uppercase leading-none tracking-tighter text-ink" style={{ fontSize: "clamp(2.5rem,6vw,5.5rem)" }}>
            Selected<br />Work
          </h2>
          <p className="text-sm lg:text-base text-muted max-w-sm lg:text-right">
            A collection of visual identities, campaigns, interfaces and creative experiments.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 mb-12" data-testid="project-filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              data-testid={`filter-${f.id}`}
              data-cursor="click"
              onClick={() => setActive(f.id)}
              className="relative text-xs md:text-sm tracking-[0.12em] uppercase transition-colors pb-1"
              style={{ color: active === f.id ? "var(--text)" : "var(--text-2)" }}
            >
              {f.label}
              {active === f.id && <motion.span layoutId="filter-underline" className="absolute left-0 right-0 -bottom-0.5 h-px" style={{ background: "var(--accent)" }} />}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <Card key={p.id} p={p} onOpen={(id) => navigate(`/work/${id}`)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
