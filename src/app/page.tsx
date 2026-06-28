"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import { Header } from "@/components/Header";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Overlay } from "@/components/Overlay";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll within the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-[#050505] min-h-screen selection:bg-emerald-500/30">
      {/* Fixed Header */}
      <Header />

      {/* 500vh container for the scrollytelling section */}
      <section ref={containerRef} className="relative h-[500vh]">
        {/* Sticky wrapper that stays on screen while scrolling down the 500vh */}
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <ScrollyCanvas scrollYProgress={scrollYProgress} />
          {/* Subtle vignette/darkening to ensure text remains legible */}
          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
          <Overlay scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Main content below scroll animation */}
      <section className="relative z-10 bg-[#050505] min-h-screen border-t border-white/[0.05]">
        <Skills />
        <Experience />
        <div id="projects">
          <Projects />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
