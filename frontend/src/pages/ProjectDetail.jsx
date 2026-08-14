import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS, BRAND_COLORS } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
import { MagneticButton } from "../components/MagneticButton";

const Row = ({ label, value }) => (
  <div className="border-t py-5" style={{ borderColor: "var(--border)" }}>
    <div className="text-[10px] tracking-[0.2em] uppercase text-muted mb-2">{label}</div>
    <div className="text-sm text-ink">{value}</div>
  </div>
);

const Block = ({ n, title, children }) => (
  <Reveal className="border-t py-14" >
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-3">
        <span className="font-display text-accent text-sm">{n}</span>
        <h3 className="font-display uppercase tracking-tight text-ink text-xl mt-2">{title}</h3>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </div>
  </Reveal>
);

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const idx = PROJECTS.findIndex((p) => String(p.id) === String(id));
  const p = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!p) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <p className="text-muted">Project not found.</p>
        <MagneticButton testId="pd-home" onClick={() => navigate("/")}>Back Home</MagneticButton>
      </div>
    );
  }

  return (
    <div className="grain relative min-h-screen" data-testid="project-detail">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 pt-28 pb-24">
        <Link to="/" data-testid="back-to-work" data-cursor="click" className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-muted hover:text-accent transition-colors mb-16">
          <ArrowLeft size={15} /> Back To Work
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="font-display uppercase leading-[0.9] tracking-tighter text-ink" style={{ fontSize: "clamp(2.5rem,8vw,7rem)" }}>
            {p.title}
          </motion.h1>
          <div className="flex gap-4 text-xs tracking-[0.15em] uppercase text-muted">
            <span className="text-accent">{p.categoryLabel}</span>
            <span>/</span>
            <span>{p.year}</span>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="overflow-hidden rounded-sm mb-16" style={{ border: "1px solid var(--border)" }}>
          <img src={p.heroImage} alt={p.title} className="w-full aspect-[16/9] object-cover" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-8">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display uppercase tracking-tight text-ink text-2xl md:text-3xl leading-tight">About The Project</h2>
              <p className="text-base lg:text-lg text-muted leading-relaxed mt-6">{p.description}</p>
              <p className="text-base text-muted leading-relaxed mt-4"><span className="text-ink">Objective — </span>{p.objective}</p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Row label="Role" value={p.role} />
            <Row label="Duration" value={p.duration} />
            <Row label="Tools" value={p.tools.join(", ")} />
            <Row label="Tags" value={p.tags.join(" · ")} />
          </div>
        </div>

        <Block n="01" title="Design Process">
          <p className="text-base text-muted leading-relaxed">From discovery and research through ideation, design and delivery — every decision was grounded in the project goals and refined through iteration.</p>
          {p.steps && (
            <div className="flex flex-wrap gap-2 mt-6">
              {p.steps.map((s, i) => (
                <span key={s} className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 rounded-full" style={{ border: "1px solid var(--border)", color: "var(--text-2)" }}>
                  <span className="text-accent mr-1.5">0{i + 1}</span>{s}
                </span>
              ))}
            </div>
          )}
        </Block>

        <Block n="02" title="Visual Direction & Color">
          <p className="text-base text-muted leading-relaxed mb-6">A confident, cohesive visual direction anchored the identity — balancing contrast, whitespace and a deliberate colour palette.</p>
          <div className="flex flex-wrap gap-4">
            {BRAND_COLORS.map((c) => (
              <div key={c} className="flex flex-col gap-2">
                <span className="w-16 h-16 rounded-sm" style={{ background: c, border: "1px solid var(--border)" }} />
                <span className="text-[10px] text-muted font-display">{c}</span>
              </div>
            ))}
          </div>
        </Block>

        <Block n="03" title="Design Explorations & Gallery">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {p.galleryImages.map((img, i) => (
              <div key={i} className={`overflow-hidden rounded-sm ${i === 0 ? "md:col-span-2" : ""}`} style={{ border: "1px solid var(--border)" }}>
                <img src={img} alt={`${p.title} ${i + 1}`} loading="lazy" className="w-full aspect-[16/10] object-cover" />
              </div>
            ))}
          </div>
        </Block>

        <Block n="04" title="Result / Outcome">
          <p className="text-base lg:text-lg text-muted leading-relaxed">{p.outcome}</p>
        </Block>

        <div className="border-t pt-14 mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6" style={{ borderColor: "var(--border)" }}>
          <span className="text-xs tracking-[0.2em] uppercase text-muted">Next Project</span>
          <button data-testid="next-project" data-cursor="view" onClick={() => navigate(`/work/${next.id}`)} className="group flex items-center gap-5">
            <span className="font-display uppercase tracking-tight text-ink text-3xl md:text-5xl group-hover:text-accent transition-colors">{next.title}</span>
            <span className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--accent)" }}><ArrowRight size={20} color="#080808" /></span>
          </button>
        </div>
      </div>
    </div>
  );
}
