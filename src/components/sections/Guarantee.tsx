"use client";

import React from "react";
import { ShieldCheck, MessageCircle } from "lucide-react";

export const Guarantee: React.FC = () => {
  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4">
        <div className="rounded-2xl p-6 md:p-10 glass-card-border border-brand-lime/20 bg-white/[0.02] shadow-[0_20px_45px_rgba(0,0,0,0.4)] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          
          {/* Ambient light overlay */}
          <div className="absolute -left-16 -top-16 w-32 h-32 bg-brand-lime/10 rounded-full blur-2xl pointer-events-none" />
          
          {/* Shield graphic */}
          <div className="shrink-0 flex items-center justify-center relative">
            <div className="h-20 w-20 rounded-2xl bg-brand-lime/10 border border-brand-lime/30 flex items-center justify-center text-brand-lime shadow-[0_0_20px_rgba(191,255,60,0.15)] relative z-10 animate-bounce">
              <ShieldCheck className="h-10 w-10 text-brand-lime" />
            </div>
            {/* Outer rings */}
            <div className="absolute w-28 h-28 rounded-full border border-brand-lime/15 animate-ping opacity-60 pointer-events-none" />
          </div>

          {/* Description */}
          <div className="space-y-4 text-center md:text-left flex-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-lime bg-brand-lime/10 px-2.5 py-0.5 rounded border border-brand-lime/20 w-fit inline-block">
              100% Risk Free
            </span>
            <h2 className="font-heading font-black text-2xl md:text-3xl text-white tracking-tight leading-tight">
              Our ₹9 Promise: <br className="md:hidden" />
              Love It or Get It Back
            </h2>
            <p className="text-sm md:text-base text-brand-text-body leading-relaxed">
              Attend the full workshop. If you genuinely feel it wasn&apos;t worth 100x what you paid, message us on WhatsApp — we&apos;ll refund your ₹9, no questions asked. <span className="text-white font-bold">And you KEEP all the bonuses.</span> That&apos;s how confident we are.
            </p>
            
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-brand-lime font-mono">
              <div className="flex items-center space-x-1.5">
                <MessageCircle className="h-4 w-4 text-brand-lime" />
                <span>Direct WhatsApp refund claim process</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Guarantee;
