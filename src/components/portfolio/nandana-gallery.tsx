"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkle, Maximize2, X } from "lucide-react";
import Image from "next/image";

interface GalleryProps {
  images: string[];
}

export function NandanaGallery({ images }: GalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Gallery items metadata for a premium layout
  const items = [
    {
      src: images[0] || "/images/consultancy.jpg",
      title: "Education Consultancy Logo",
      tag: "Guiding Minds, Building Futures",
    },
    {
      src: images[1] || "/images/soda-bottle.png",
      title: "JS Pride Goli Soda",
      tag: "Authentic Indian Soda Brand",
    },
    {
      src: images[2] || "/images/resort.png",
      title: "FW Resorts Cabin",
      tag: "Luxury Hospitality & Nature Escape",
    },
  ];

  return (
    <section id="gallery" className="relative py-24 bg-[#FAF9F6] px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkle size={14} className="text-[#d4af37]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase">
              Showcase
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#064e3b] mb-4 font-normal">
            Corporate Gallery
          </h2>
          <p className="text-sm text-[#064e3b]/70 max-w-xl font-light">
            Visual representations of our core assets, product designs, and corporate brands.
          </p>
          <div className="w-12 h-[1px] bg-[#d4af37] mt-6" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => setSelectedIdx(idx)}
              className="group relative cursor-pointer aspect-[4/3] rounded-3xl overflow-hidden bg-stone-100 border border-[#064e3b]/5 hover:shadow-xl transition-all duration-300 select-none"
            >
              {/* Image */}
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Premium Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#064e3b]/85 via-[#064e3b]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <div className="flex items-center justify-between gap-3 text-white">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#d4af37] block mb-1">
                      {item.tag}
                    </span>
                    <h3 className="text-lg font-serif font-light tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <Maximize2 size={12} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Bottom Edge Subtle indicator */}
              <div className="absolute bottom-0 inset-x-0 h-1 bg-[#d4af37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
            onClick={() => setSelectedIdx(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors z-[1000]"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-4xl w-full max-h-[85vh] aspect-[16/10] sm:aspect-auto sm:h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10 select-none"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={items[selectedIdx].src}
                alt={items[selectedIdx].title}
                fill
                className="object-contain bg-black"
                priority
              />
              
              {/* Bottom Info Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 to-transparent p-6 text-white flex flex-col pt-16">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#d4af37] uppercase mb-1">
                  {items[selectedIdx].tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-light">
                  {items[selectedIdx].title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
export default NandanaGallery;
