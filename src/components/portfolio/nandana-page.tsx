"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NandanaHeader } from "./nandana-header";
import { NandanaHero } from "./nandana-hero";
import { NandanaAbout } from "./nandana-about";
import { NandanaVentures } from "./nandana-ventures";
import { NandanaLeadership } from "./nandana-leadership";
import { NandanaJourney } from "./nandana-journey";
import { NandanaPhilosophy } from "./nandana-philosophy";
import { NandanaGallery } from "./nandana-gallery";
import { NandanaContact } from "./nandana-contact";
import { NandanaFooter } from "./nandana-footer";
import { nandanaData } from "@/data/nandana";

export function NandanaPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); // Elegant brief load
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#064e3b] font-sans antialiased overflow-x-hidden selection:bg-[#064e3b] selection:text-white">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#FAF9F6] z-[9999] flex flex-col items-center justify-center gap-6"
          >
            {/* Elegant Luxury loading spinner */}
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border border-[#064e3b]/10 border-t-[#d4af37]"
              />
              <span className="absolute text-[10px] font-bold tracking-[0.2em] text-[#064e3b] uppercase">FW</span>
            </div>
            
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-bold tracking-[0.25em] text-[#064e3b] uppercase">
                B NANDANA
              </span>
              <span className="text-[9px] tracking-[0.2em] text-[#d4af37] font-semibold uppercase">
                FW Concepts
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col min-h-screen w-full relative"
          >
            {/* Header */}
            <NandanaHeader founderName={nandanaData.name} />

            {/* Main Sections Stack */}
            <main className="flex-grow w-full relative">
              
              <NandanaHero
                name={nandanaData.name}
                role={nandanaData.role}
                companyName={nandanaData.companyName}
                tagline={nandanaData.tagline}
                intro={nandanaData.intro}
              />
              
              <NandanaAbout bio={nandanaData.aboutText} />
              
              <NandanaVentures ventures={nandanaData.ventures} />
              
              <NandanaLeadership leadership={nandanaData.leadership} />
              
              <NandanaJourney journey={nandanaData.journey} />
              
              <NandanaPhilosophy philosophy={nandanaData.philosophy} />
              
              <NandanaGallery images={nandanaData.gallery} />
              
              <NandanaContact
                name={nandanaData.name}
                role={nandanaData.role}
                companyName={nandanaData.companyName}
                email={nandanaData.email}
              />
            </main>

            {/* Footer */}
            <NandanaFooter
              companyName={nandanaData.companyName}
              role={nandanaData.role}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default NandanaPage;
