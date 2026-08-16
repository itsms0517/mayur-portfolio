import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE, IMAGES } from "../data/portfolio";
import { MagneticButton } from "./MagneticButton";

const LINE = {
  hidden: { y: "110%" },
  show: (i) => ({ y: "0%", transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
};

const Line = ({ children, i, accent }) => (
  <span className="block overflow-hidden">
    <motion.span variants={LINE} custom={i} initial="hidden" animate="show" className={`block ${accent ? "text-accent" : "text-ink"}`}>
      {children}
    </motion.span>
  </span>
);

export const Hero = ({ onNav }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const wrapRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setMouse({ x: (e.clientX - cx) / cx, y: (e.clientY - cy) / cy });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const p = (depth) => ({
    transform: `translate(${mouse.x * depth}px, ${mouse.y * depth}px)`,
  });

  return (
    <section id="hero" data-testid="hero" className="relative min-h-screen flex items-end pt-32 pb-16 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-[0.35] pointer-events-none" />

      <div className="relative mx-auto max-w-[1600px] w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        {/* Left: Type */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs tracking-[0.25em] uppercase text-muted">{PROFILE.availability}</span>
          </motion.div>

          <h1 className="font-display uppercase leading-[0.85] tracking-tighter" style={{ fontSize: "clamp(3rem,9vw,9rem)" }}>
            <Line i={0}>I Design</Line>
            <Line i={1}>Ideas Into</Line>
            <Line i={2} accent>Visuals.</Line>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex flex-col md:flex-row md:items-end gap-8 md:gap-16"
          >
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {PROFILE.roles.map((r) => (
                <span key={r} className="text-xs tracking-[0.2em] uppercase text-muted">{r}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <MagneticButton testId="hero-view-work" onClick={() => onNav("work")}>View My Work</MagneticButton>
              <MagneticButton testId="hero-contact" variant="outline" onClick={() => onNav("contact")}>Contact Me</MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Right: Visual composition */}
        <div ref={wrapRef} className="lg:col-span-5 relative h-[340px] sm:h-[440px] lg:h-[560px]">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute right-0 top-0 w-[72%] h-[72%] overflow-hidden rounded-sm"
            style={{ ...p(-18), border: "1px solid var(--border)" }}
            data-cursor="view"
          >
            <img src="/Images/My.png" alt="Mayur portrait" loading="eager" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="absolute left-0 bottom-0 w-[52%] h-[46%] overflow-hidden rounded-sm shadow-2xl"
            style={{ ...p(28), border: "1px solid var(--border)" }}
            data-cursor="view"
          >
            <img src="/Images/unnamed.png" alt="UI screen" loading="lazy" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: -8 }}
            animate={{ opacity: 1, rotate: -6 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="absolute left-[8%] top-[6%] w-[34%] h-[30%] overflow-hidden rounded-sm"
            style={{ ...p(40), border: "1px solid var(--border)" }}
            data-cursor="view"
          >
            <img src={IMAGES.posterBox} alt="Poster card" loading="lazy" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute right-[6%] bottom-[8%] px-4 py-3 rounded-sm backdrop-blur-xl"
            style={{ ...p(50), background: "color-mix(in srgb, var(--bg) 55%, transparent)", border: "1px solid var(--border)" }}
          >
            <div className="font-display text-accent text-lg leading-none">20+</div>
            <div className="text-[10px] tracking-[0.15em] uppercase text-muted mt-1">Projects</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
