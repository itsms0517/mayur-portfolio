import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PROFILE, STATS } from "../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start;
    const dur = 1400;
    const step = (t) => {
      if (!start) start = t;
      const prog = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      setN(Math.floor(eased * value));
      if (prog < 1) requestAnimationFrame(step);
      else setN(value);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-ink" style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)" }}>
      {String(n).padStart(2, "0")}<span className="text-accent">{suffix}</span>
    </span>
  );
};

export const About = () => (
  <section id="about" data-testid="about" className="relative py-24 md:py-36 border-t" style={{ borderColor: "var(--border)" }}>
    <div className="mx-auto max-w-[1600px] px-6 md:px-12">
      <SectionLabel index="01 /">About</SectionLabel>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="font-display uppercase leading-[0.95] tracking-tight text-ink" style={{ fontSize: "clamp(1.9rem,4.5vw,3.8rem)" }}>
              I create visual experiences that connect{" "}
              <span className="text-muted">ideas</span> with{" "}
              <span className="text-accent">people.</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <Reveal delay={0.1}>
            <p className="text-base lg:text-lg leading-relaxed text-muted">{PROFILE.bio}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-y-5 gap-x-4">
              {[["Role", "Graphic & UI/UX Designer"], ["Location", "India"], ["Focus", "Branding · Digital · UI"], ["Experience", "1+ Year"]].map(([k, v]) => (
                <div key={k}>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-muted mb-1">{k}</div>
                  <div className="text-sm text-ink">{v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            data-testid={`stat-${i}`}
          >
            <Counter value={s.value} suffix={s.suffix} />
            <div className="text-xs tracking-[0.15em] uppercase text-muted mt-3">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
