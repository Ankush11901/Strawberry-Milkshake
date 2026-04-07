"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Force smooth scrolling on body
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <main className="relative min-h-screen selection:bg-[#FF6B9A] selection:text-white">
      <Navbar />

      {/* The Hero Scrollytelling Section */}
      <section className="relative w-full">
        {/* Anti-gravity animated background */}
        <div className="absolute inset-0 w-full h-[500vh] pointer-events-none z-[-2]">
           <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
             {/* Floating bloops in background */}
             <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#ffc1d6] opacity-30 rounded-full blur-[100px] animate-pulse"></div>
             <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#FF6B9A] opacity-20 rounded-full blur-[120px]" style={{ animation: "pulse 6s infinite alternate" }}></div>
           </div>
        </div>

        <ProductBottleScroll />
        <ProductTextOverlays />
      </section>

      {/* Buy Section CTA */}
      <section className="py-32 px-6 bg-white rounded-t-[3rem] shadow-[0_-20px_50px_rgba(255,107,154,0.1)] relative z-20 overflow-hidden flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-[#1a1a1a]">
          Ready to Float?
        </h2>
        <p className="text-xl text-gray-500 mb-10 max-w-lg">
          Experience the ultimate zero-gravity softness. Real milk, real strawberries, real indulgence.
        </p>
        
        <button className="relative group overflow-hidden px-12 py-5 rounded-full bg-[#1a1a1a] text-white font-bold text-xl hover:scale-105 transition-all outline-none focus:outline-none">
          {/* Liquid Ripple Effect via skewed gradients */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#FF6B9A] to-[#FF3D7F] opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-full group-hover:translate-y-0 rounded-full skew-y-12 scale-[1.5]"></div>
          <span className="relative z-10">Add to Cart - ₹130</span>
        </button>
      </section>

      <Footer />
    </main>
  );
}
