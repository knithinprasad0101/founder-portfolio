"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  name: string;
  role: string;
  companyName: string;
  tagline: string;
  intro: string;
}

export function NandanaHero({ name, role, companyName, tagline, intro }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#FAF9F6] px-6 md:px-12">
      {/* Moving Aurora Background Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 30, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-[#064e3b]/5 filter blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-[#d4af37]/5 filter blur-[120px]"
        />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-emerald-500/[0.03] filter blur-[80px] animate-pulse" />
      </div>

      {/* Grid Pattern overlay with soft opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(#064e3b_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left column: Text & Typography */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1"
        >
          {/* Badge */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#064e3b]/10 bg-white shadow-sm mb-6"
          >
            <Sparkles size={12} className="text-[#d4af37]" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#064e3b] uppercase">
              {role} &bull; {companyName}
            </span>
          </motion.div>

          {/* Heading Name */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
            }}
            className="text-4xl sm:text-5xl md:text-7xl font-serif tracking-tight text-[#064e3b] mb-4 font-normal"
          >
            {name}
          </motion.h1>

          {/* Subheading Tagline */}
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
            }}
            className="text-lg sm:text-xl md:text-2xl font-light text-[#d4af37] tracking-wider mb-6 italic"
          >
            {tagline}
          </motion.h2>

          {/* Intro Paragraph */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
            }}
            className="text-[#064e3b]/80 text-base sm:text-lg leading-relaxed max-w-xl mb-10 font-normal font-sans"
          >
            {intro}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
            }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#journey"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#064e3b] hover:bg-[#0b5c46] text-white text-xs sm:text-sm font-bold tracking-[0.15em] uppercase transition-all duration-300 shadow-md shadow-[#064e3b]/15 hover:-translate-y-0.5"
            >
              Explore Journey
              <ArrowRight size={14} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-[#064e3b]/20 bg-white/50 backdrop-blur-sm hover:bg-[#064e3b]/5 text-[#064e3b] text-xs sm:text-sm font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-0.5"
            >
              Contact
              <Mail size={14} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right column: Portrait cutout with light effects */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2 w-full"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[400px] aspect-square lg:aspect-auto lg:h-[550px] flex items-center justify-center">
            {/* Elegant outer golden border ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-[280px] sm:w-[360px] lg:w-[420px] aspect-square rounded-full border border-dashed border-[#d4af37]/30 z-0 pointer-events-none"
            />
            {/* Smooth glowing green background circle */}
            <div className="absolute w-[240px] sm:w-[320px] lg:w-[380px] aspect-square rounded-full bg-gradient-to-tr from-[#064e3b]/5 to-[#d4af37]/10 z-0 shadow-inner flex items-center justify-center overflow-hidden">
              <div className="absolute inset-4 rounded-full bg-white opacity-[0.4]" />
            </div>

            {/* Actual portrait image cutout */}
            <div className="relative w-full h-full z-10 flex items-end justify-center select-none pointer-events-none">
              <Image
                src="/images/nandana-portrait.png"
                alt="B NANDANA"
                width={450}
                height={550}
                priority
                className="object-contain max-h-[380px] sm:max-h-[460px] lg:max-h-[530px]"
              />
            </div>
            
            {/* Ambient Lighting Overlay */}
            <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#FAF9F6] to-transparent z-20 pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
export default NandanaHero;
