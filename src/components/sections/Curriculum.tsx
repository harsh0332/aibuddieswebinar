import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LottiePlayer from "@/components/ui/LottiePlayer";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { Star, Laptop, ShieldCheck } from "lucide-react";

interface CurriculumCard {
  id: number;
  num: string;
  title: string;
  desc: string;
  tools: string;
  income: string;
  highlighted?: boolean;
}

const steps: CurriculumCard[] = [
  {
    id: 1,
    num: "01",
    title: "🎨 AI AD CREATIVES",
    desc: "Watch one product photo become 5 scroll-stopping ad creatives in 90 seconds.",
    tools: "GPT Image, Midjourney-class models",
    income: "₹2k – ₹5k per creative",
  },
  {
    id: 2,
    num: "02",
    title: "🎬 AI VIDEO ADS",
    desc: "A text prompt becomes a ready-to-run UGC-style video ad, live.",
    tools: "Veo 3",
    income: "₹15k – ₹50k per video project",
  },
  {
    id: 3,
    num: "03",
    title: "🎬 AI AVATARS",
    desc: "We'll create a talking digital avatar — your face, your voice, speaking any script.",
    tools: "HeyGen",
    income: "Faceless content empire",
  },
  {
    id: 4,
    num: "04",
    title: "🎵 AI MUSIC & JINGLES",
    desc: "We'll generate a custom brand jingle for a live attendee's business in 2 minutes.",
    tools: "Suno.ai",
    income: "₹5k – ₹10k per jingle",
  },
  {
    id: 5,
    num: "05",
    title: "📞 AI VOICE AGENT",
    desc: "An AI agent will CALL a live attendee's phone during the workshop. You'll hear it talk. Then we show you how it's built.",
    tools: "ElevenLabs / Vapi",
    income: "₹10k – ₹30k/month per client",
    highlighted: true,
  },
  {
    id: 6,
    num: "06",
    title: "⚡ n8n AUTOMATION",
    desc: "Connect everything: lead comes in → AI replies on WhatsApp → data saves to Sheets → follow-up runs on autopilot. One workflow, built live.",
    tools: "n8n Automation",
    income: "AI Automation Agency: ₹50k+/client",
  },
];

