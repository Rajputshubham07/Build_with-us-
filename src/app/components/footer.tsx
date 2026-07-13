"use client";

import React from "react";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-[var(--background)] border-t border-[#C5A880]/15 pt-24 pb-12 px-6 md:px-12 overflow-hidden">
      {/* Abstract light grid lines */}
      <div className="absolute inset-x-[10%] top-0 bottom-0 border-x border-[#C5A880]/10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand Col */}
          <div className="md:col-span-5">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A880] font-semibold">
              Headquarters
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[var(--foreground)] tracking-tight leading-tight mt-4 mb-6">
              Let's Build <br />
              <span className="italic text-stroke-gold">Together</span>
            </h2>
            <p className="text-xs text-neutral-500 max-w-sm leading-relaxed mb-8">
              AURA Civil Corporation is a registered premier structural contractor and architectural designer. Constructing legacy assets since 2006.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-neutral-100 hover:bg-[#C5A880] hover:text-white rounded-lg text-neutral-600 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.87c0-.26.05-.52.13-.7a1.11 1.11 0 0 1 1-.72c.73 0 .91.56.91 1.38v4.91h2.8M7.12 9.77a1.43 1.43 0 1 0 0-2.86 1.43 1.43 0 0 0 0 2.86M8.5 18.5V10.1h-2.8v8.4h2.8z"/>
                </svg>
              </a>
              <a href="#" className="p-3 bg-neutral-100 hover:bg-[#C5A880] hover:text-white rounded-lg text-neutral-600 transition-colors">
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--foreground)] mb-6">Navigations</h4>
            <ul className="space-y-4 text-xs font-medium">
              <li>
                <a href="#" className="text-neutral-500 hover:text-[#C5A880] transition-colors">Private Showrooms</a>
              </li>
              <li>
                <a href="#" className="text-neutral-500 hover:text-[#C5A880] transition-colors">Civil Technology</a>
              </li>
              <li>
                <a href="#" className="text-neutral-500 hover:text-[#C5A880] transition-colors">Enterprise Blueprints</a>
              </li>
              <li>
                <a href="#" className="text-neutral-500 hover:text-[#C5A880] transition-colors">Corporate Governance</a>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--foreground)] mb-6">Contact File</h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span className="text-neutral-500 leading-relaxed">
                  Nariman Point, Marine Drive, Mumbai, MH 400021
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href="mailto:concierge@aura.com" className="text-neutral-500 hover:text-[#C5A880] transition-colors">
                  concierge@auracivils.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href="tel:+91228492000" className="text-neutral-500 hover:text-[#C5A880] transition-colors">
                  +91 (22) 849-2000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Base */}
        <div className="border-t border-neutral-100 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-[10px] tracking-wider text-neutral-400 font-mono">
            © {new Date().getFullYear()} AURA CIVIL & STRUCTURAL CORP. ALL RIGHTS RESERVED.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 bg-neutral-50 hover:bg-[#C5A880] hover:text-white text-neutral-500 rounded-full border border-neutral-100 flex items-center justify-center transition-colors group"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
