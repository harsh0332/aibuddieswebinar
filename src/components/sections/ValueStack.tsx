import React, { useEffect, useState } from "react";
import LottiePlayer from "@/components/ui/LottiePlayer";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { ShieldCheck, Gift } from "lucide-react";

export const ValueStack: React.FC = () => {
  const [todayStr, setTodayStr] = useState<string>("");
  const [currentFrame, setCurrentFrame] = useState<number>(0);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setTodayStr(formatter.format(new Date()));
  }, []);

  const items = [
    { label: "3-Hour LIVE AI Creator Stack Workshop", val: "₹1,999", frame: 18, top: "28.3%" },
    { label: "Bonus 1: 100+ AI Ad Prompt Pack", val: "₹2,999", frame: 33, top: "33.3%" },
    { label: "Bonus 2: Veo 3 Ad Prompt Library (50 templates)", val: "₹2,499", frame: 48, top: "38.3%" },
    { label: "Bonus 3: Plug-and-Play n8n Workflows (5 templates)", val: "₹3,999", frame: 63, top: "43.3%" },
    { label: "Bonus 4: AI Voice Agent Setup Checklist", val: "₹1,999", frame: 78, top: "48.3%" },
    { label: "Bonus 5: 'First Client in 30 Days' Pricing Guide", val: "₹1,499", frame: 93, top: "53.3%" },
    { label: "Certificate of Completion (LinkedIn-ready)", val: "₹999", frame: 108, top: "58.3%" },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12 px-4">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-lime mb-3 inline-block bg-brand-lime/10 px-3 py-1 rounded-full border border-brand-lime/20">
          Unbeatable Value
        </span>
        <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
          Everything You Get <br />
          For <span className="text-transparent bg-clip-text bg-brand-gradient">₹{WORKSHOP_CONFIG.price} Today</span>
        </h2>
      </div>

      {/* Dynamic Lottie Receipt Card (900x1200, 3:4 aspect) */}
      <div className="max-w-[420px] mx-auto px-4 mb-12 relative select-none">
        <div className="w-full aspect-[3/4] relative overflow-hidden rounded-2xl glass-card-border bg-[#06060E]/50 shadow-[0_30px_70px_rgba(0,0,0,0.7)]">
          <LottiePlayer 
            animationDataPath="/animations/value_receipt.json" 
            playOnce={true}
            onEnterFrame={(frame) => setCurrentFrame(frame)}
            className="w-full h-full"
          />

          {/* ACCESSIBLE HTML TEXT OVERLAYS: absolutely positioned over Lottie layers */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {/* Header label */}
            <div 
              className="absolute left-[14%] right-[14%] flex justify-between items-center border-b border-white/5 pb-2 transition-all duration-300"
              style={{
                top: "19.5%",
                opacity: currentFrame >= 15 ? 1 : 0,
              }}
            >
              <span className="font-heading font-black text-[9px] md:text-[10px] text-white tracking-wider uppercase">RECEIPT SUMMARY</span>
              <span className="text-brand-cyan text-[9px] font-mono">INV-2026-LIVE</span>
            </div>

            {/* Line items (synced dynamically using frame triggers) */}
            {items.map((item, idx) => (
              <div 
                key={idx}
                className="absolute left-[33%] right-[14%] flex justify-between items-center text-[8px] md:text-[10px] text-brand-text-body font-sans font-medium transition-all duration-500"
                style={{ 
                  top: item.top, 
                  opacity: currentFrame >= item.frame ? 1 : 0,
                  transform: `translateY(${currentFrame >= item.frame ? 0 : 4}px)`,
                }}
              >
                <span className="truncate pr-2">{item.label}</span>
                <span className="font-mono text-white/50 shrink-0 select-text pointer-events-auto">{item.val}</span>
              </div>
            ))}

            {/* Total Row */}
            <div 
              className="absolute left-[14%] right-[14%] flex justify-between items-center border-t border-dashed border-white/10 pt-4 transition-all duration-500"
              style={{ 
                top: "65.5%",
                opacity: currentFrame >= 126 ? 1 : 0,
                transform: `translateY(${currentFrame >= 126 ? 0 : 4}px)`,
              }}
            >
              <span className="font-heading font-bold text-[9px] md:text-[10px] text-white">TOTAL VALUE:</span>
              <span className="line-through font-mono text-[9px] md:text-[10px] text-white/40 select-text pointer-events-auto">₹{WORKSHOP_CONFIG.anchorPrice}</span>
            </div>

            {/* Price badge label under receipt */}
            <div 
              className="absolute left-[14%] flex flex-col items-start transition-all duration-500"
              style={{ 
                top: "73%",
                opacity: currentFrame >= 134 ? 1 : 0,
                transform: `translateY(${currentFrame >= 134 ? 0 : 4}px)`,
              }}
            >
              <span className="font-heading font-extrabold text-[9px] md:text-[10px] text-brand-lime uppercase tracking-widest bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20 shadow-[0_0_15px_rgba(191,255,60,0.1)]">
                Save 99% Today
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Deadline Notice & CTA */}
      <div className="max-w-md mx-auto text-center px-4 space-y-6">
        
        {/* Dynamic Deadline Box */}
        <div className="p-3.5 rounded-xl bg-brand-lime/5 border border-brand-lime/25 text-brand-lime text-xs md:text-sm font-heading font-bold flex items-center justify-center gap-2 max-w-sm mx-auto">
          <Gift className="h-4.5 w-4.5 shrink-0 animate-pulse text-brand-lime" />
          <span>
            🎁 Bonuses unlock only if you register before MIDNIGHT of {todayStr || "today"}!
          </span>
        </div>

        {/* CTA Button */}
        <div>
          <div className="relative w-full overflow-hidden rounded-full">
            <a
              href={WORKSHOP_CONFIG.razorpayLink}
              onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
              className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.35)] select-none text-center"
            >
              Claim All Bonuses & Seat for ₹{WORKSHOP_CONFIG.price} →
            </a>
            {/* Overlay Lottie Glow Sweep */}
            <div className="absolute inset-0 pointer-events-none select-none mix-blend-screen opacity-70">
              <LottiePlayer animationDataPath="/animations/cta_glow_sweep.json" className="w-full h-full" />
            </div>
          </div>
          <p className="text-[10px] text-brand-text-body mt-2.5 font-mono opacity-80 flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
            <span>Instant confirmation via WhatsApp & Email</span>
          </p>
        </div>
      </div>

    </section>
  );
};

export default ValueStack;
