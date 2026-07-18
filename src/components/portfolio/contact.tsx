"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Check } from "lucide-react";
import { GlowCard } from "./glow-card";
import { Magnetic } from "./magnetic";

interface ContactProps {
  name: string;
  role: string;
  companyName: string;
  email: string;
}

export function Contact({ name, role, companyName, email }: ContactProps) {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    // Prefill mailto link and trigger
    const subject = encodeURIComponent(`Inquiry from Portfolio - ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/10">
      {/* Background glow highlights */}
      <div className="glow-spot w-[350px] h-[350px] bg-amber-500/5 dark:bg-amber-500/10 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.3em] text-amber-500 dark:text-amber-400 font-bold uppercase mb-4 block">
            Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-tight">
            Contact
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <GlowCard className="p-8 md:p-10 flex flex-col justify-between h-full">
              <div>
              <span className="text-[9px] tracking-widest text-slate-400 font-bold uppercase mb-2 block">
                Executive Representative
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-50 uppercase tracking-wide mb-1">
                {name}
              </h3>
              <p className="text-sm font-semibold text-amber-500 dark:text-amber-400 uppercase tracking-wider mb-6">
                {role}, {companyName}
              </p>
              
              <div className="w-12 h-[1px] bg-slate-200 dark:bg-slate-800 mb-8" />
              
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-light mb-8">
                For partnerships, investment discussions, and venture inquiries, please get in touch. We will respond as promptly as possible.
              </p>
            </div>

              {/* Direct Email Link card */}
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/20 hover:border-amber-500/30 transition-all group"
              >
                <div className="p-3 rounded-xl bg-amber-500/5 text-amber-500 border border-amber-500/10 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Mail size={16} />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[9px] tracking-widest text-slate-400 font-bold uppercase mb-0.5">
                    Direct Email
                  </span>
                  <span className="text-sm text-slate-800 dark:text-slate-200 font-medium truncate">
                    {email}
                  </span>
                </div>
              </a>
            </GlowCard>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <GlowCard className="p-8 md:p-10 h-full">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="form-name" className="block text-[10px] tracking-widest text-slate-400 font-bold uppercase mb-2">
                    Your Name
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="form-email" className="block text-[10px] tracking-widest text-slate-400 font-bold uppercase mb-2">
                    Your Email
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="form-message" className="block text-[10px] tracking-widest text-slate-400 font-bold uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    placeholder="Introduce your project or inquiry..."
                  />
                </div>

                <Magnetic>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs tracking-wider uppercase font-bold transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
                  >
                    {submitted ? (
                      <>
                        Sent Successfully
                        <Check size={14} />
                      </>
                    ) : (
                      <>
                        Send Email
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </Magnetic>
              </form>
            </GlowCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
