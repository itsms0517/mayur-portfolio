import React from "react";
import { motion } from "framer-motion";

// Scroll reveal wrapper
export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

// Section heading with numbered label
export const SectionLabel = ({ index, children }) => (
  <div className="flex items-center gap-4 mb-8">
    <span className="text-xs tracking-[0.25em] text-accent font-display">{index}</span>
    <span className="text-xs tracking-[0.25em] uppercase text-muted">{children}</span>
    <span className="h-px flex-1" style={{ background: "var(--border)" }} />
  </div>
);
