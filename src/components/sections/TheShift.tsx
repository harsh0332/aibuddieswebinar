"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { AlertCircle, TrendingUp, DollarSign, Check } from "lucide-react";

export const TheShift: React.FC = () => {
  const insights = [
    {
      id: 1,
      icon: DollarSign,
      stat: "₹2K – ₹5K",
      label: "Per Creative",
      text: "Brands are paying ₹2,000–₹5,000 per AI ad creative — and can't find people who can make them.",
    },
    {
      id: 2,
      icon: TrendingUp,
      stat: "₹10K – ₹50K",
      label: "Monthly Retainer",
      text: "Businesses want AI voice agents & WhatsApp automation — and pay ₹10,000–₹50,000/month for it.",
    },
    {
      id: 3,
      icon: AlertCircle,
      stat: "3X Rates",
      label: "Freelancer Premium",
      text: "Freelancers who learned these skills 6 months ago are now charging 3x their old rates.",
    },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-violet/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan mb-3 inline-block bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20">
          The Opportunity Shift
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          Everyone Is Watching AI Reels. <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-brand-gradient">Almost Nobody</span> Can Actually DO This 👇
        </h2>
      </div>

      {/* 3-Column Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16 px-4">
        {insights.map((item, idx) => (
          <GlassCard key={item.id} animate={true} delay={idx * 0.1} className="h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-10 w-10 rounded-xl bg-brand-violet/10 border border-brand-violet/20 flex items-center justify-center text-brand-cyan">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-brand-text-body/65 block">{item.label}</span>
                <span className="text-3xl font-heading font-black text-brand-lime tracking-tight block mt-0.5">{item.stat}</span>
              </div>
              <p className="text-sm text-brand-text-body leading-relaxed">{item.text}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Option A vs Option B Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16 px-4">
        
        {/* Option A Card (Muted Gray) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-6 md:p-8 bg-white/[0.01] border border-white/5 opacity-70 flex flex-col justify-between relative overflow-hidden"
        >
          <div>
            <div className="flex items-center space-x-2 text-white/40 mb-4">
              <span className="text-xs font-mono font-bold tracking-wider uppercase bg-white/5 px-2.5 py-0.5 rounded border border-white/5">Option A</span>
              <span className="font-heading font-bold text-sm">Keep Scrolling</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-white/80 mb-4">Do What You Always Did</h3>
            <ul className="space-y-3.5 mb-8">
              {[
                "Watch 100s of reels without building a single project",
                "Save tutorials on YouTube that you never watch again",
                "Ignore prompt engineering and basic automation steps",
                "Stay stuck with the same skillset & income next year",
              ].map((line) => (
                <li key={line} className="flex items-start space-x-2.5 text-xs text-brand-text-body/70">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <span className="text-[10px] font-mono text-brand-text-body/40">Result: Same monthly income</span>
        </motion.div>

        {/* Option B Card (Glowing Gradient) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-6 md:p-8 glass-card-border border-brand-cyan/20 bg-white/[0.03] shadow-[0_0_35px_rgba(124,58,237,0.08)] flex flex-col justify-between relative overflow-hidden group hover:border-brand-cyan/40 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none" />
          
          <div>
            <div className="flex items-center space-x-2 text-brand-cyan mb-4">
              <span className="text-xs font-mono font-bold tracking-wider uppercase bg-brand-cyan/10 px-2.5 py-0.5 rounded border border-brand-cyan/25">Option B</span>
              <span className="font-heading font-bold text-sm text-white">Build It LIVE With Us</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-white mb-4 flex items-center gap-1.5">
              <span>Grab The AI Creator Stack</span>
              <span className="animate-pulse">🔥</span>
            </h3>
            <ul className="space-y-3.5 mb-8">
              {[
                "3 Hours of practical, direct Zoom screen building",
                "Deploy 6 active money-making skills inside 1 workshop",
                "Generate real portfolios, avatars & agents you keep",
                "A crystal clear execution path to your first paying client",
              ].map((line) => (
                <li key={line} className="flex items-start space-x-2.5 text-xs text-white">
                  <Check className="h-4 w-4 text-brand-lime shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <span className="text-[10px] font-mono text-brand-lime font-bold">Result: Launch your AI side business</span>
            <span className="text-xs text-brand-cyan font-bold animate-pulse">Chosen by 94% →</span>
          </div>
        </motion.div>
      </div>

      {/* Section CTA */}
      <div className="max-w-md mx-auto text-center px-4">
        <a
          href={WORKSHOP_CONFIG.razorpayLink}
          onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
          className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] select-none text-center"
        >
          I&apos;m choosing Option B → ₹{WORKSHOP_CONFIG.price}
        </a>
        <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80">
          ⚡ Immediate access to confirmation & resources
        </p>
      </div>

    </section>
  );
};

export default TheShift;
