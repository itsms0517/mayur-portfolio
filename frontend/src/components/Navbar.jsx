import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

export const Navbar = ({ onNav }) => {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    onNav(id);
  };

  return (
    <>
      <motion.header
        data-testid="navbar"
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled ? "color-mix(in srgb, var(--bg) 70%, transparent)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          paddingTop: scrolled ? 12 : 22,
          paddingBottom: scrolled ? 12 : 22,
          transition: "padding 0.35s ease, background 0.35s ease, border-color 0.35s ease",
        }}
      >
        <nav className="mx-auto max-w-[1600px] px-6 md:px-12 flex items-center justify-between">
          <button
            data-testid="nav-logo"
            data-cursor="click"
            onClick={() => go("hero")}
            className="font-display tracking-tight text-ink"
            style={{ fontSize: scrolled ? "1.25rem" : "1.5rem", transition: "font-size .35s" }}
          >
            MAYUR<span className="text-accent">.</span>
          </button>

          <div className="hidden md:flex items-center gap-9">
            {LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`nav-${l.id}`}
                data-cursor="click"
                onClick={() => go(l.id)}
                className="text-xs tracking-[0.15em] uppercase text-muted hover:text-ink transition-colors"
              >
                {l.label}
              </button>
            ))}
            <button
              data-testid="theme-toggle"
              data-cursor="click"
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border flex items-center justify-center text-ink hover:border-accent transition-colors"
              style={{ borderColor: "var(--border)" }}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <button
              data-testid="theme-toggle-mobile"
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border flex items-center justify-center text-ink"
              style={{ borderColor: "var(--border)" }}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              data-testid="hamburger"
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className="w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} className="block w-6 h-px bg-ink" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -3 : 0 }} className="block w-6 h-px bg-ink" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-center px-8 md:hidden"
            style={{ background: "var(--bg)" }}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                data-testid={`mobile-nav-${l.id}`}
                onClick={() => go(l.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="text-left font-display uppercase text-ink py-3 border-b"
                style={{ fontSize: "2.5rem", borderColor: "var(--border)" }}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
