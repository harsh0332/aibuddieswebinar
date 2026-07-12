"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { ArrowUpRight, MessageSquare, Target, Settings, ShieldCheck } from "lucide-react";

export const CaseStudies: React.FC = () => {
  const cases = [
    {
      id: 1,
      title: "Hinglish AI Voice Agent",
      client: "D2C Beauty Brand",
      metric: "94% Confirmed",
      icon: MessageSquare,
      desc: "AI voice agent making order-confirmation calls for a D2C beauty brand — in fluent Hinglish, replacing human agent scaling issues.",
    },
    {
      id: 2,
      title: "Lead Funnel Automation",
      client: "National Talent Event",
      metric: "12,000+ Leads/Day",
      icon: Settings,
      desc: "Full WhatsApp automation + payment funnel for a national talent-hunt event — thousands of payment validations processed without a single crash.",
    },
    {
      id: 3,
      title: "AI Media Buying Stack",
      client: "Food & Fashion Brands",
      metric: "3.4X ROAS",
      icon: Target,
      desc: "Meta Ads + AI creatives for D2C food & fashion brands — managed monthly ad budgets in lakhs while generating high-CTR creative winners.",
    },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan mb-3 inline-block bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20">
          Agency Work Proof
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          We Don&apos;t Just Teach This. <br />
          We Get <span className="text-transparent bg-clip-text bg-brand-gradient">PAID</span> To Do This.
        </h2>
      </div>

      {/* 3 Case Study Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12 px-4">
        {cases.map((c, idx) => (
          <GlassCard key={c.id} animate={true} delay={idx * 0.1} className="h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-cyan">
                  <c.icon className="h-4.5 w-4.5" />
                </div>
                <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded-full border border-brand-lime/20 flex items-center gap-0.5">
                  {c.metric} <ArrowUpRight className="h-2 w-2" />
                </span>
              </div>
              
              <div>
                <span className="text-[10px] font-bold text-brand-text-body/60 uppercase tracking-widest block">{c.client}</span>
                <h3 className="font-heading font-extrabold text-lg text-white mt-0.5">{c.title}</h3>
              </div>
              
              <p className="text-xs sm:text-sm text-brand-text-body leading-relaxed">{c.desc}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Bold Statement strip & CTA */}
      <div className="max-w-2xl mx-auto px-4 text-center space-y-8 mt-12">
        <p className="font-heading font-bold text-base md:text-xl text-white max-w-lg mx-auto leading-relaxed">
          &ldquo;Jo hum clients ke liye <span className="text-brand-lime font-black">₹50,000+</span> mein karte hain, <span className="text-transparent bg-clip-text bg-brand-gradient">wahi system</span> hum aapko sikhayenge.&rdquo;
        </p>

        {/* CTA Button */}
        <div className="max-w-md mx-auto">
          <a
            href={WORKSHOP_CONFIG.razorpayLink}
            onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
            className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] select-none text-center"
          >
            Learn This Real System for ₹{WORKSHOP_CONFIG.price} →
          </a>
          <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80 flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
            <span>Secure Checkout • Lifetime access to case templates</span>
          </p>
        </div>
      </div>

    </section>
  );
};

export default CaseStudies;
