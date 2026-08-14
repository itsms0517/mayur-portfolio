import React, { useCallback, useEffect, useRef, useState } from "react";

// CSS-driven loader (progress + counter run on the compositor, so it always
// completes even when JS timers/rAF are throttled). Dismissal is driven by
// CSS animation/transition end events.
export const LoadingScreen = ({ onDone }) => {
  const [exiting, setExiting] = useState(false);
  const started = useRef(false);
  const ended = useRef(false);

  const beginExit = useCallback(() => {
    if (started.current) return;

    started.current = true;
    setExiting(true);
  }, []);

  const complete = useCallback(() => {
    if (ended.current) return;

    ended.current = true;
    onDone && onDone();
  }, [onDone]);

  // Safety net: never let the overlay block the site if animation events don't fire.
  useEffect(() => {
    const t1 = setTimeout(beginExit, 2600);
    const t2 = setTimeout(complete, 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [beginExit, complete]);

  return (
    <div
      data-testid="loading-screen"
      className={`loader-overlay fixed inset-0 flex flex-col justify-between p-6 md:p-12 ${
        exiting ? "exit" : ""
      }`}
      style={{ zIndex: 10000, background: "var(--bg)" }}
      onTransitionEnd={complete}
    >
      <div className="flex justify-between items-start">
        <span className="font-display text-2xl md:text-3xl tracking-tight text-ink">
          MAYUR.
        </span>

        <span className="text-xs tracking-[0.2em] text-muted uppercase">
          Loading
        </span>
      </div>

      <div className="flex flex-col items-start">
        <h1
          className="font-display uppercase leading-none tracking-tighter text-ink"
          style={{ fontSize: "clamp(3rem,12vw,10rem)" }}
        >
          <span className="load-pct" onAnimationEnd={beginExit} />
          <span className="text-accent">%</span>
        </h1>

        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-muted mt-2">
          Graphic Designer / UI&nbsp;·&nbsp;UX
        </span>
      </div>

      <div
        className="w-full h-px"
        style={{ background: "var(--border)" }}
      >
        <div
          className="load-bar h-px bg-accent"
          onAnimationEnd={beginExit}
        />
      </div>
    </div>
  );
};