"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden fine-grid bg-[#090d16] text-white px-6">
      {/* Ambient background glows */}
      <div className="glow-spot w-[350px] h-[350px] bg-amber-500/10 top-1/4 left-1/4" />
      <div className="glow-spot w-[350px] h-[350px] bg-slate-500/5 bottom-1/4 right-1/4" />

      {/* Branded elements */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        <div className="relative w-20 h-20 overflow-hidden rounded-full border border-amber-500/20 bg-slate-900 flex items-center justify-center p-2 mb-8 animate-float">
          <Image
            src="/images/fw-logo.png"
            alt="FW Concepts Logo"
            width={64}
            height={64}
            className="object-contain"
          />
        </div>

        <h1 className="text-8xl font-black tracking-widest text-amber-500 filter drop-shadow-[0_0_20px_rgba(245,158,11,0.2)] mb-4">
          404
        </h1>

        <h2 className="text-xl font-bold tracking-widest uppercase mb-4 text-slate-100">
          Page Not Found
        </h2>

        <div className="w-12 h-[1px] bg-amber-500/30 mb-6" />

        <p className="text-sm text-slate-400 font-light leading-relaxed mb-8">
          The requested resource is unavailable or has been relocated. Return to the main portal to explore the journey and ventures of Y ISSAC.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs tracking-wider uppercase font-bold transition-all hover:-translate-y-0.5 shadow-lg shadow-amber-500/20"
        >
          <ArrowLeft size={14} />
          Return Home
        </Link>
      </div>
    </div>
  );
}
