"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Portrait } from "./portrait";
import { Magnetic } from "./magnetic";

interface HeroProps {
  name: string;
  role: string;
  companyName: string;
  motto: string;
  intro: string;
  imageUrl?: string;
}

export function Hero({ name, role, companyName, motto, intro, imageUrl }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 30; // Max 30px offset
      const y = (clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Container animation staggering children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  } as const;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden fine-grid">
      {/* Background glow highlights (Parallax) */}
      <motion.div
        animate={{ x: mousePos.x, y: mousePos.y }}
        transition={{ type: "spring", stiffness: 60, damping: 22 }}
        className="glow-spot w-[300px] h-[300px] bg-amber-500/10 dark:bg-amber-500/15 top-1/4 left-1/4"
      />
      <motion.div
        animate={{ x: -mousePos.x, y: -mousePos.y }}
        transition={{ type: "spring", stiffness: 60, damping: 22 }}
        className="glow-spot w-[400px] h-[400px] bg-slate-500/5 dark:bg-slate-500/10 bottom-1/4 right-1/4"
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-amber-500/20 dark:bg-amber-500/30 rounded-full"
            style={{
              top: `${15 + i * 15}%`,
              left: `${10 + (i * 17) % 80}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 5 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left pane: Typography and actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="md:col-span-7 flex flex-col items-start text-left"
        >
          {/* Subtitle / Company Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 mb-6 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[10px] tracking-widest text-slate-500 dark:text-slate-400 font-bold uppercase">
              {role} &bull; {companyName}
            </span>
          </motion.div>

          {/* Hero Name / Headings */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 mb-2 uppercase"
          >
            {name}
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-lg sm:text-xl md:text-2xl font-light tracking-wide text-amber-600 dark:text-amber-500 uppercase mb-6"
          >
            {motto}
          </motion.h2>

          {/* Intro Description */}
          <motion.p
            variants={itemVariants}
            className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-xl mb-8 font-light"
          >
            {intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Magnetic>
              <a
                href="#journey"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs tracking-wider uppercase font-bold transition-all hover:-translate-y-0.5 shadow-lg shadow-amber-500/20 active:translate-y-0 w-full sm:w-auto"
              >
                Explore Journey
                <ArrowRight size={14} />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 text-xs tracking-wider uppercase font-bold transition-all hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Contact
                <Mail size={14} />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right pane: Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="md:col-span-5 flex items-center justify-center"
        >
          <Portrait imageUrl={imageUrl} name={name} />
        </motion.div>
      </div>
    </section>
  );
}
