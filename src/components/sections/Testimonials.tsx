"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { Star, Play, Sparkles, ShieldCheck } from "lucide-react";

export const Testimonials: React.FC = () => {
  const list = [
    {
      id: 1,
      name: "Riya Sharma",
      city: "Delhi",
      tag: "Freelancer",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "Pehle ad creatives banane me hours lagte the, ab templates and custom prompts use karke output 10 mins me ready ho jata hai! Last week hi ₹20,000 ka client close kiya. 🔥",
    },
    {
      id: 2,
      name: "Aman Gupta",
      city: "Bangalore",
      tag: "Growth Marketer",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "Live class me hi ElevenLabs configuration seekh kar call automation setup kiya. Clients are shocked to hear Hinglish speaking voice agents! Worth 100x of just ₹9.",
    },
    {
      id: 3,
      name: "Vicky Patel",
      city: "Mumbai",
      tag: "D2C Founder",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "n8n automation module is absolute gold. Lead trigger hote hi custom WhatsApp updates checkouts and Google sheets automatically synchronize ho jate hain. Setup in 15 mins!",
    },
    {
      id: 4,
      name: "Shweta Sen",
      city: "Pune",
      tag: "Content Creator",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "HeyGen avatars are so realistic. Maine masterclass ke dauran hi 3 reels generate kiye standard inputs use karke. Organic views are booming already!",
    },
    {
      id: 5,
      name: "Nikhil K.",
      city: "Indore",
      tag: "Freelance Designer",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "Used the product shoot prompt libraries on Midjourney. Client requested 5 variations, delivered in 5 minutes and earned ₹3,500 instantly! 🚀",
    },
    {
      id: 6,
      name: "Tanvi Shah",
      city: "Jaipur",
      tag: "Boutique Owner",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "Suno.ai se boutique ke liye custom dynamic brand jingle create kiya live session me. Customers love the sound, adds massive premium branding vibe.",
    },
    {
      id: 7,
      name: "Harish C.",
      city: "Bhopal",
      tag: "Digital Marketer",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "No boring presentations, pure execution! Voice agent live call check on random attendee phone was mindblowing. Worth more than 10k courses.",
    },
    {
      id: 8,
      name: "Rahul R.",
      city: "Ahmedabad",
      tag: "Agency Owner",
      stars: 5,
      // [PLACEHOLDER — replace with real testimonials in prod]
      text: "n8n workflows are doubling my operations speed. Already charging ₹50,000 retainer per month to scale voice agent automations.",
    },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan mb-3 inline-block bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20">
          Learner Feedback
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          What Learners Say <br />
          After <span className="text-transparent bg-clip-text bg-brand-gradient">3 Hours</span> With Us
        </h2>
      </div>

      {/* Grid Container */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-start mb-16">
        
        {/* Column 1 */}
        <div className="space-y-6">
          {list.slice(0, 3).map((item) => (
            <GlassCard key={item.id} animate={true} className="text-left">
              <div className="flex items-center space-x-1 mb-3 text-yellow-400 select-none">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-yellow-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-brand-text-body leading-relaxed mb-4 italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] md:text-xs">
                <span className="text-white font-bold">{item.name}</span>
                <span className="text-brand-cyan font-medium">{item.tag}, {item.city}</span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Column 2 (Middle - containing video card + cards) */}
        <div className="space-y-6">
          {/* VIDEO TESTIMONIAL PLACEHOLDER CARD */}
          <GlassCard animate={true} className="border-brand-lime/25 relative bg-white/[0.04] text-left">
            <span className="absolute top-3 right-3 text-[8px] uppercase font-bold tracking-wider text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20 animate-pulse">
              Video Review
            </span>
            
            {/* Mock video cover image layout */}
            <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-brand-violet/20 to-brand-cyan/20 border border-white/10 flex items-center justify-center relative group overflow-hidden mb-4 cursor-pointer">
              <div className="h-12 w-12 rounded-full bg-brand-lime text-brand-bg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(191,255,60,0.3)] z-10">
                <Play className="h-5 w-5 fill-brand-bg text-brand-bg ml-1" />
              </div>
              {/* Animated wave lines */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/35 transition-all duration-300" />
            </div>

            <h4 className="font-heading font-extrabold text-sm text-white">Sanjay&apos;s Journey</h4>
            <p className="text-xs text-brand-text-body mt-1 leading-normal mb-3">
              How a college student scaled his workflow architecture skills to close a ₹15,000 monthly automation client.
            </p>
            <div className="pt-2.5 border-t border-white/5 text-[10px] md:text-xs text-brand-cyan font-bold flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              <span>[PLACEHOLDER — Playable on live launch]</span>
            </div>
          </GlassCard>

          {list.slice(3, 5).map((item) => (
            <GlassCard key={item.id} animate={true} className="text-left">
              <div className="flex items-center space-x-1 mb-3 text-yellow-400 select-none">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-yellow-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-brand-text-body leading-relaxed mb-4 italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] md:text-xs">
                <span className="text-white font-bold">{item.name}</span>
                <span className="text-brand-cyan font-medium">{item.tag}, {item.city}</span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Column 3 */}
        <div className="space-y-6">
          {list.slice(5, 8).map((item) => (
            <GlassCard key={item.id} animate={true} className="text-left">
              <div className="flex items-center space-x-1 mb-3 text-yellow-400 select-none">
                {[...Array(item.stars)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-yellow-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-brand-text-body leading-relaxed mb-4 italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] md:text-xs">
                <span className="text-white font-bold">{item.name}</span>
                <span className="text-brand-cyan font-medium">{item.tag}, {item.city}</span>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>

      {/* CTA */}
      <div className="max-w-md mx-auto text-center px-4">
        <a
          href={WORKSHOP_CONFIG.razorpayLink}
          onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
          className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] select-none text-center"
        >
          Join 14,200+ Smart Learners for ₹{WORKSHOP_CONFIG.price} →
        </a>
        <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80 flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
          <span>Risk-Free Guarantee • Lifetime resources access</span>
        </p>
      </div>

    </section>
  );
};

export default Testimonials;
