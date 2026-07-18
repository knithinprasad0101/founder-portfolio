"use client";

import React from "react";
import { motion } from "framer-motion";
import { Milestone } from "lucide-react";
import { JourneyMilestone } from "@/data/founder";

interface JourneyProps {
  journey: JourneyMilestone[];
}

export function Journey({ journey }: JourneyProps) {
  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-white dark:bg-[#0b0f19]">
      {/* Background glow highlights */}
      <div className="glow-spot w-[350px] h-[350px] bg-amber-500/5 dark:bg-amber-500/10 top-1/4 left-10" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4 block">
            Milestones
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-tight">
            Founder Journey
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mt-6" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-slate-200 dark:border-slate-800/80 ml-4 md:ml-32 pl-8 md:pl-16 space-y-16">
          {journey.map((milestone, index) => {
            return (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline node icon */}
                <span className="absolute -left-[48px] md:-left-[80px] top-0.5 flex items-center justify-center w-8 h-8 rounded-full border border-amber-500/30 bg-slate-900 dark:bg-slate-950 text-amber-500 shadow-md">
                  <Milestone size={14} />
                </span>

                {/* Left side static date/phase label (Desktop only) */}
                <div className="hidden md:block absolute -left-[200px] top-1.5 w-36 text-right">
                  <span className="text-[10px] tracking-widest text-amber-500 dark:text-amber-400 font-bold uppercase">
                    Phase 0{index + 1}
                  </span>
                  {milestone.subtitle && (
                    <p className="text-[9px] text-slate-400 uppercase tracking-wider mt-0.5">
                      {milestone.subtitle}
                    </p>
                  )}
                </div>

                {/* Timeline content card */}
                <div className="glass-card p-6 md:p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 relative group hover:border-amber-500/20 transition-all duration-300">
                  <span className="md:hidden text-[9px] tracking-widest text-amber-500 font-bold uppercase mb-2 block">
                    Phase 0{index + 1} &bull; {milestone.subtitle}
                  </span>
                  
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-slate-50 mb-3 uppercase tracking-wide">
                    {milestone.title}
                  </h3>
                  
                  {milestone.description && (
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light">
                      {milestone.description}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
