import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Magnetic pill button
export const MagneticButton = ({ children, onClick, variant = "solid", href, testId, arrow = true }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm tracking-wide font-medium transition-colors duration-300";
  const styles =
    variant === "solid"
      ? { background: "var(--accent)", color: "#080808" }
      : { border: "1px solid var(--border)", color: "var(--text)" };

  const inner = (
    <>
      <span className="uppercase">{children}</span>
      {arrow && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );

  const Comp = href ? "a" : "button";
  const extra = href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : { onClick };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block"
      style={{ willChange: "transform" }}
    >
      <motion.div ref={ref} style={{ transition: "transform 0.25s ease-out" }}>
        <Comp data-testid={testId} data-cursor="click" className={base} style={styles} {...extra}>
          {inner}
        </Comp>
      </motion.div>
    </div>
  );
};
