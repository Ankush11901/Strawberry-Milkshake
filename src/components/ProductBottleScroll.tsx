"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useAnimationFrame } from "framer-motion";

const TOTAL_FRAMES = 240;

const FloatingElement = ({ delay, yOffset, size, children, className }: any) => {
  const [yPhase, setYPhase] = useState(0);

  useAnimationFrame((t) => {
    // sinusoidal floating formula
    const newY = Math.sin((t / 2000) + delay) * yOffset;
    setYPhase(newY);
  });

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{
        y: yPhase,
        scale: size,
        rotate: Math.sin(yPhase / 20) * 10
      }}
    >
      {children}
    </motion.div>
  );
};

export default function ProductBottleScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      // Pad to 3 digits e.g., 001, 002...
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/images/strawberry/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setImages(loadedImages);
          renderFrame(0);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const renderFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const img = images[Math.floor(index)];
    if (!img) return;

    // We can crop/cover the canvas depending on aspect ratio, this preserves the natural size
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    // Calculate aspect ratio fit (cover)
    const hRatio = canvasRef.current.width / img.width;
    const vRatio = canvasRef.current.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvasRef.current.width - img.width * ratio) / 2;
    const centerShift_y = (canvasRef.current.height - img.height * ratio) / 2;

    // Apply global blend mode to remove white background slightly if it has one
    ctx.globalCompositeOperation = "multiply"; 
    
    ctx.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
  };

  useEffect(() => {
    // Listen to Framer Motion timeline and render the correct frame
    const unsubscribe = frameIndex.on("change", (val) => {
      renderFrame(val);
    });
    return () => unsubscribe();
  }, [frameIndex, images]);

  return (
    <div ref={containerRef} className="relative w-full h-[500vh]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        {/* Anti-Gravity Decorative Elements */}
        
        {/* Drops */}
        <FloatingElement delay={0} yOffset={30} size={1} className="top-[20%] left-[10%]">
           <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#FF6B9A] to-[#ffc1d6] opacity-30 blur-2xl"></div>
        </FloatingElement>

        <FloatingElement delay={2} yOffset={50} size={0.7} className="bottom-[10%] right-[15%]">
           <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-white to-[#ffc1d6] shadow-glass backdrop-blur-md opacity-40"></div>
        </FloatingElement>

        <FloatingElement delay={4} yOffset={40} size={1.5} className="top-[30%] right-[5%]">
           <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#FF3D7F] to-transparent opacity-10 blur-3xl"></div>
        </FloatingElement>
        
        <FloatingElement delay={1} yOffset={25} size={0.8} className="bottom-[30%] left-[20%]">
           <div className="w-12 h-12 rounded-full bg-white opacity-80 shadow-[0_0_20px_rgba(255,107,154,0.5)]"></div>
        </FloatingElement>

        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          className="w-full h-full object-cover z-0 opacity-90 mix-blend-darken scale-[1.3] md:scale-100"
        />
      </div>
    </div>
  );
}
