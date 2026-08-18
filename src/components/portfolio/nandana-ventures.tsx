"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Coffee, Home, Sparkles, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Venture } from "@/data/nandana";

interface VenturesProps {
  ventures: Venture[];
}

export function NandanaVentures({ ventures }: VenturesProps) {
  // Map venture title to specific icons for a premium look
  const getIcon = (title: string) => {
    switch (title) {
      case "Education Consultancy":
        return <BookOpen size={18} className="text-[#064e3b]" />;
      case "JS Pride Goli Soda":
        return <Coffee size={18} className="text-[#064e3b]" />;
      case "FW Resorts":
        return <Home size={18} className="text-[#064e3b]" />;
      default:
        return <Sparkles size={18} className="text-[#064e3b]" />;
    }
  };

  // Map status to specific color schemes
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-[#064e3b]/5 text-[#064e3b] border-[#064e3b]/10";
      case "In Development":
        return "bg-emerald-50 text-emerald-800 border-emerald-200/50";
      case "Launching":
        return "bg-amber-50 text-amber-800 border-amber-200/50";
      case "Coming Soon":
        return "bg-stone-50 text-stone-700 border-stone-200/50";
      default:
        return "bg-slate-50 text-slate-800 border-slate-200/50";
    }
  };

  return (
    <section id="ventures" className="relative py-24 bg-[#FAF9F6] px-6 md:px-12 overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-[#064e3b]/[0.02] filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[#d4af37]/[0.03] filter blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles size={14} className="text-[#d4af37]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase">
              Current Focus
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#064e3b] mb-4 font-normal">
            Current Ventures
          </h2>
          <p className="text-sm text-[#064e3b]/70 max-w-xl font-light">
            Steering high-impact business divisions under FW Concepts, creating growth, authority, and value.
          </p>
          <div className="w-12 h-[1px] bg-[#d4af37] mt-6" />
        </div>

        {/* 3-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ventures.map((venture, idx) => (
            <motion.a
              key={venture.title}
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col h-full bg-white rounded-3xl border border-[#064e3b]/5 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#064e3b]/5 hover:border-[#d4af37]/30 cursor-pointer"
            >
              {/* Image Container with Zoom effect */}
              <div className={`relative w-full aspect-[16/10] overflow-hidden select-none ${
                venture.title === "JS Pride Goli Soda" ? "bg-white" : "bg-stone-100"
              }`}>
                <Image
                  src={venture.image}
                  alt={venture.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`transition-transform duration-700 group-hover:scale-105 ${
                    venture.title === "JS Pride Goli Soda" ? "object-contain p-2" : "object-cover"
                  }`}
                />
                {/* Soft Gradient Overlay on bottom of image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-grow p-6 relative z-10">
                {/* Header info */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#064e3b]/5 flex items-center justify-center">
                      {getIcon(venture.title)}
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-[#d4af37] uppercase">
                      FW DIVISION
                    </span>
                  </div>
                  {/* Status Badge */}
                  <span className={`text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${getStatusStyle(venture.status)}`}>
                    {venture.status}
                  </span>
                </div>

                {/* Venture Name */}
                <h3 className="text-xl font-serif text-[#064e3b] mb-1 font-normal tracking-wide group-hover:text-[#d4af37] transition-colors duration-300">
                  {venture.title}
                </h3>

                {/* Executive Role */}
                <span className="text-[10px] font-semibold tracking-wider text-[#064e3b]/55 uppercase mb-4 block">
                  {venture.role}
                </span>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#064e3b]/75 leading-relaxed font-light mb-6 flex-grow">
                  {venture.description}
                </p>

                {/* Hover Action Indicator */}
                <div className="border-t border-[#064e3b]/5 pt-4 flex items-center justify-between text-[#064e3b] group-hover:text-[#d4af37] transition-colors duration-300">
                  <span className="text-[10px] font-bold tracking-widest uppercase">Explore Division</span>
                  <ArrowUpRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Subtle gold highlight border glow */}
              <div className="absolute inset-0 rounded-3xl border border-[#d4af37]/0 group-hover:border-[#d4af37]/20 pointer-events-none transition-colors duration-300" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
export default NandanaVentures;
