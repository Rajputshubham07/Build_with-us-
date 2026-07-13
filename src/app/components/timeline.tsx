"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Award, Milestone, GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
}

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: "2014",
    title: "Company Founding",
    description: "Launched AURA Civil Structures in Mumbai with 12 engineers, focusing on ultra-premium private estates.",
    category: "Foundation",
    icon: <Milestone className="w-5 h-5" />,
  },
  {
    year: "2018",
    title: "Best Luxury Design Award",
    description: "Awarded by the National Architecture Council for the structural cantilever design of Crown Residences.",
    category: "Accolade",
    icon: <Trophy className="w-5 h-5" />,
  },
  {
    year: "2021",
    title: "Green Infrastructure Medal",
    description: "Achieved platinum ratings on enterprise IT hubs, pioneering natural solar heating and thermal airflow control.",
    category: "Achievement",
    icon: <Award className="w-5 h-5" />,
  },
  {
    year: "2024",
    title: "LEED Gold Certified Builder",
    description: "Recognized as a leading green building constructor in South Delhi for luxury high-rise construction projects.",
    category: "Standard",
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    year: "2026",
    title: "AURA Digital Master Plan",
    description: "Pioneering interactive 3D blueprints and immersive smart-home concrete structures.",
    category: "Innovation",
    icon: <Milestone className="w-5 h-5" />,
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scrollSection = scrollSectionRef.current;
    if (!scrollSection) return;

    const totalWidth = scrollSection.scrollWidth - window.innerWidth;

    const trigger = gsap.to(scrollSection, {
      x: -totalWidth,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${scrollSection.scrollWidth}`,
      },
    });

    return () => {
      trigger.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative bg-[var(--background)] overflow-hidden">
      {/* Sticky base background */}
      <div className="h-screen w-full flex flex-col justify-between py-24 relative">
        <div className="px-6 md:px-12 max-w-2xl">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A880] font-semibold">Our Path</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--foreground)] mt-3">Enterprise Awards & Timeline</h2>
          <p className="text-xs text-neutral-400 mt-2">
            Scroll vertically to traverse our horizontal historical progress and industry honors.
          </p>
        </div>

        {/* Horizontal scroll container managed by GSAP */}
        <div ref={scrollSectionRef} className="flex gap-12 px-6 md:px-12 items-center flex-nowrap w-max relative z-10 my-auto">
          {/* Subtle guide line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-neutral-100 -translate-y-1/2 pointer-events-none z-0" />

          {TIMELINE_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="w-[320px] md:w-[400px] shrink-0 glass p-8 md:p-10 shadow-lg border border-white/60 rounded-2xl relative z-10 transition-transform duration-300 hover:-translate-y-2 hover:border-[#C5A880]/30"
            >
              {/* Year indicator bubble */}
              <div className="absolute -top-6 left-8 bg-[#C5A880] text-white px-5 py-1.5 rounded-full text-xs font-bold font-mono tracking-widest shadow-md">
                {item.year}
              </div>

              <div className="flex justify-between items-center mb-6 mt-2">
                <span className="text-[9px] uppercase tracking-wider text-[#C5A880] font-bold">
                  {item.category}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[var(--color-gold-light)]/50 text-[#C5A880] flex items-center justify-center">
                  {item.icon}
                </div>
              </div>

              <h3 className="text-xl font-serif text-[var(--foreground)] mb-3">{item.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed font-sans">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Small horizontal scroll path helper */}
        <div className="px-6 md:px-12 flex justify-between items-center text-[10px] tracking-wider text-neutral-400 uppercase font-mono">
          <span>2014 founding</span>
          <div className="w-24 h-[1px] bg-neutral-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1/2 h-full bg-[#C5A880] animate-pulse" />
          </div>
          <span>2026 landmark</span>
        </div>
      </div>
    </div>
  );
}
