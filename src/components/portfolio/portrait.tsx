"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface PortraitProps {
  imageUrl?: string;
  name: string;
}

export function Portrait({ imageUrl, name }: PortraitProps) {
  return (
    <div className="relative w-full max-w-[340px] aspect-[4/5] mx-auto flex items-center justify-center p-4">
      {/* Outer pulsing glow halo */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 via-yellow-500/10 to-transparent rounded-3xl blur-2xl animate-pulse-gold pointer-events-none" />

      {/* Animated rotating border */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-[2rem] border-2 border-dashed border-amber-500/20 pointer-events-none"
      />

      {/* Inner glass frame container */}
      <div className="relative w-full h-full rounded-[2.5rem] p-3 glass-card border border-amber-500/30 overflow-hidden shadow-2xl flex items-center justify-center">
        {imageUrl ? (
          // Real portrait photo
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-slate-950/20">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 340px"
              priority
            />
          </div>
        ) : (
          // Executive logo silhouette placeholder
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#111827] to-[#1F2937] flex flex-col items-center justify-center p-6 border border-white/5">
            {/* Elegant Background Crest overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
              <Image
                src="/images/fw-logo.png"
                alt="Watermark Crest"
                width={200}
                height={200}
                className="object-contain grayscale"
              />
            </div>

            {/* Premium Gold Silhouette SVG */}
            <motion.div
              initial={{ opacity: 0.8, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              className="w-40 h-40 relative text-amber-500/20 flex items-center justify-center mb-4"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-full h-full text-gradient-amber opacity-60 filter drop-shadow-[0_0_15px_rgba(245,158,11,0.2)]"
              >
                {/* Clean executive profile outline */}
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
            </motion.div>

            {/* Minimal Badge */}
            <div className="z-10 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-[10px] tracking-widest text-amber-400 font-bold uppercase">
              FW CONCEPTS
            </div>
          </div>
        )}

        {/* Ambient reflection overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-[2.5rem]" />
      </div>
    </div>
  );
}
