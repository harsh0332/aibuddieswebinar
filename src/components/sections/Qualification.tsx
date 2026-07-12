"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { Check, X, ShieldCheck } from "lucide-react";

export const Qualification: React.FC = () => {
  const forYou = [
    "Freelancers & Marketers who want high-paying skill layers to charge 3x rates.",
    "Business Owners & Founders who want to automate Q&A leads and operations.",
    "Working Professionals who want to double execution speed and protect their careers.",
    "Aspiring Creators who want to launch faceless channels and automate edits.",
  ];

  const notForYou = [
    "You are looking for an overnight rich scheme that requires zero work.",
    "You cannot dedicate 3 hours of focused learning on Sunday.",
    "You only want offline video files — there is strictly NO recording shared.",
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-violet/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan mb-3 inline-block bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20">
          Target Fitment
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          Is This Live Workshop <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-brand-gradient">Really For You?</span>
        </h2>
      </div>

      {/* Side-by-side Qualifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16 px-4">
        
        {/* Column 1: This is for you if... */}
        <GlassCard animate={true} className="border-brand-cyan/20 bg-white/[0.02] text-left">
          <div className="flex items-center space-x-2.5 mb-6">
            <div className="h-7 w-7 rounded-full bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan font-black select-none">
              ✓
            </div>
            <h3 className="font-heading font-black text-lg text-white">This is for you if…</h3>
          </div>
          
          <ul className="space-y-4.5">
            {forYou.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-white">
                <Check className="h-5 w-5 text-brand-cyan shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Column 2: This is NOT for you if... */}
        <GlassCard animate={true} className="border-red-500/20 bg-white/[0.01] text-left opacity-90">
          <div className="flex items-center space-x-2.5 mb-6">
            <div className="h-7 w-7 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-500 font-black select-none">
              ✕
            </div>
            <h3 className="font-heading font-black text-lg text-white">This is NOT for you if…</h3>
          </div>
          
          <ul className="space-y-4.5">
            {notForYou.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-brand-text-body/75">
                <X className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

      </div>

      {/* CTA */}
      <div className="max-w-md mx-auto text-center px-4">
        <a
          href={WORKSHOP_CONFIG.razorpayLink}
          onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
          className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] select-none text-center"
        >
          Yes, I Fit the Profile — Register for ₹{WORKSHOP_CONFIG.price} →
        </a>
        <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80 flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
          <span>Interactive Zoom limits: 200 learners max</span>
        </p>
      </div>

    </section>
  );
};

export default Qualification;
