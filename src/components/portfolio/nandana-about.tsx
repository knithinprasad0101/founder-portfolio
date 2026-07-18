"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkle, ShieldCheck, BookOpen } from "lucide-react";

interface AboutProps {
  bio: string;
}

export function NandanaAbout({ bio }: AboutProps) {
  const highlights = [
    {
      icon: <BookOpen size={20} className="text-[#064e3b]" />,
      title: "Education Leader",
      text: "Transforming student counseling and University admissions pathing.",
    },
    {
      icon: <ShieldCheck size={20} className="text-[#064e3b]" />,
      title: "Trust & Integrity",
      text: "Upholding corporate values and student-first counseling services.",
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Subtitle, Large Title, Highlights */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkle size={14} className="text-[#d4af37]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase">
              Corporate Profile
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#064e3b] mb-6 font-normal leading-tight">
            Co-Founder & CEO of FW Concepts
          </h2>

          <div className="w-16 h-[2px] bg-[#d4af37] mb-8" />

          <p className="text-[#064e3b]/80 text-base sm:text-lg leading-relaxed mb-8 font-light">
            Leading the Education Consultancy division of FW Concepts, dedicated to helping students discover educational opportunities through innovation, trust, and personalized guidance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mt-4">
            {highlights.map((item, idx) => (
              <div 
                key={idx}
                className="flex flex-col p-5 rounded-2xl bg-[#FAF9F6] border border-[#064e3b]/5 hover:border-[#064e3b]/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#064e3b]/5 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-sm font-bold text-[#064e3b] tracking-wider uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#064e3b]/70 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Large Quotation card with gold highlights */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 flex items-center justify-center"
        >
          <div className="relative w-full max-w-lg p-8 md:p-12 rounded-3xl bg-[#FAF9F6] border border-[#d4af37]/20 shadow-sm overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-bl-full pointer-events-none" />
            <span className="absolute top-4 left-6 text-8xl font-serif text-[#d4af37]/15 select-none pointer-events-none">
              “
            </span>

            <div className="relative z-10 flex flex-col gap-6 pt-6">
              <p className="text-[#064e3b] font-serif text-lg md:text-xl italic leading-relaxed font-light">
                {bio}
              </p>
              
              <div className="flex items-center gap-4 border-t border-[#064e3b]/5 pt-6 mt-2">
                <div className="flex flex-col">
                  <span className="text-xs font-bold tracking-widest text-[#064e3b] uppercase">
                    B NANDANA
                  </span>
                  <span className="text-[10px] tracking-wider text-[#d4af37] font-semibold uppercase mt-0.5">
                    Co-Founder & CEO, FW Concepts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
export default NandanaAbout;
