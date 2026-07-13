"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatItem {
  id: number;
  value: number;
  suffix: string;
  label: string;
  subLabel: string;
}

const STATS_DATA: StatItem[] = [
  {
    id: 1,
    value: 50,
    suffix: "+",
    label: "Projects Delivered",
    subLabel: "Luxury residential & commercial",
  },
  {
    id: 2,
    value: 10,
    suffix: "M+",
    label: "Sq Ft Constructed",
    subLabel: "High-end engineered space",
  },
  {
    id: 3,
    value: 500,
    suffix: "+",
    label: "Experts Team",
    subLabel: "Engineers, masons & designers",
  },
  {
    id: 4,
    value: 20,
    suffix: "+",
    label: "Years Experience",
    subLabel: "Civil engineering history",
  },
];

function Counter({ item }: { item: StatItem }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = item.value;
    const duration = 2.0; // 2 seconds counting duration
    const totalFrames = 60 * duration;
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad
      const easedProgress = progress * (2 - progress);
      const current = Math.floor(easedProgress * end);

      setCount(current);

      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(counter);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, item.value]);

  return (
    <div ref={ref} className="text-center p-8 glass border border-[#C5A880]/15 shadow-sm rounded-xl">
      <div className="text-4xl md:text-5xl lg:text-6xl font-serif text-[var(--foreground)] tracking-tight font-medium mb-3">
        <span>{count}</span>
        <span className="text-[#C5A880]">{item.suffix}</span>
      </div>
      <div className="text-xs uppercase tracking-[0.2em] text-[var(--foreground)] font-semibold mb-1">
        {item.label}
      </div>
      <div className="text-[10px] text-neutral-400 font-medium tracking-wide">
        {item.subLabel}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <div className="w-full bg-[var(--background)] py-24 border-b border-[#C5A880]/15">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A880] font-semibold">Credibility</span>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1c1a17] mt-3">Aura by the Numbers</h2>
          <p className="text-xs text-neutral-400 mt-2">
            A numerical review of our constructed landmarks, team expertise, and years of civil performance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STATS_DATA.map((item) => (
            <Counter key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
