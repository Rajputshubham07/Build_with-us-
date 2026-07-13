"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface VideoScrollProps {
  framesPath: string;
  frameCount: number;
  id: string;
  headline: string;
  subheadline: string;
  sectionHeight: string; // e.g. "300vh"
}

export default function VideoScroll({
  framesPath,
  frameCount,
  id,
  headline,
  subheadline,
  sectionHeight,
}: VideoScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Load first frame immediately to prevent blank white space
    const firstImg = new Image();
    const frameNum = "001";
    firstImg.src = `${framesPath}/ezgif-frame-${frameNum}.jpg`;
    firstImg.onload = () => {
      ctx.drawImage(firstImg, 0, 0, window.innerWidth, window.innerHeight);
    };

    // Preload remaining images
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const numStr = String(i).padStart(3, "0");
      img.src = `${framesPath}/ezgif-frame-${numStr}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setLoading(false);
        }
      };
      images.push(img);
    }

    const renderFrame = (index: number) => {
      const img = images[Math.floor(index)];
      if (img && img.complete) {
        // Draw image keeping ratio or covering canvas
        const w = window.innerWidth;
        const h = window.innerHeight;
        const canvasRatio = w / h;
        const imgRatio = img.width / img.height;
        let drawWidth = w;
        let drawHeight = h;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawHeight = w / imgRatio;
          offsetY = (h - drawHeight) / 2;
        } else {
          drawWidth = h * imgRatio;
          offsetX = (w - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    const handleResize = () => {
      const currentDpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * currentDpr;
      canvas.height = window.innerHeight * currentDpr;
      ctx.scale(currentDpr, currentDpr);
      
      const currentFrame = Math.round(obj.frame);
      renderFrame(currentFrame);
    };
    window.addEventListener("resize", handleResize);

    const obj = { frame: 0 };
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        const targetFrame = self.progress * (frameCount - 1);
        gsap.to(obj, {
          frame: targetFrame,
          duration: 0.2,
          ease: "none",
          onUpdate: () => {
            renderFrame(obj.frame);
            setProgress(self.progress);
          },
        });
      },
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      trigger.kill();
    };
  }, [framesPath, frameCount]);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: sectionHeight }}>
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[var(--background)] flex items-center justify-center">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--background)] z-50 transition-opacity duration-500">
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-[#C5A880]/20 border-t-[#C5A880] rounded-full animate-spin mb-4 mx-auto" />
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A880]">Initializing Cinematic sequence...</p>
            </div>
          </div>
        )}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

        {/* Cinematic overlay text */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-end p-8 md:p-24 bg-gradient-to-t from-[var(--background)]/75 via-transparent to-transparent">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-serif text-[var(--foreground)] leading-tight mb-4">
              {headline}
            </h2>
            <p className="text-sm text-neutral-600 tracking-wider leading-relaxed">
              {subheadline}
            </p>
          </div>
        </div>

        {/* Tiny bottom-right progress marker */}
        <div className="absolute bottom-6 right-6 font-mono text-[9px] tracking-widest text-[#C5A880] pointer-events-none select-none">
          SEQUENCE / {Math.round(progress * 100)}%
        </div>
      </div>
    </div>
  );
}
