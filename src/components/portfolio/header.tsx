"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { Magnetic } from "./magnetic";

interface HeaderProps {
  founderName: string;
}

export function Header({ founderName }: HeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Overview", href: "#overview" },
    { label: "Values", href: "#values" },
    { label: "Building", href: "#building" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-card py-3 border-b border-opacity-10 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo & Name */}
          <Magnetic>
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9 overflow-hidden rounded-full border border-amber-500/20 bg-slate-900 flex items-center justify-center p-1">
                <Image
                  src="/images/fw-logo.png"
                  alt="FW Concepts Logo"
                  width={32}
                  height={32}
                  className="object-contain transform transition-transform group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-wider text-slate-900 dark:text-slate-100 uppercase">
                  {founderName}
                </span>
                <span className="text-[9px] tracking-widest text-amber-500 dark:text-amber-400 font-medium uppercase">
                  FW Concepts
                </span>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Bar (Theme Toggle & Mobile Menu Button) */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            {mounted && (
              <Magnetic>
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              </Magnetic>
            )}

            {/* Mobile Menu Button */}
            <Magnetic>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-amber-500 transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-400 origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      {/* Mobile Drawer (Fullscreen overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-md md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] bg-white dark:bg-[#0b0f19] border-l border-slate-200 dark:border-slate-800 p-8 pt-24 flex flex-col gap-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col gap-6">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-sm uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:text-amber-500 dark:hover:text-amber-400 font-bold transition-colors py-2 border-b border-slate-100 dark:border-slate-800/60"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
