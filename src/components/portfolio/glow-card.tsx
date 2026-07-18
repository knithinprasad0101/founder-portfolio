"use client";

import React, { useRef, useState, forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlowCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export const GlowCard = forwardRef<HTMLDivElement, GlowCardProps>(
  ({ children, className = "", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLDivElement | null>(null);
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!localRef.current) return;
      const { clientX, clientY } = e;
      const { left, top } = localRef.current.getBoundingClientRect();
      setCoords({
        x: clientX - left,
        y: clientY - top,
      });
    };

    const setRefs = (node: HTMLDivElement | null) => {
      // Keep track of the local DOM reference for coordinates calculation
      localRef.current = node;

      // Safely forward reference to parent wrappers if supplied
      if (forwardedRef) {
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else {
          const mutableRef = forwardedRef as React.MutableRefObject<HTMLDivElement | null>;
          mutableRef.current = node;
        }
      }
    };

    return (
      <motion.div
        ref={setRefs}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`glass-card rounded-3xl relative overflow-hidden group border border-slate-200 dark:border-slate-800 transition-all duration-300 ${className}`}
        {...props}
      >
        {/* Background radial gradient glow (amber/yellow) */}
        {isHovered && (
          <div
            className="absolute pointer-events-none transition-opacity duration-300 opacity-100 dark:opacity-60"
            style={{
              width: "350px",
              height: "350px",
              background: "radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)",
              top: coords.y - 175,
              left: coords.x - 175,
              transform: "translate3d(0, 0, 0)",
              filter: "blur(30px)",
              zIndex: 0,
            }}
          />
        )}

        {/* Dynamic border lighting gradient */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl"
            style={{
              border: "1px solid rgba(245,158,11,0.25)",
              maskImage: `radial-gradient(circle 120px at ${coords.x}px ${coords.y}px, black, transparent)`,
              WebkitMaskImage: `radial-gradient(circle 120px at ${coords.x}px ${coords.y}px, black, transparent)`,
              zIndex: 1,
            }}
          />
        )}

        {/* Actual Content Container */}
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </motion.div>
    );
  }
);

GlowCard.displayName = "GlowCard";
export default GlowCard;
