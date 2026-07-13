"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Globe, Shield, Calendar, Hammer } from "lucide-react";

interface ProjectLocation {
  id: number;
  name: string;
  city: string;
  type: string;
  coordinates: { x: number; y: number }; // Percentage coordinate on our SVG map canvas
  area: string;
  timeline: string;
}

const PROJECT_LOCATIONS: ProjectLocation[] = [
  {
    id: 1,
    name: "The Prestige Enclave",
    city: "Mumbai, MH",
    type: "Luxury Residential",
    coordinates: { x: 33, y: 65 },
    area: "420,000 Sq Ft",
    timeline: "2024 - 2027",
  },
  {
    id: 2,
    name: "Vanguard IT Plaza",
    city: "Bangalore, KA",
    type: "Commercial Hub",
    coordinates: { x: 38, y: 78 },
    area: "850,000 Sq Ft",
    timeline: "2023 - 2026",
  },
  {
    id: 3,
    name: "Apex Central Wings",
    city: "New Delhi, NCR",
    type: "Enterprise Campus",
    coordinates: { x: 42, y: 32 },
    area: "1,100,000 Sq Ft",
    timeline: "2022 - 2025",
  },
  {
    id: 4,
    name: "Maritime Tower",
    city: "Chennai, TN",
    type: "Luxury Highrise",
    coordinates: { x: 45, y: 83 },
    area: "510,000 Sq Ft",
    timeline: "2025 - 2028",
  },
  {
    id: 5,
    name: "Lumina Waterfront Residences",
    city: "Kolkata, WB",
    type: "Residential Landmark",
    coordinates: { x: 68, y: 52 },
    area: "620,000 Sq Ft",
    timeline: "2024 - 2027",
  },
];

export default function InteractiveMap() {
  const [activeProject, setActiveProject] = useState<ProjectLocation | null>(PROJECT_LOCATIONS[0]);

  return (
    <div className="relative w-full min-h-screen bg-[var(--background)] py-24 px-6 md:px-12 flex flex-col items-center border-b border-[#C5A880]/15">
      <div className="text-center max-w-2xl mb-16">
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A880] font-semibold">National Presence</span>
        <h2 className="text-4xl md:text-5xl font-serif text-[var(--foreground)] mt-3">Interactive Project Map</h2>
        <p className="text-xs md:text-sm text-neutral-500 mt-2">
          Tracking luxury infrastructure and key developments across India. Select glowing locations to preview credentials.
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Map column */}
        <div className="lg:col-span-7 flex justify-center items-center relative bg-[var(--color-gold-light)]/40 border border-[#C5A880]/20 p-6 md:p-12 shadow-sm rounded-2xl overflow-hidden min-h-[450px]">
          {/* Abstract background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f2efea_1px,transparent_1px),linear-gradient(to_bottom,#f2efea_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none" />

          {/* SVG Map of India (Abstract stylized minimalist path representation) */}
          <svg
            className="w-full max-w-[400px] h-auto text-neutral-200/90 relative z-10"
            viewBox="0 0 100 100"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M40 10 L44 14 L42 20 L48 24 L45 28 L49 32 L46 36 L52 40 L50 45 L54 50 L56 58 L52 64 L50 72 L46 80 L44 88 L46 94 L42 90 L40 85 L42 75 L38 70 L35 62 L32 55 L34 50 L28 45 L26 40 L30 35 L28 28 L32 24 L35 18 L38 12 Z M54 50 L60 48 L65 52 L70 50 L75 54 L72 58 L68 55 L65 60 L62 58 L58 64 L55 60 Z" />
          </svg>

          {/* Location pins */}
          {PROJECT_LOCATIONS.map((loc) => {
            const isActive = activeProject?.id === loc.id;
            return (
              <button
                key={loc.id}
                onClick={() => setActiveProject(loc)}
                style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 group"
              >
                <span className="relative flex h-5 w-5">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 transition-colors ${
                      isActive ? "bg-[#C5A880]" : "bg-neutral-400"
                    }`}
                  />
                  <span
                    className={`relative inline-flex rounded-full h-5 w-5 items-center justify-center border border-white text-[9px] font-bold text-white shadow-md transition-colors ${
                      isActive ? "bg-[#C5A880]" : "bg-neutral-400 group-hover:bg-[#C5A880]"
                    }`}
                  >
                    <MapPin className="w-2.5 h-2.5" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Info card column */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeProject ? (
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="glass p-8 md:p-10 shadow-xl border border-white/50 rounded-2xl flex flex-col"
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="px-3 py-1 bg-[#C5A880]/10 text-[#C5A880] text-[10px] font-bold uppercase tracking-wider rounded">
                    {activeProject.type}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-semibold tracking-wider flex items-center gap-1">
                    <Globe className="w-3 h-3" /> {activeProject.city}
                  </span>
                </div>

                <h3 className="text-3xl font-serif text-[#1c1a17] leading-snug mb-6">
                  {activeProject.name}
                </h3>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-neutral-100 text-[#C5A880] rounded-lg">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">Asset Scale</p>
                      <p className="text-sm font-semibold text-[#1c1a17]">{activeProject.area}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-neutral-100 text-[#C5A880] rounded-lg">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">Development Term</p>
                      <p className="text-sm font-semibold text-[#1c1a17]">{activeProject.timeline}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-neutral-100 text-[#C5A880] rounded-lg">
                      <Hammer className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">Project Standard</p>
                      <p className="text-sm font-semibold text-[#1c1a17]">LEED Gold Certified & Luxury Finish</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 bg-[#1c1a17] hover:bg-[#C5A880] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-500 rounded-lg">
                  Explore Case File
                </button>
              </motion.div>
            ) : (
              <div className="glass p-8 text-center text-neutral-400 rounded-2xl">
                Select a glowing location on the map to display infrastructure specifications.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
