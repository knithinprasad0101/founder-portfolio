"use client";

import React, { useState } from "react";
import { motion as fmotion, AnimatePresence as FAnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface GalleryProps {
  images?: string[];
}

export function Gallery({ images = [] }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);

  // Requirement: Hide the section automatically if no images exist
  if (!images || images.length === 0) {
    return null;
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index !== null) {
      setIndex(index === 0 ? images.length - 1 : index - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index !== null) {
      setIndex(index === images.length - 1 ? 0 : index + 1);
    }
  };

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4 block">
            Media
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-tight">
            Photo Gallery
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mt-6" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((imgUrl, i) => (
            <fmotion.div
              key={imgUrl}
              onClick={() => setIndex(i)}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer glass-card border border-slate-200 dark:border-slate-800"
            >
              <Image
                src={imgUrl}
                alt={`Founder Gallery Image ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-[10px] tracking-wider text-white uppercase font-bold">
                  View Image
                </span>
              </div>
            </fmotion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <FAnimatePresence>
          {index !== null && (
            <fmotion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIndex(null)}
              className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4 backdrop-blur-sm"
            >
              {/* Close Button */}
              <button
                onClick={() => setIndex(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-6 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                aria-label="Previous Image"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Image container */}
              <fmotion.div
                key={index}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl max-h-[80vh] w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[index]}
                  alt={`Founder Gallery Lightbox Image ${index + 1}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  priority
                />
              </fmotion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-6 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                aria-label="Next Image"
              >
                <ChevronRight size={20} />
              </button>
            </fmotion.div>
          )}
        </FAnimatePresence>
      </div>
    </section>
  );
}
