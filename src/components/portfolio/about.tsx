"use client";

import React from "react";
import { motion } from "framer-motion";

interface AboutProps {
  bio: string;
}

export function About({ bio }: AboutProps) {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/40">
      {/* Background glow bloom */}
      <div className="glow-spot w-[350px] h-[350px] bg-slate-400/5 dark:bg-slate-800/10 bottom-0 left-0" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Eyebrow label */}
          <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4 block">
            Biography
          </span>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-8 uppercase tracking-tight">
            About The Founder
          </h2>

          {/* Luxury Divider */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-[1px] bg-slate-300 dark:bg-slate-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <div className="w-12 h-[1px] bg-slate-300 dark:bg-slate-700" />
          </div>

          {/* Biography text block */}
          <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-200 leading-relaxed font-light max-w-3xl mx-auto italic">
            &ldquo;{bio}&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
