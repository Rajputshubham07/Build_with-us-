"use client";

import React, { useState, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { TextureLoader, Mesh } from "three";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Expand, HelpCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BuildingData {
  id: number;
  name: string;
  location: string;
  date: string;
  area: string;
  client: string;
  imgUrl: string;
}

const BUILDINGS: BuildingData[] = [
  {
    id: 1,
    name: "The Grand Pavilion",
    location: "Aura Hills, Mumbai",
    date: "Dec 2026",
    area: "350,000 Sq Ft",
    client: "Pavilion Realty Group",
    imgUrl: "/buildings/pngwing.com.png",
  },
  {
    id: 2,
    name: "Marquis Tower",
    location: "Financial District, Bangalore",
    date: "Aug 2025",
    area: "680,000 Sq Ft",
    client: "Marquis Enterprise LLC",
    imgUrl: "/buildings/pngwing.com (1).png",
  },
  {
    id: 3,
    name: "Crown Jewel Residences",
    location: "South Delhi Coastal",
    date: "May 2027",
    area: "1,200,000 Sq Ft",
    client: "Crown Estates",
    imgUrl: "/buildings/pngwing.com (2).png",
  },
  {
    id: 4,
    name: "Vantage Corporate Plaza",
    location: "Gachibowli, Hyderabad",
    date: "Oct 2026",
    area: "950,000 Sq Ft",
    client: "Vantage Space Dev",
    imgUrl: "/buildings/pngwing.com (3).png",
  },
];

// 3D Single Building component that responds to index & scroll progress
function ShowcaseBuilding({
  data,
  index,
  activeIndex,
  progress,
  mouse,
}: {
  data: BuildingData;
  index: number;
  activeIndex: number;
  progress: number; // progress of the overall section (0 to 1)
  mouse: React.MutableRefObject<[number, number]>;
}) {
  const meshRef = useRef<Mesh | null>(null);
  const [texture, setTexture] = useState<any>(null);

  useEffect(() => {
    new TextureLoader().load(data.imgUrl, (tex) => {
      setTexture(tex);
    });
  }, [data.imgUrl]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    // Position setup: align buildings along the Z/X axes and slide them based on active index
    const offset = index - activeIndex;

    // Smooth movement logic to transition buildings on/off screen
    // Target position for current building is center, others are pushed left or right
    let targetX = offset * 4.5;
    let targetY = Math.sin(time + index) * 0.1; // Gentle idle floating
    let targetZ = offset !== 0 ? -3 : 0;
    let targetRotationY = offset * 0.4;
    let targetScale = offset === 0 ? 1.0 : 0.6;
    let targetAlpha = offset === 0 ? 1.0 : 0.0;

    // Apply mouse parallax only to the active central building
    if (offset === 0) {
      targetX += mouse.current[0] * 0.5;
      targetY += mouse.current[1] * 0.5;
      targetRotationY += mouse.current[0] * 0.15;
    }

    // Lerp to targets
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.08;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.08;
    meshRef.current.position.z += (targetZ - meshRef.current.position.z) * 0.08;

    meshRef.current.rotation.y += (targetRotationY - meshRef.current.rotation.y) * 0.08;
    meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.03; // idle sway

    // Scale lerping
    const scale = meshRef.current.scale;
    scale.x += (targetScale - scale.x) * 0.08;
    scale.y += (targetScale - scale.y) * 0.08;

    // Alpha/Visibility mapping
    if (meshRef.current.material) {
      const mat = meshRef.current.material as any;
      mat.opacity += (targetAlpha - mat.opacity) * 0.1;
      mat.visible = mat.opacity > 0.01;
    }
  });

  if (!texture) return null;

  const imgWidth = texture.image?.width || 1;
  const imgHeight = texture.image?.height || 1;
  const aspect = imgWidth / imgHeight;

  // Set base height to 3.6, compute dynamic width
  const height = 3.6;
  const width = height * aspect;

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

export default function BuildingsCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const mouse = useRef<[number, number]>([0, 0]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    mouse.current = [x, y];
  };

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        // Map progress (0 to 1) to active building indexes (0 to BUILDINGS.length - 1)
        const rawIndex = self.progress * (BUILDINGS.length - 1);
        const index = Math.min(
          Math.max(Math.round(rawIndex), 0),
          BUILDINGS.length - 1
        );
        setActiveIndex(index);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const currentBuilding = BUILDINGS[activeIndex];

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-[var(--background)]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center">
        {/* Section labels */}
        <div className="absolute top-12 left-12 z-10 pointer-events-none">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A880] font-semibold">
            Interactive Showroom
          </span>
          <h2 className="text-4xl font-serif text-[var(--foreground)] mt-2">Architecture Showcase</h2>
          <p className="text-xs text-neutral-500 max-w-sm mt-2">
            Scroll down to walk through projects. The structures transition with custom dynamic paths.
          </p>
        </div>

        {/* ThreeJS Canvas Container */}
        <div onMouseMove={handleMouseMove} className="w-full h-full cursor-grab active:cursor-grabbing">
          <Canvas camera={{ position: [0, 0, 4.2], fof: 60 } as any} dpr={[1, 2]}>
            <ambientLight intensity={1.8} />
            {BUILDINGS.map((b, idx) => (
              <ShowcaseBuilding
                key={b.id}
                data={b}
                index={idx}
                activeIndex={activeIndex}
                progress={scrollProgress}
                mouse={mouse}
              />
            ))}
          </Canvas>
        </div>

        {/* Building Details Floating Glass Card */}
        <div className="absolute right-6 md:right-12 bottom-12 md:bottom-auto md:top-[25%] z-20 w-[90%] max-w-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBuilding.id}
              initial={{ opacity: 0, x: 50, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: -50, y: -10 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="glass p-8 shadow-2xl border border-white/40 rounded-xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#C5A880] font-semibold">
                    {currentBuilding.location}
                  </span>
                  <h3 className="text-2xl font-serif text-[var(--foreground)] mt-1">
                    {currentBuilding.name}
                  </h3>
                </div>
                <div className="p-2 bg-neutral-50 rounded-full text-neutral-400">
                  <HelpCircle className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between border-b border-neutral-100 pb-2">
                  <span className="text-xs text-neutral-400 font-medium">Completion Date</span>
                  <span className="text-xs text-[var(--foreground)] font-semibold">
                    {currentBuilding.date}
                  </span>
                </div>
                <div className="flex justify-between border-b border-neutral-100 pb-2">
                  <span className="text-xs text-neutral-400 font-medium">Total Constructed Area</span>
                  <span className="text-xs text-[var(--foreground)] font-semibold">
                    {currentBuilding.area}
                  </span>
                </div>
                <div className="flex justify-between border-b border-neutral-100 pb-2">
                  <span className="text-xs text-neutral-400 font-medium">Client Enterprise</span>
                  <span className="text-xs text-[var(--foreground)] font-semibold">
                    {currentBuilding.client}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 py-3 bg-[var(--foreground)] text-[var(--background)] hover:bg-[#C5A880] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors duration-500 rounded-lg flex items-center justify-center gap-2 group">
                  Gallery{" "}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-4 border border-neutral-200 hover:border-neutral-800 text-neutral-800 rounded-lg transition-colors flex items-center justify-center">
                  <Expand className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slides indicator dots */}
        <div className="absolute bottom-10 left-12 flex items-center gap-3">
          {BUILDINGS.map((_, idx) => (
            <button
              key={idx}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "bg-[#C5A880] w-6" : "bg-neutral-200"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
