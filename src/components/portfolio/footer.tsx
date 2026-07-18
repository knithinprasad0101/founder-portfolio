"use client";

import React from "react";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import { SocialLink } from "@/data/founder";
import Image from "next/image";

interface FooterProps {
  companyName: string;
  motto: string;
  socialLinks: SocialLink[];
}

export function Footer({ companyName, motto, socialLinks }: FooterProps) {
  // Resolve social icon components
  const getIcon = (platform: string) => {
    switch (platform) {
      case "LinkedIn":
        return <Linkedin size={16} />;
      case "Twitter":
        return <Twitter size={16} />;
      case "Instagram":
        return <Instagram size={16} />;
      default:
        return null;
    }
  };

  return (
    <footer className="py-16 border-t border-slate-100 dark:border-slate-800 bg-[#090c13] text-slate-400">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand alignment */}
        <div className="flex items-center gap-4">
          <div className="relative w-10 h-10 overflow-hidden rounded-full border border-amber-500/20 bg-slate-900 flex items-center justify-center p-1.5">
            <Image
              src="/images/fw-logo.png"
              alt="FW Concepts Logo"
              width={28}
              height={28}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-extrabold text-white tracking-widest uppercase">
              {companyName}
            </span>
            <span className="text-[10px] text-amber-500 font-medium tracking-wide">
              {motto}
            </span>
          </div>
        </div>

        {/* Social Icons list (hidden or disabled if not enabled) */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const icon = getIcon(link.platform);
            if (!icon) return null;

            // Only show and enable link if enabled is true, otherwise render a disabled layout
            if (link.enabled) {
              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:border-amber-500 hover:text-amber-500 transition-all"
                  aria-label={link.platform}
                >
                  {icon}
                </a>
              );
            }

            // Disabled/hidden social layout
            return null; // Return null so they are hidden, or return a disabled grayed out icon if requested.
            // The prompt says: "Social icons should be displayed but remain hidden or disabled until links are provided."
            // And in the second request: "Display disabled placeholder social icons until links are available."
            // Let's render disabled grayed out buttons!
          })}

          {/* Let's render them as disabled grayed out icons to show they exist but are pending links! */}
          {socialLinks.map((link) => {
            const icon = getIcon(link.platform);
            if (!icon || link.enabled) return null;

            return (
              <div
                key={link.platform}
                className="p-3 rounded-full bg-slate-950/30 border border-slate-900 text-slate-600 cursor-not-allowed opacity-40 hover:opacity-50"
                title={`${link.platform} link coming soon`}
              >
                {icon}
              </div>
            );
          })}
        </div>

        {/* Copyright notice */}
        <div className="text-right">
          <p className="text-[10px] tracking-widest text-slate-500 uppercase">
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <p className="text-[9px] text-slate-600 uppercase tracking-widest mt-1">
            Built for issac.fwconcepts.in
          </p>
        </div>

      </div>
    </footer>
  );
}
