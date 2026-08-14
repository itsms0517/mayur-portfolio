import React, { useEffect, useRef, useState } from "react";

// Desktop-only custom cursor. Disabled on touch devices.
export const CustomCursor = () => {
  const dot = useRef(null);
  const ring = useRef(null);
  const [variant, setVariant] = useState("default");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;
    setEnabled(true);
    document.body.classList.add("cursor-none-desktop");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };
    let raf;

    const move = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      const t = e.target.closest("[data-cursor]");
      setVariant(t ? t.getAttribute("data-cursor") : "default");
    };
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    loop();
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.body.classList.remove("cursor-none-desktop");
    };
  }, []);

  if (!enabled) return null;

  const label = variant === "view" ? "VIEW" : variant === "click" ? "CLICK" : "";
  const big = variant !== "default";

  return (
    <div className="hidden md:block" style={{ zIndex: 9999, position: "fixed", inset: 0, pointerEvents: "none" }} data-testid="custom-cursor">
      <div ref={dot} style={{ position: "fixed", top: 0, left: 0, marginTop: -3, marginLeft: -3 }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
      </div>
      <div ref={ring} style={{ position: "fixed", top: 0, left: 0, marginTop: big ? -32 : -18, marginLeft: big ? -32 : -18, transition: "width .3s, height .3s, margin .3s, background .3s" }}>
        <div
          className="font-display"
          style={{
            width: big ? 64 : 36, height: big ? 64 : 36, borderRadius: "50%",
            border: `1px solid var(--accent)`,
            background: big ? "var(--accent)" : "transparent",
            color: "#080808", fontSize: 10, letterSpacing: "0.1em",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};
