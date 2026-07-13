"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero({ onExplore }: { onExplore: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft light radial gradient representing volumetric light center
      const gradient = ctx.createRadialGradient(
        width / 2,
        height * 0.4,
        10,
        width / 2,
        height * 0.4,
        width * 0.6
      );
      gradient.addColorStop(0, "rgba(245, 240, 230, 0.4)"); // gold light tint
      gradient.addColorStop(0.6, "rgba(253, 253, 253, 0.1)");
      gradient.addColorStop(1, "rgba(253, 253, 253, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[var(--background)]"
    >
      {/* Background elements */}
      <motion.div
        style={{ scale: scaleBg }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--background)] via-[#f3eae0] to-[#ece6db]"
      />
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.22, scale: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
        style={{
          backgroundImage: "url('/hero-mansion.png')",
          maskImage: "radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)",
          WebkitMaskImage: "radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 80%)"
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none mix-blend-multiply"
      />
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Luxury light architectural grid lines */}
      <div className="absolute inset-0 flex justify-between pointer-events-none px-[10%]">
        <div className="w-[1px] h-full bg-black/[0.03]" />
        <div className="w-[1px] h-full bg-black/[0.03]" />
        <div className="w-[1px] h-full bg-black/[0.03]" />
        <div className="w-[1px] h-full bg-black/[0.03]" />
      </div>

      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-xs uppercase tracking-[0.4em] text-[#C5A880] mb-6 font-medium"
        >
          Aura Civil & Structural Masterpieces
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#1c1a17] tracking-tight leading-[1.05] mb-6"
        >
          Building Tomorrow's <br />
          <span className="italic text-stroke-gold">Landmarks</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
          className="text-sm md:text-base tracking-[0.08em] font-sans text-neutral-500 max-w-xl leading-relaxed mb-10"
        >
          Engineering Excellence. Architectural Precision. Timeless Construction.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <button
            onClick={onExplore}
            className="group relative px-8 py-4 border border-[#C5A880] text-xs uppercase tracking-[0.25em] text-[#1c1a17] overflow-hidden transition-colors duration-500"
          >
            <span className="absolute inset-0 bg-[#C5A880] scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500 ease-out" />
            <span className="relative z-10 transition-colors duration-500 group-hover:text-white font-semibold">
              View Projects
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Floating Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
        <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-2">Scroll to Construct</span>
        <div className="w-[1px] h-12 bg-neutral-200 relative overflow-hidden">
          <motion.div
            animate={{
              y: ["-100%", "100%"],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#C5A880]"
          />
        </div>
      </div>
    </div>
  );
}
