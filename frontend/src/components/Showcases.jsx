import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PROJECTS, GRAPHIC_CATEGORIES, BRANDING_BLOCKS, BRAND_COLORS, IMAGES } from "../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

// ---------- GRAPHIC DESIGN (masonry) ----------
export const GraphicDesign = () => {
  const navigate = useNavigate();
  const items = PROJECTS.filter((p) => ["graphic", "posters", "branding"].includes(p.category)).slice(0, 6);
  return (
    <section data-testid="graphic-design" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="03 /">Graphic Design</SectionLabel>
        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-12">
          {GRAPHIC_CATEGORIES.map((c) => (
            <span key={c} className="text-xs tracking-[0.15em] uppercase text-muted">{c}</span>
          ))}
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.05} className="mb-6 break-inside-avoid">
              <div
                className="group relative overflow-hidden rounded-sm cursor-pointer"
                style={{ border: "1px solid var(--border)", aspectRatio: i % 2 === 0 ? "3/4" : "1/1" }}
                data-cursor="view"
                data-testid={`graphic-item-${p.id}`}
                onClick={() => navigate(`/work/${p.id}`)}
              >
                <img src={p.thumbnail} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.8), transparent 55%)" }}>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-accent">{p.categoryLabel}</span>
                  <span className="font-display uppercase text-white text-lg leading-tight">{p.title}</span>
                  <span className="text-xs text-white/70 mt-1 flex items-center gap-1">View Project <ArrowUpRight size={12} /></span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- BRANDING ----------
export const Branding = () => (
  <section data-testid="branding" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)" }}>
    <div className="mx-auto max-w-[1600px] px-6 md:px-12">
      <SectionLabel index="04 /">Branding</SectionLabel>
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-14">
        <h2 className="font-display uppercase leading-none tracking-tighter text-ink" style={{ fontSize: "clamp(2.2rem,5vw,4.5rem)" }}>
          Brand<br />Systems
        </h2>
        <p className="text-sm text-muted max-w-xs">Cohesive identities — from logo systems to full application across every touchpoint.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {BRANDING_BLOCKS.map((b, i) => (
          <Reveal key={b.label} delay={i * 0.06} className={i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-4"}>
            <div className="group relative overflow-hidden rounded-sm" style={{ border: "1px solid var(--border)", aspectRatio: i === 0 ? "16/10" : "4/3" }} data-cursor="view">
              <img src={b.image} alt={b.label} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full backdrop-blur-md" style={{ background: "color-mix(in srgb, var(--bg) 50%, transparent)", color: "var(--text)", border: "1px solid var(--border)" }}>{b.label}</span>
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="h-full rounded-sm p-6 flex flex-col justify-between" style={{ border: "1px solid var(--border)" }}>
            <span className="text-[10px] tracking-[0.2em] uppercase text-muted">Color System</span>
            <div className="flex flex-col gap-2 mt-6">
              {BRAND_COLORS.map((c) => (
                <div key={c} className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-sm" style={{ background: c, border: "1px solid var(--border)" }} />
                  <span className="text-xs text-muted font-display">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

// ---------- SOCIAL MEDIA (horizontal drag) ----------
export const SocialMedia = () => {
  const track = useRef(null);
  const items = [IMAGES.social1, IMAGES.social2, IMAGES.social3, IMAGES.social4, IMAGES.posterMake, IMAGES.posterBox];
  const labels = ["Instagram Post", "Story Set", "Reel Cover", "Promo Creative", "Campaign", "Launch Set"];
  return (
    <section data-testid="social-media" className="relative py-24 md:py-36 border-t overflow-hidden" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 mb-12">
        <SectionLabel index="05 /">Social / Digital Campaigns</SectionLabel>
        <p className="text-sm text-muted">Drag to explore — posts, stories, reel covers and promotional creatives.</p>
      </div>
      <motion.div ref={track} className="flex gap-6 pl-6 md:pl-12 cursor-grab active:cursor-grabbing hide-scrollbar" drag="x" dragConstraints={{ left: -1600, right: 0 }} dragElastic={0.08}>
        {items.map((src, i) => (
          <div key={i} className="shrink-0 w-[74vw] sm:w-[42vw] lg:w-[26vw]" data-testid={`social-item-${i}`}>
            <div className="group relative overflow-hidden rounded-sm aspect-[4/5] pointer-events-none" style={{ border: "1px solid var(--border)" }}>
              <img src={src} alt={labels[i]} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" draggable={false} />
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-xs uppercase tracking-[0.15em] text-ink font-display">{labels[i]}</span>
              <span className="text-xs text-muted">0{i + 1}</span>
            </div>
          </div>
        ))}
        <div className="shrink-0 w-6" />
      </motion.div>
    </section>
  );
};
