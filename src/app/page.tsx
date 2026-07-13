"use client";

import React, { useRef } from "react";
import SmoothScroll from "./components/smooth-scroll";
import Hero from "./components/hero";
import VideoScroll from "./components/video-scroll";
import BuildingsCanvas from "./components/buildings-canvas";
import InteractiveMap from "./components/interactive-map";
import Stats from "./components/stats";
import Testimonials from "./components/testimonials";
import Timeline from "./components/timeline";
import Footer from "./components/footer";

export default function Home() {
  const exploreTargetRef = useRef<HTMLDivElement | null>(null);

  const handleExplore = () => {
    exploreTargetRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <SmoothScroll>
      <main className="relative bg-[var(--background)] w-full">
        {/* Hero Section */}
        <Hero onExplore={handleExplore} />

        {/* Scroll Section 1 - Construction sequence */}
        <div ref={exploreTargetRef}>
          <VideoScroll
            id="construct-sequence"
            framesPath="/video1_frames"
            frameCount={240}
            headline="From Foundation to Villa"
            subheadline="Traverse the frame-by-frame structural assembly. Heavy framing rises, architectural alignment completes, and the luxury entryway takes shape under precise digital controls."
            sectionHeight="350vh"
          />
        </div>

        {/* ThreeJS Floating Buildings Interactive Showroom */}
        <BuildingsCanvas />

        {/* Scroll Section 2 - Walking walkthrough sequence */}
        <VideoScroll
          id="interior-sequence"
          framesPath="/video2_frames"
          frameCount={240}
          headline="Walkthrough The Blueprint"
          subheadline="Pass through the front architectural gates, explore the grand living chambers, and ascend into the refined luxury master suite. Witness material excellence."
          sectionHeight="350vh"
        />

        {/* Interactive India Map */}
        <InteractiveMap />

        {/* Animated numeric statistics */}
        <Stats />

        {/* Horizontal scroll timeline and awards */}
        <Timeline />

        {/* Customer reviews and testaments */}
        <Testimonials />

        {/* Bottom Architectural Footer */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
