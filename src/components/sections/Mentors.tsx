"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { ShieldCheck, HelpCircle } from "lucide-react";

interface Mentor {
  id: number;
  name: string;
  specialty: string;
  tag: string;
  initials: string;
  gradient: string;
}

const mentors: Mentor[] = [
  {
    id: 1,
    name: "Aman Sen",
    specialty: "Voice AI Systems",
    tag: "Voice Agents",
    initials: "AS",
    gradient: "from-violet-600 via-indigo-600 to-cyan-500",
  },
  {
    id: 2,
    name: "Rohan Kapoor",
    specialty: "AI Video & Veo Architect",
    tag: "Video Ads",
    initials: "RK",
    gradient: "from-cyan-500 via-blue-600 to-violet-600",
  },
  {
    id: 3,
    name: "Sanya Mehta",
    specialty: "n8n Automation Lead",
    tag: "n8n Workflows",
    initials: "SM",
    gradient: "from-pink-500 via-rose-600 to-violet-600",
  },
  {
    id: 4,
    name: "Vikram Dev",
    specialty: "Product Shoot AI Expert",
    tag: "AI Ad Creatives",
    initials: "VD",
    gradient: "from-emerald-500 via-teal-600 to-cyan-500",
  },
  {
    id: 5,
    name: "Neha Joshi",
    specialty: "AI Music Producer",
    tag: "Custom Jingles",
    initials: "NJ",
    gradient: "from-amber-500 via-orange-600 to-rose-600",
  },
  {
    id: 6,
    name: "Pooja Roy",
    specialty: "Avatars & Content Growth",
    tag: "AI Avatars",
    initials: "PR",
    gradient: "from-fuchsia-600 via-purple-600 to-indigo-500",
  },
];

export const Mentors: React.FC = () => {
  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-lime mb-3 inline-block bg-brand-lime/10 px-3 py-1 rounded-full border border-brand-lime/20">
          Meet the Instructors
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          Learn From <span className="text-transparent bg-clip-text bg-brand-gradient">6 Practitioners</span>, <br className="sm:hidden" />
          Not Presenters
        </h2>
        <p className="mt-4 text-brand-text-body text-sm md:text-base font-sans max-w-xl mx-auto">
          We build these systems daily for international brands. No slides, no recycled theories. Just execution.
        </p>
      </div>

      {/* Grid of Mentors */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto mb-16 px-4">
        {mentors.map((m, idx) => (
          <GlassCard key={m.id} animate={true} delay={idx * 0.05} className="h-full p-4 md:p-5 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Initials Placeholder with grayscale-to-color transition on card hover */}
              <div className="w-full aspect-square rounded-xl bg-white/5 border border-white/5 flex items-center justify-center relative overflow-hidden group/pic">
                <div className={`absolute inset-0 bg-gradient-to-tr ${m.gradient} opacity-20 filter grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-500`} />
                <span className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-white opacity-85 z-10 select-none transform group-hover:scale-110 transition-transform duration-300">
                  {m.initials}
                </span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-sm md:text-base text-white tracking-wide">{m.name}</h3>
                <p className="text-[10px] md:text-xs text-brand-text-body mt-1 leading-snug">{m.specialty}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5">
              <span className="inline-block text-[8px] md:text-[9px] font-heading font-bold uppercase tracking-wider text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded border border-brand-cyan/20">
                {m.tag}
              </span>
            </div>
          </GlassCard>
        ))}

        {/* Surprise Guest Card */}
        <GlassCard animate={true} delay={0.3} className="h-full p-4 md:p-5 border-dashed border-brand-lime/30 flex flex-col justify-between relative bg-brand-lime/[0.01]">
          <div className="space-y-4">
            <div className="w-full aspect-square rounded-xl bg-white/5 border border-dashed border-white/10 flex items-center justify-center relative overflow-hidden group/pic">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-lime/10 to-brand-cyan/10 opacity-20" />
              <HelpCircle className="h-10 w-10 text-brand-lime animate-pulse z-10" />
            </div>

            <div>
              <h3 className="font-heading font-bold text-sm md:text-base text-brand-lime tracking-wide">Surprise Guest 🤫</h3>
              <p className="text-[10px] md:text-xs text-brand-text-body mt-1 leading-snug">Revealed live during workshop</p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5">
            <span className="inline-block text-[8px] md:text-[9px] font-heading font-bold uppercase tracking-wider text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20 animate-pulse">
              Curiosity Slot
            </span>
          </div>
        </GlassCard>
      </div>

      {/* Section CTA */}
      <div className="max-w-md mx-auto text-center px-4">
        <a
          href={WORKSHOP_CONFIG.razorpayLink}
          onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
          className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] select-none text-center animate-pulse-glow"
        >
          Book My Seat for ₹{WORKSHOP_CONFIG.price} →
        </a>
        <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80 flex items-center justify-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
          <span>Learn from practitioners, not influencers</span>
        </p>
      </div>

    </section>
  );
};

export default Mentors;
