"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";
import Image from "next/image";

interface HeaderProps {
  founderName: string;
}

const navItems = [
  { label: "About", href: "#about" },
  { label: "Ventures", href: "#ventures" },
  { label: "Leadership", href: "#leadership" },
  { label: "Journey", href: "#journey" },
  { label: "Philosophy", href: "#philosophy" },
];

export function NandanaHeader({ founderName }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF9F6]/85 backdrop-blur-md py-4 border-b border-[#064e3b]/10 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand/Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#064e3b] to-[#d4af37]/80 flex items-center justify-center overflow-hidden shadow-sm">
              <Image
                src="/images/fw-logo.png"
                alt="FW Concepts Logo"
                width={20}
                height={20}
                className="object-contain filter invert brightness-200"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-[0.2em] text-[#064e3b] uppercase">
                {founderName}
              </span>
              <span className="text-[9px] tracking-[0.15em] text-[#d4af37] font-semibold uppercase">
                FW Concepts
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-semibold tracking-widest text-[#064e3b]/70 hover:text-[#064e3b] uppercase transition-colors relative py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Contact Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#064e3b]/20 hover:border-[#064e3b] bg-white hover:bg-[#064e3b]/5 text-[#064e3b] text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-sm"
            >
              <Mail size={12} />
              Let&apos;s Connect
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#064e3b] hover:bg-[#064e3b]/5 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] bg-[#FAF9F6] border-b border-[#064e3b]/10 shadow-lg z-40 md:hidden flex flex-col p-6 gap-4"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold tracking-widest text-[#064e3b] uppercase py-3 border-b border-[#064e3b]/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#064e3b] text-white text-xs font-bold tracking-widest uppercase shadow-md shadow-[#064e3b]/20 mt-2"
            >
              <Mail size={14} />
              Let&apos;s Connect
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
