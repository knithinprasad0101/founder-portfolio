"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Stage 1: Wait 500ms, then show logo
    const t1 = setTimeout(() => setStep(1), 500);
    // Stage 2: Wait 1500ms, start gold sweep
    const t2 = setTimeout(() => setStep(2), 1500);
    // Stage 3: Wait 2500ms, fade in FW Concepts
    const t3 = setTimeout(() => setStep(3), 2500);
    // Stage 4: Wait 3500ms, fade in Y ISSAC
    const t4 = setTimeout(() => setStep(4), 3500);
    // Stage 5: Wait 5000ms, complete loading screen
    const t5 = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090d16] text-white">
      <div className="relative flex flex-col items-center max-w-xs text-center px-4">
        {/* Gold Crest Logo Container */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-36 h-36 mb-6 overflow-hidden rounded-full p-2"
            >
              {/* Gold Crest Logo */}
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/images/fw-logo.png"
                  alt="FW Concepts Gold Crest"
                  width={140}
                  height={140}
                  className="object-contain"
                  priority
                />
              </div>

              {/* Gold Shimmer Sweep Overlay */}
              {step >= 2 && (
                <motion.div
                  initial={{ x: "-150%" }}
                  animate={{ x: "150%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent pointer-events-none"
                  style={{ skewX: "-25deg" }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Company Name */}
        <div className="h-8 mb-2 flex items-center justify-center">
          <AnimatePresence>
            {step >= 3 && (
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-lg font-light tracking-[0.25em] text-gray-300 uppercase"
              >
                FW Concepts
              </motion.h2>
            )}
          </AnimatePresence>
        </div>

        {/* Founder Name */}
        <div className="h-10 flex items-center justify-center">
          <AnimatePresence>
            {step >= 4 && (
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-2xl font-bold tracking-[0.1em] text-amber-500 uppercase"
              >
                Y ISSAC
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {/* Subtly Animated Progress Line */}
        <div className="w-48 h-[1px] bg-slate-800 mt-8 relative overflow-hidden">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 4.5, ease: "easeInOut" }}
            className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
