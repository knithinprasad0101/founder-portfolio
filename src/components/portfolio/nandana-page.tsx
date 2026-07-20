"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ErrorBoundary } from "./error-boundary";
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
    }, 1500); // Brief elegant load time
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
            {/* Elegant Luxury loading spinner with FW Logo */}
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 rounded-full border border-[#064e3b]/10 border-t-[#d4af37]"
              />
              <div className="absolute w-12 h-12 flex items-center justify-center rounded-full overflow-hidden bg-white/50 backdrop-blur-sm shadow-inner">
                <Image
                  src="/images/fw-logo.png"
                  alt="FW Concepts Gold Crest"
                  width={32}
                  height={32}
                  className="object-contain"
                  priority
                />
              </div>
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
            {/* Header wrapped in ErrorBoundary */}
            <ErrorBoundary>
              <NandanaHeader founderName={nandanaData.name} />
            </ErrorBoundary>

            {/* Main Sections Stack wrapped in ErrorBoundaries */}
            <main className="flex-grow w-full relative">
              <ErrorBoundary>
                <NandanaHero
                  name={nandanaData.name}
                  role={nandanaData.role}
                  companyName={nandanaData.companyName}
                  tagline={nandanaData.tagline}
                  intro={nandanaData.intro}
                />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaAbout bio={nandanaData.aboutText} />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaVentures ventures={nandanaData.ventures} />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaLeadership leadership={nandanaData.leadership} />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaJourney journey={nandanaData.journey} />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaPhilosophy philosophy={nandanaData.philosophy} />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaGallery images={nandanaData.gallery} />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <NandanaContact
                  name={nandanaData.name}
                  role={nandanaData.role}
                  companyName={nandanaData.companyName}
                  email={nandanaData.email}
                />
              </ErrorBoundary>
            </main>

            {/* Footer wrapped in ErrorBoundary */}
            <ErrorBoundary>
              <NandanaFooter
                companyName={nandanaData.companyName}
                role={nandanaData.role}
              />
            </ErrorBoundary>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default NandanaPage;
