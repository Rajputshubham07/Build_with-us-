"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Quote } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "AURA's execution of our HQ plaza was flawless. The structural integration, attention to detail, and glass façade alignment exceeded all initial design projections.",
    author: "Elena Rostova",
    role: "Chief Architecture Advisor",
    company: "Vantage Group LLC",
  },
  {
    id: 2,
    quote: "From initial layout renders to final villa completion, their dedication to high-end masonry and architectural continuity is comparable to leading global firms.",
    author: "Rajesh Malhotra",
    role: "Managing Director",
    company: "Crown Estates & Residences",
  },
  {
    id: 3,
    quote: "The team delivered the complex dual-gate entryway structure exactly on schedule, keeping all safety, durability, and luxury design objectives fully aligned.",
    author: "Marc Henderson",
    role: "Lead Structural Engineer",
    company: "Marquis Enterprise LLC",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Create subtle alternating floating y offsets based on page scrolling position
  const yOdd = useTransform(scrollYProgress, [0, 1], ["0px", "-60px"]);
  const yEven = useTransform(scrollYProgress, [0, 1], ["0px", "60px"]);

  return (
    <div
      ref={containerRef}
      className="relative w-full py-32 px-6 md:px-12 bg-[var(--background)] border-b border-[#C5A880]/15 overflow-hidden"
    >
      {/* Light aesthetic backdrop elements */}
      <div className="absolute top-0 right-[15%] w-96 h-96 bg-[#C5A880]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-[10%] w-80 h-80 bg-[#C5A880]/3 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div className="text-center max-w-2xl mb-20">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A880] font-semibold">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--foreground)] mt-3">Client Valuations</h2>
          <p className="text-xs text-neutral-400 mt-2">
            Reviews from enterprise management, luxury developers, and architectural advisors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full relative z-10">
          {TESTIMONIALS.map((t, idx) => {
            const isOdd = idx % 2 === 0;
            return (
              <motion.div
                key={t.id}
                style={{ y: isOdd ? yOdd : yEven }}
                whileHover={{ y: isOdd ? -40 : 40, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 150, damping: 18 }}
                className="glass p-8 md:p-10 shadow-lg hover:shadow-2xl border border-white/50 rounded-2xl flex flex-col justify-between min-h-[350px]"
              >
                <div>
                  <div className="w-10 h-10 bg-[#C5A880]/10 text-[#C5A880] rounded-xl flex items-center justify-center mb-8">
                    <Quote className="w-5 h-5 fill-current" />
                  </div>
                  <p className="text-sm md:text-base text-[var(--foreground)]/80 font-sans leading-relaxed italic mb-8">
                    "{t.quote}"
                  </p>
                </div>

                <div>
                  <div className="w-8 h-[1px] bg-[#C5A880] mb-4" />
                  <h4 className="text-sm font-semibold text-[var(--foreground)]">{t.author}</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    {t.role}, <span className="text-[#C5A880] font-medium">{t.company}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
