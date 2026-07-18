"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkle, Calendar } from "lucide-react";
import { JourneyMilestone } from "@/data/nandana";

interface JourneyProps {
  journey: JourneyMilestone[];
}

export function NandanaJourney({ journey }: JourneyProps) {
  return (
    <section id="journey" className="relative py-24 bg-[#FAF9F6] px-6 md:px-12 overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-[#064e3b]/[0.02] filter blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-[#d4af37]/[0.02] filter blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkle size={14} className="text-[#d4af37]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase">
              Milestones
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#064e3b] mb-4 font-normal">
            Executive Journey
          </h2>
          <p className="text-sm text-[#064e3b]/70 max-w-xl font-light">
            A vertical timeline showcasing the growth, leadership, and milestones of B Nandana.
          </p>
          <div className="w-12 h-[1px] bg-[#d4af37] mt-6" />
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l border-[#064e3b]/10 ml-4 sm:ml-32 pl-8 sm:pl-16 space-y-16">
          {journey.map((milestone, idx) => (
            <motion.div
              key={milestone.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[41px] sm:-left-[73px] top-1.5 w-6 h-6 rounded-full border-4 border-white bg-[#064e3b] shadow-sm flex items-center justify-center group-hover:bg-[#d4af37] group-hover:scale-110 transition-all duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              {/* Side Date Tag (Desktop only) */}
              <div className="hidden sm:block absolute -left-[200px] top-2 w-32 text-right">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#d4af37] uppercase bg-white border border-[#d4af37]/20 px-3 py-1 rounded-full shadow-sm">
                  {milestone.year}
                </span>
              </div>

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#064e3b]/5 hover:border-[#d4af37]/20 shadow-sm transition-all duration-300">
                {/* Mobile Date Tag (visible on mobile only) */}
                <div className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] mb-3 select-none">
                  <Calendar size={10} />
                  <span className="text-[9px] font-bold uppercase tracking-wider">
                    {milestone.year}
                  </span>
                </div>

                {/* Milestone Subtitle */}
                <span className="text-[10px] font-bold tracking-widest text-[#d4af37] uppercase block mb-1">
                  {milestone.subtitle}
                </span>

                {/* Milestone Title */}
                <h3 className="text-xl font-serif text-[#064e3b] font-normal mb-3 group-hover:text-[#d4af37] transition-colors">
                  {milestone.title}
                </h3>

                {/* Milestone Description */}
                <p className="text-xs sm:text-sm text-[#064e3b]/70 leading-relaxed font-light font-sans">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
export default NandanaJourney;
