import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Marquee } from "../components/Marquee";
import { SelectedWork } from "../components/SelectedWork";
import { GraphicDesign, Branding, SocialMedia } from "../components/Showcases";
import { UIUX } from "../components/UIUX";
import { Expertise } from "../components/Expertise";
import { Playground, Personal } from "../components/Closing";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export default function Home() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (id) => {
    const target = id === "hero" ? 0 : `#${id}`;
    if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -70 });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="grain relative">
      <Navbar onNav={scrollTo} />
      <main>
        <Hero onNav={scrollTo} />
        <Marquee />
        <About />
        <SelectedWork />
        <GraphicDesign />
        <Branding />
        <SocialMedia />
        <UIUX />
        <Expertise />
        <Playground />
        <Personal />
        <Contact />
      </main>
      <Footer onTop={() => scrollTo("hero")} />
    </div>
  );
}
