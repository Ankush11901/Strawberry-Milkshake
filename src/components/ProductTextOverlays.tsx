"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { strawberryProduct } from "@/data/products";

export default function ProductTextOverlays() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Section 1: Intro Text
  const opacity1 = useTransform(smoothProgress, [0, 0.1, 0.2, 0.3], [1, 1, 0, 0]);
  const y1 = useTransform(smoothProgress, [0, 0.2], [0, -50]);
  const blur1 = useTransform(smoothProgress, [0.1, 0.2], ["blur(0px)", "blur(10px)"]);

  // Section 2: Texture / Fruit
  const opacity2 = useTransform(smoothProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(smoothProgress, [0.25, 0.35, 0.55], [50, 0, -50]);
  const blur2 = useTransform(smoothProgress, [0.25, 0.35, 0.45, 0.55], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  // Section 3: Indulgence 
  const opacity3 = useTransform(smoothProgress, [0.55, 0.65, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(smoothProgress, [0.55, 0.65, 0.85], [50, 0, -50]);
  const blur3 = useTransform(smoothProgress, [0.55, 0.65, 0.75, 0.85], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 pointer-events-none w-full h-[500vh]">
      {/* Intro */}
      <motion.div 
        style={{ opacity: opacity1, y: y1, filter: blur1 }}
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center p-6 text-center"
      >
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-[#FF3D7F] drop-shadow-lg mb-4">
          Creamy.<br/>Floating.<br/>Perfection.
        </h1>
        <p className="text-xl md:text-3xl text-gray-700 font-light max-w-2xl drop-shadow-md">
          {strawberryProduct.subName}
        </p>
      </motion.div>

      {/* Texture / Ingredients */}
      <motion.div 
        style={{ opacity: opacity2, y: y2, filter: blur2 }}
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center p-6 text-center"
      >
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-xl mb-6">
          Real Strawberries
        </h2>
        <div className="flex gap-6 mt-4">
          {strawberryProduct.stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center glass-panel px-6 py-4 rounded-3xl">
              <span className="text-[#FF3D7F] text-lg font-medium">{stat.label}</span>
              <span className="text-white text-2xl font-bold">{stat.val}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Indulgence / Softness */}
      <motion.div 
        style={{ opacity: opacity3, y: y3, filter: blur3 }}
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center p-6 text-center"
      >
         <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-[#FF3D7F] drop-shadow-lg mb-6">
          Suspended in Sweetness.
        </h2>
        <p className="text-2xl text-gray-800 font-light max-w-xl mx-auto drop-shadow-md bg-white/20 px-8 py-4 rounded-full backdrop-blur-md">
          {strawberryProduct.description}
        </p>
        <button 
          className="mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-[#FF6B9A] to-[#FF3D7F] text-white font-bold text-lg shadow-[0_0_30px_rgba(255,107,154,0.6)] hover:scale-105 hover:shadow-[0_0_50px_rgba(255,107,154,0.8)] transition-all pointer-events-auto"
        >
          Taste the Cloud
        </button>
      </motion.div>

    </div>
  );
}
