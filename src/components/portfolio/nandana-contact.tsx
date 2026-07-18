"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, Send, Check } from "lucide-react";

interface ContactProps {
  name: string;
  role: string;
  companyName: string;
  email: string;
}

export function NandanaContact({ name, role, companyName, email }: ContactProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", message: "" });
      // Reset sent banner after 4 seconds
      setTimeout(() => setIsSent(false), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-white px-6 md:px-12 overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-3/4 w-[400px] h-[400px] rounded-full bg-[#064e3b]/[0.02] filter blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch relative z-10">
        
        {/* Left Side: Contact Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-[#FAF9F6] border border-[#064e3b]/5 relative overflow-hidden"
        >
          {/* Subtle gold line pattern on bottom left */}
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#d4af37]/5 to-transparent rounded-tr-full pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles size={14} className="text-[#064e3b]" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#064e3b] uppercase">
                Get In Touch
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif text-[#064e3b] mb-4 font-normal leading-tight">
              Let&apos;s Begin the Conversation
            </h2>

            <p className="text-xs sm:text-sm text-[#064e3b]/75 leading-relaxed font-light font-sans mb-8">
              Discussing admissions guidance, educational partnerships, beverage distribution, or hospitality expansion.
            </p>
          </div>

          <div className="space-y-6 mt-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-[#064e3b]/5 shadow-sm flex items-center justify-center">
                <Mail size={16} className="text-[#d4af37]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-widest text-[#d4af37] uppercase">
                  Direct Email
                </span>
                <a 
                  href={`mailto:${email}`}
                  className="text-sm font-semibold text-[#064e3b] hover:text-[#d4af37] transition-colors"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="border-t border-[#064e3b]/5 pt-6 mt-4">
              <span className="text-[9px] font-bold tracking-widest text-[#064e3b]/45 uppercase block mb-1">
                EXECUTIVE COORDINATION
              </span>
              <p className="text-xs text-[#064e3b]/70 font-light leading-relaxed">
                {name}<br />
                {role}<br />
                {companyName} Division Office
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-[#d4af37]/20 shadow-sm flex flex-col justify-center"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label htmlFor="form-name" className="text-[10px] font-bold tracking-widest text-[#064e3b]/70 uppercase mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="form-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#064e3b]/5 text-[#064e3b] text-sm focus:outline-none focus:border-[#064e3b] focus:ring-1 focus:ring-[#064e3b] transition-all font-sans"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="form-email" className="text-[10px] font-bold tracking-widest text-[#064e3b]/70 uppercase mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="form-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#064e3b]/5 text-[#064e3b] text-sm focus:outline-none focus:border-[#064e3b] focus:ring-1 focus:ring-[#064e3b] transition-all font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="form-message" className="text-[10px] font-bold tracking-widest text-[#064e3b]/70 uppercase mb-2">
                Your Message
              </label>
              <textarea
                id="form-message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your inquiry..."
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#064e3b]/5 text-[#064e3b] text-sm focus:outline-none focus:border-[#064e3b] focus:ring-1 focus:ring-[#064e3b] transition-all font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSent}
              className={`w-full py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                isSent 
                  ? "bg-emerald-600 text-white" 
                  : "bg-[#064e3b] text-white hover:bg-[#0b5c46] shadow-md shadow-[#064e3b]/10"
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </>
              ) : isSent ? (
                <>
                  <Check size={14} />
                  Message Sent Successfully
                </>
              ) : (
                <>
                  <Send size={12} />
                  Send Executive Message
                </>
              )}
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
export default NandanaContact;
