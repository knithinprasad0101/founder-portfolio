"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Users, Sparkles, ArrowUpRight, Shield, Layers, Sparkle } from "lucide-react";
import { PhilosophyItem } from "@/data/nandana";

interface PhilosophyProps {
  philosophy: PhilosophyItem[];
}

export function NandanaPhilosophy({ philosophy }: PhilosophyProps) {
  // Map string to React Node
  const renderIcon = (iconName: string) => {
    const props = { size: 22, className: "text-[#064e3b]" };
    switch (iconName) {
      case "Compass":
        return <Compass {...props} />;
      case "Users":
        return <Users {...props} />;
      case "Sparkles":
        return <Sparkles {...props} />;
      case "ArrowUpRight":
        return <ArrowUpRight {...props} />;
      case "Shield":
        return <Shield {...props} />;
      case "Layers":
        return <Layers {...props} />;
      default:
        return <Sparkle {...props} />;
    }
  };

  return (
    <section id="philosophy" className="relative py-24 bg-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkle size={14} className="text-[#064e3b]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#064e3b] uppercase">
              Vision & Beliefs
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#064e3b] mb-4 font-normal">
            Leadership Philosophy
          </h2>
          <p className="text-sm text-[#064e3b]/70 max-w-xl font-light">
            Core principles that dictate decision-making, strategic scaling, and societal impact.
          </p>
          <div className="w-12 h-[1px] bg-[#d4af37] mt-6" />
        </div>

        {/* 3x2 Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {philosophy.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ 
                y: -6,
                borderColor: "rgba(212, 175, 55, 0.4)",
                boxShadow: "0 15px 30px -10px rgba(6, 78, 59, 0.04)"
              }}
              className="group p-8 rounded-3xl bg-[#FAF9F6] border border-[#064e3b]/5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Corner Accent Graphic */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#d4af37]/5 to-transparent rounded-tr-3xl pointer-events-none group-hover:from-[#d4af37]/10 transition-colors" />

              <div>
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-full bg-[#064e3b]/5 flex items-center justify-center mb-6 group-hover:bg-[#064e3b]/10 transition-all duration-300">
                  {renderIcon(item.icon)}
                </div>

                {/* Title */}
                <h3 className="text-lg font-serif text-[#064e3b] mb-3 font-normal tracking-wide group-hover:text-[#d4af37] transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#064e3b]/70 leading-relaxed font-light font-sans">
                  {item.description}
                </p>
              </div>

              {/* Bottom line decorator */}
              <div className="w-6 h-[1.5px] bg-[#d4af37]/20 group-hover:w-12 group-hover:bg-[#d4af37] transition-all duration-300 mt-6" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
export default NandanaPhilosophy;
