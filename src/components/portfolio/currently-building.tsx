"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Flame, BookmarkCheck, Hourglass } from "lucide-react";
import Image from "next/image";
import { Venture } from "@/data/founder";

import { GlowCard } from "./glow-card";

interface CurrentlyBuildingProps {
  ventures: Venture[];
}

export function CurrentlyBuilding({ ventures }: CurrentlyBuildingProps) {
  // Stagger grid cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  } as const;

  const getStatusConfig = (status: Venture["status"]) => {
    switch (status) {
      case "Active":
        return {
          icon: <Flame size={12} className="animate-pulse text-emerald-500" />,
          classes: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
          label: "Active"
        };
      case "In Development":
        return {
          icon: <Hourglass size={12} className="text-amber-500" />,
          classes: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          label: "In Development"
        };
      case "Coming Soon":
      default:
        return {
          icon: <BookmarkCheck size={12} className="text-slate-400" />,
          classes: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
          label: "Coming Soon"
        };
    }
  };

  return (
    <section id="building" className="py-24 relative overflow-hidden bg-white dark:bg-[#0b0f19]">
      {/* Background glow highlights */}
      <div className="glow-spot w-[400px] h-[400px] bg-amber-500/5 dark:bg-amber-500/10 top-0 right-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4 block">
              Active Portfolio
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-tight">
              Currently Building
            </h2>
            <div className="w-16 h-[2px] bg-amber-500 mt-6" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm font-light leading-relaxed">
            Leading the development of sustainable ventures under FW Concepts, driving commercial value and community impact.
          </p>
        </div>

        {/* Ventures Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {ventures.map((venture) => {
            const statusConfig = getStatusConfig(venture.status);

            const CardContent = (
              <GlowCard className="p-8 relative flex flex-col justify-between min-h-[340px] shadow-lg cursor-pointer group hover:border-amber-500/40">
                {/* Background Image with Dark Overlay */}
                {venture.logo && (
                  <>
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <Image
                        src={venture.logo}
                        alt={venture.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                    <div className="absolute inset-0 bg-slate-950/85 dark:bg-slate-950/90 group-hover:bg-slate-950/80 transition-colors z-0 pointer-events-none" />
                  </>
                )}

                {/* Content wrapper relative z-10 to stay on top of absolute background */}
                <div className="relative z-10 flex flex-col justify-between h-full w-full">
                  {/* Upper row: Status Chip & Link indicator */}
                  <div className="flex justify-between items-start mb-6">
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] tracking-wider uppercase font-bold ${statusConfig.classes}`}>
                      {statusConfig.icon}
                      {statusConfig.label}
                    </div>

                    {venture.link && (
                      <div
                        className="p-2 rounded-full border border-slate-200/50 dark:border-slate-800/50 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:border-amber-500 text-slate-400 transition-colors"
                      >
                        <ExternalLink size={14} />
                      </div>
                    )}
                  </div>

                  {/* Middle row: Brand Title & Details */}
                  <div className="flex-grow flex flex-col justify-center my-4">
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-50 mb-4 uppercase tracking-wide group-hover:text-amber-500 transition-colors">
                      {venture.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light">
                      {venture.description}
                    </p>
                  </div>

                  {/* Bottom row: Decorative Brand Identifier */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800/40 flex items-center justify-between">
                    <span className="text-[9px] tracking-widest text-slate-400 font-bold uppercase">
                      FW Concepts Division
                    </span>
                    
                    {/* Subtle ambient light indicator */}
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </GlowCard>
            );

            return (
              <motion.div
                key={venture.title}
                variants={itemVariants}
                className="w-full"
              >
                {venture.link ? (
                  <a
                    href={venture.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {CardContent}
                  </a>
                ) : (
                  CardContent
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
