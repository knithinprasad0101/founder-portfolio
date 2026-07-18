"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Activity, Compass } from "lucide-react";
import { founderData } from "@/data/founder";
import { GlowCard } from "./glow-card";

export function CompanyOverview() {
  const { companyName, companyOverview } = founderData;
  const { description, focusAreas } = companyOverview;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  } as const;

  return (
    <section id="overview" className="py-24 relative overflow-hidden bg-white dark:bg-[#0b0f19]">
      {/* Background glow highlights */}
      <div className="glow-spot w-[300px] h-[300px] bg-slate-500/5 dark:bg-slate-800/10 top-1/4 right-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Company Statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4">
              Enterprise Profile
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-tight mb-6">
              {companyName}
            </h2>
            <div className="w-16 h-[2px] bg-amber-500 mb-6" />
            <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed font-light mb-4">
              {description}
            </p>
          </motion.div>

          {/* Right panel: Current Focus Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {focusAreas.map((area, index) => {
              // Icon selector
              const icons = [<Activity key={1} />, <Layers key={2} />, <Compass key={3} />];
              const icon = icons[index % icons.length];

              return (
                <GlowCard
                  key={area}
                  variants={itemVariants}
                  className="p-6 flex flex-col justify-between aspect-square w-full"
                >
                  <div className="text-amber-500 dark:text-amber-400 mb-4 p-3 w-12 h-12 rounded-xl bg-amber-500/5 border border-amber-500/10 flex items-center justify-center">
                    {icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 uppercase tracking-wide">
                      {area.replace(" (Coming Soon)", "")}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">
                      {area.includes("Coming Soon") ? "Coming Soon" : "Core Division"}
                    </p>
                  </div>
                </GlowCard>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
export default CompanyOverview;
