"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Eye, Award, BookOpen, ShieldCheck, TrendingUp, Sparkle } from "lucide-react";
import { ValueCard } from "@/data/nandana";

interface LeadershipProps {
  leadership: ValueCard[];
}

export function NandanaLeadership({ leadership }: LeadershipProps) {
  // Map string to React Node
  const renderIcon = (iconName: string) => {
    const props = { size: 24, className: "text-[#d4af37]" };
    switch (iconName) {
      case "Lightbulb":
        return <Lightbulb {...props} />;
      case "Eye":
        return <Eye {...props} />;
      case "Award":
        return <Award {...props} />;
      case "BookOpen":
        return <BookOpen {...props} />;
      case "ShieldCheck":
        return <ShieldCheck {...props} />;
      case "TrendingUp":
        return <TrendingUp {...props} />;
      default:
        return <Sparkle {...props} />;
    }
  };

  return (
    <section id="leadership" className="relative py-24 bg-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkle size={14} className="text-[#064e3b]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#064e3b] uppercase">
              Core Principles
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#064e3b] mb-4 font-normal">
            Executive Leadership
          </h2>
          <p className="text-sm text-[#064e3b]/70 max-w-xl font-light">
            The values and goals that guide our vision, business growth, and services at FW Concepts.
          </p>
          <div className="w-12 h-[1px] bg-[#d4af37] mt-6" />
        </div>

        {/* 6-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leadership.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px -15px rgba(6, 78, 59, 0.05)"
              }}
              className="group p-8 rounded-3xl bg-[#FAF9F6] border border-[#064e3b]/5 hover:border-[#d4af37]/35 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Glow Ring */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#d4af37]/5 rounded-full filter blur-xl group-hover:bg-[#d4af37]/10 transition-colors" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#064e3b]/5 shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {renderIcon(item.icon)}
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif text-[#064e3b] mb-3 font-normal tracking-wide group-hover:text-[#d4af37] transition-colors duration-300">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#064e3b]/70 leading-relaxed font-light font-sans">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
export default NandanaLeadership;