export const Curriculum: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Scale timeline connector wire top-to-bottom relative to scroll progress
  const scaleY = useTransform(scrollYProgress, [0, 0.95], [0, 1]);

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-10 right-[10%] w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Headings */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-lime mb-3 inline-block bg-brand-lime/10 px-3 py-1 rounded-full border border-brand-lime/20">
          The 3-Hour Roadmap
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          6 Skills. 3 Hours. <br className="sm:hidden" />
          Everything Built <span className="text-transparent bg-clip-text bg-brand-gradient">LIVE</span> In Front Of You.
        </h2>
        <p className="mt-4 text-brand-text-body text-sm md:text-base font-sans max-w-xl mx-auto">
          No slides-only lecture. <span className="text-white font-semibold">Har cheez screen pe live banegi — aap saath mein banaoge.</span>
        </p>
      </div>

      {/* Curriculum Vertical Timeline */}
      <div ref={containerRef} className="max-w-3xl mx-auto px-4 relative mb-16">
        
        {/* Dynamic Vertical Timeline Line */}
        <motion.div 
          style={{ scaleY, originY: 0 }}
          className="absolute left-[34px] sm:left-[44px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-brand-violet via-brand-cyan to-brand-violet/20" 
        />

        <div className="space-y-12">
          {steps.map((step) => {
            const isHigh = step.highlighted;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`relative pl-14 sm:pl-20`}
              >
                {/* Step Circle / Number */}
                <div
                  className={`absolute left-4 sm:left-6 top-1.5 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-heading font-extrabold text-xs sm:text-sm select-none border transition-all duration-300 z-10 ${
                    isHigh
                      ? "bg-brand-lime border-brand-lime text-brand-bg shadow-[0_0_15px_rgba(191,255,60,0.4)]"
                      : "bg-[#0E0E1C] border-white/10 text-brand-cyan shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                  }`}
                >
                  {step.num}
                </div>

                {/* Content Card */}
                <div
                  className={`rounded-2xl p-5 md:p-6 transition-all duration-300 relative overflow-hidden ${
                    isHigh
                      ? "glass-card-border border-brand-lime/30 bg-white/[0.04] shadow-[0_0_30px_rgba(191,255,60,0.06)]"
                      : "glass-card-border border-white/5 bg-white/[0.02]"
                  }`}
                >
                  {/* Highlight Ribbon */}
                  {isHigh && (
                    <div className="absolute top-2 right-2 flex items-center space-x-1.5 bg-brand-lime/15 border border-brand-lime/30 px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-heading font-black tracking-wider text-brand-lime uppercase select-none">
                      <Star className="h-2.5 w-2.5 fill-brand-lime text-brand-lime animate-spin-slow" />
                      <span>CROWD FAVOURITE</span>
                    </div>
                  )}

                  {/* Responsive grid for Voice Agent Lottie */}
                  <div className={`grid grid-cols-1 ${step.id === 5 ? "md:grid-cols-3 gap-6 items-center" : ""}`}>
                    <div className={`${step.id === 5 ? "md:col-span-2 space-y-3.5" : "space-y-3.5"} pr-20 sm:pr-0`}>
                      <h3 className={`font-heading font-extrabold text-base md:text-lg tracking-wide ${isHigh ? "text-brand-lime" : "text-white"}`}>
                        {step.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-brand-text-body leading-relaxed">
                        {step.desc}
                      </p>

                      <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] md:text-xs">
                        <div className="font-mono text-brand-text-body/75">
                          <span className="text-brand-cyan/85 font-semibold">Tools:</span> {step.tools}
                        </div>
                        
                        {/* Income Tag */}
                        <span className="inline-flex w-fit px-2.5 py-1 rounded-full bg-brand-lime/10 text-brand-lime border border-brand-lime/20 font-heading font-bold uppercase tracking-wider text-[9px]">
                          {step.income}
                        </span>
                      </div>
                    </div>

                    {/* Step 5 AI Voice Call Lottie placement */}
                    {step.id === 5 && (
                      <div className="md:col-span-1 w-full max-w-[160px] mx-auto md:mx-0 aspect-[4/5] relative rounded-xl overflow-hidden order-first md:order-last mb-4 md:mb-0 border border-white/5 bg-black/20">
                        <LottiePlayer animationDataPath="/animations/ai_live_call.json" className="w-full h-full" />
                      </div>
                    )}
                  </div>

                  {/* Step 6 n8n Flow Pulse Lottie placement (Full width) */}
                  {step.id === 6 && (
                    <div className="w-full aspect-[12/5] mt-4 rounded-xl overflow-hidden bg-black/20 border border-white/5 relative flex items-center justify-center">
                      <LottiePlayer animationDataPath="/animations/n8n_flow_pulse.json" className="w-full h-full" />
                    </div>
                  )}

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary strip + main CTA */}
      <div className="max-w-2xl mx-auto px-4 text-center space-y-8">
        
        {/* Summary Bar */}
        <div className="py-3 px-6 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center gap-2 max-w-lg mx-auto">
          <Laptop className="h-4.5 w-4.5 text-brand-cyan shrink-0 animate-bounce" />
          <span className="text-xs md:text-sm font-heading font-medium tracking-wide text-brand-text-body">
            = A complete <span className="text-white font-bold">AI service business</span>, demonstrated end-to-end
          </span>
        </div>

        {/* CTA Button */}
        <div className="max-w-md mx-auto">
          <div className="relative w-full overflow-hidden rounded-full">
            <a
              href={WORKSHOP_CONFIG.razorpayLink}
              onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
              className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] select-none text-center"
            >
              Reserve My Seat for ₹{WORKSHOP_CONFIG.price} →
            </a>
            {/* Overlay Lottie Glow Sweep */}
            <div className="absolute inset-0 pointer-events-none select-none mix-blend-screen opacity-70">
              <LottiePlayer animationDataPath="/animations/cta_glow_sweep.json" className="w-full h-full" />
            </div>
          </div>
          <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80 flex items-center justify-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
            <span>Secure Razorpay Checkout • Seats closing tonight</span>
          </p>
        </div>
      </div>

    </section>
  );
};

export default Curriculum;
