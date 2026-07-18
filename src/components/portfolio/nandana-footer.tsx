"use client";

import React from "react";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import Image from "next/image";

interface FooterProps {
  companyName: string;
  role: string;
}

export function NandanaFooter({ companyName, role }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { platform: "LinkedIn", icon: <Linkedin size={14} />, url: "#", enabled: false },
    { platform: "Twitter", icon: <Twitter size={14} />, url: "#", enabled: false },
    { platform: "Instagram", icon: <Instagram size={14} />, url: "#", enabled: false },
  ];

  return (
    <footer className="bg-[#FAF9F6] border-t border-[#064e3b]/5 py-12 px-6 md:px-12 select-none relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand details */}
        <div className="flex items-center gap-3">
          <div className="relative w-7 h-7 rounded-full bg-[#064e3b] flex items-center justify-center overflow-hidden">
            <Image
              src="/images/fw-logo.png"
              alt="FW Concepts Gold Crest"
              width={16}
              height={16}
              className="object-contain filter invert brightness-200"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#064e3b] uppercase">
              {companyName}
            </span>
            <span className="text-[8px] tracking-[0.15em] text-[#d4af37] font-semibold uppercase mt-0.5">
              Corporate Portfolio
            </span>
          </div>
        </div>

        {/* Copyright & Info */}
        <div className="text-center md:text-left flex flex-col items-center md:items-start gap-1">
          <span className="text-[9px] font-bold tracking-widest text-[#064e3b]/50 uppercase">
            {role} &bull; {companyName}
          </span>
          <p className="text-[10px] text-[#064e3b]/60 font-light font-sans">
            &copy; {currentYear} FW Concepts Business Group. All Rights Reserved.
          </p>
        </div>

        {/* Social Links (placeholders) */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              onClick={(e) => {
                if (!link.enabled) {
                  e.preventDefault();
                }
              }}
              className={`w-8 h-8 rounded-full border border-[#064e3b]/10 hover:border-[#064e3b]/35 flex items-center justify-center text-[#064e3b] hover:text-[#d4af37] transition-all ${
                !link.enabled ? "cursor-not-allowed opacity-35" : ""
              }`}
              title={`${link.platform} (Coming Soon)`}
              aria-label={`Visit ${link.platform}`}
            >
              {link.icon}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}
export default NandanaFooter;
