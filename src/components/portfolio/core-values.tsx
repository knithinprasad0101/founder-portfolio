"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { VisionValue } from "@/data/founder";

import { GlowCard } from "./glow-card";

interface CoreValuesProps {
  values: VisionValue[];
}

export function CoreValues({ values }: CoreValuesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  } as const;

  return (
    <section id="values" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/20">
      {/* Background glow highlights */}
      <div className="glow-spot w-[350px] h-[350px] bg-amber-500/5 dark:bg-amber-500/10 bottom-1/4 left-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4 block">
            Guiding Philosophy
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-tight">
            Core Values &amp; Vision
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mt-6" />
        </div>

        {/* 6-Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value) => {
            // Dynamically resolve icon component from Lucide
            const IconComponent = (Icons as unknown as Record<string, Icons.LucideIcon>)[value.icon] || Icons.HelpCircle;

            return (
              <motion.div
                key={value.title}
                variants={itemVariants}
              >
                <GlowCard className="p-8 h-full">
                  {/* Icon wrapper */}
                  <div className="text-amber-500 dark:text-amber-400 mb-6 p-4 w-14 h-14 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex items-center justify-center">
                    <IconComponent size={24} className="group-hover:rotate-6 transition-transform" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-3 uppercase tracking-wide">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light font-sans">
                    {value.description}
                  </p>
                </GlowCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
