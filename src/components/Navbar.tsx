"use client";

import { motion } from "framer-motion";
import { Droplet } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between"
    >
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md shadow-glass overflow-hidden">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              y: [0, -2, 2, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut"
            }}
          >
            <Droplet className="w-5 h-5 text-[#FF3D7F] fill-[#FF6B9A]" />
          </motion.div>
        </div>
        <span className="font-bold text-xl tracking-tight text-gradient">
          NANO
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full glass-panel">
        {["Home", "Ingredients", "Story", "Our Farms"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-gray-800 hover:text-[#FF3D7F] transition-colors relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B9A] transition-all group-hover:w-full rounded-full"></span>
          </a>
        ))}
      </nav>

      <motion.button
        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 107, 154, 0.6)" }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF6B9A] to-[#FF3D7F] text-white font-semibold text-sm shadow-soft transition-all"
      >
        Order Now
      </motion.button>
    </motion.header>
  );
}
