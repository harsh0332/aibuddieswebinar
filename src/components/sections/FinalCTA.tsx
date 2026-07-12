import React from "react";
import Link from "next/link";
import CountdownTimer from "@/components/ui/CountdownTimer";
import LottiePlayer from "@/components/ui/LottiePlayer";
import AuroraBg from "@/components/ui/AuroraBg";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { Sparkles, MessageCircle, Mail, ShieldCheck } from "lucide-react";

export const FinalCTA: React.FC = () => {
  const supportWhatsapp = "+91 98765 43210";
  const supportEmail = "support@aibuddies.in";

  return (
    <section className="border-t border-white/5 relative bg-[#090912] overflow-hidden">
      
      {/* 1. Final CTA Section (Gradient Glow) */}
      <div className="py-20 md:py-28 px-4 text-center relative overflow-hidden">
        {/* Re-use Aurora background at 40% intensity */}
        <AuroraBg intensity={0.4} />

        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-lime bg-brand-lime/10 px-3.5 py-1.5 rounded-full border border-brand-lime/25 w-fit mx-auto flex items-center gap-1.5 animate-pulse select-none">
            <Sparkles className="h-3.5 w-3.5" />
            <span>LAST CHANCE TO ENROLL</span>
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] max-w-2xl mx-auto">
            2,800+ People Learned The AI Creator Stack. <br />
            <span className="text-transparent bg-clip-text bg-brand-gradient">Your Turn</span> Costs ₹9.
          </h2>

          {/* Countdown block */}
          <div className="w-full max-w-xs mx-auto">
            <CountdownTimer className="border-brand-lime/15 bg-white/[0.005]" />
          </div>

          {/* Price & CTA block */}
          <div className="max-w-md mx-auto p-6 rounded-2xl glass-card-border bg-white/[0.01] border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-baseline justify-center space-x-2.5 mb-5 select-none">
              <span className="text-xs font-sans text-brand-text-body font-semibold">Today&apos;s Price:</span>
              <span className="text-5xl font-heading font-black text-brand-lime tracking-tight">₹{WORKSHOP_CONFIG.price}</span>
              <span className="text-xs text-brand-lime/80 font-bold font-heading tracking-wide">(less than one chai ☕)</span>
            </div>

            <div className="relative w-full overflow-hidden rounded-full mb-3.5">
              <a
                href={WORKSHOP_CONFIG.razorpayLink}
                onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
                className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.35)] animate-pulse-glow transition-all duration-300 text-center select-none"
              >
                Get Live Zoom Access for ₹{WORKSHOP_CONFIG.price} →
              </a>
              {/* Overlay Lottie Glow Sweep */}
              <div className="absolute inset-0 pointer-events-none select-none mix-blend-screen opacity-70">
                <LottiePlayer animationDataPath="/animations/cta_glow_sweep.json" className="w-full h-full" />
              </div>
            </div>

            <p className="text-[10px] text-brand-text-body font-mono flex items-center justify-center gap-1.5 opacity-90">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-lime" />
              <span>100% money back guarantee • No questions asked</span>
            </p>
          </div>
        </div>
      </div>

      {/* 2. FOOTER SECTION */}
      <footer className="border-t border-white/5 bg-[#07070F] pt-16 pb-12 px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* Logo & Support details */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/5 pb-8">
            <div className="space-y-3.5">
              <div className="flex items-center space-x-2">
                <div className="h-9 w-9 relative select-none pointer-events-none shrink-0">
                  <LottiePlayer animationDataPath="/animations/logo_shimmer.json" className="w-full h-full" />
                </div>
                <span className="font-heading font-extrabold text-lg tracking-wider text-white">
                  AI <span className="text-brand-cyan">BUDDIES</span>
                </span>
              </div>
              <p className="text-xs text-brand-text-body/75 max-w-sm leading-relaxed">
                Empowering creators, freelancers, and working professionals with actionable, real-world AI skill stacks.
              </p>
            </div>

            {/* Support links */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-xs font-mono text-brand-text-body">
              <a
                href={`https://wa.me/${supportWhatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:text-brand-lime transition-colors"
              >
                <MessageCircle className="h-4.5 w-4.5 text-brand-lime shrink-0" />
                <span>WhatsApp support: {supportWhatsapp}</span>
              </a>
              <a
                href={`mailto:${supportEmail}`}
                className="flex items-center space-x-2 hover:text-brand-cyan transition-colors"
              >
                <Mail className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                <span>Email: {supportEmail}</span>
              </a>
            </div>
          </div>

          {/* Legal navigation & Facebook/Meta disclaimer */}
          <div className="space-y-6 text-center md:text-left text-[10px] md:text-xs text-brand-text-body/50">
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-brand-text-body/70 font-sans font-semibold">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
            </div>

            <p className="leading-relaxed text-justify md:text-left">
              <strong>Disclaimer:</strong> This site is not a part of the Facebook™/Meta™ website. This is an educational program; we do not guarantee any specific income or results. Results depend on individual effort and implementation. All trademarks belong to their respective owners.
            </p>
            
            <p className="pt-2">
              © {new Date().getFullYear()} AI Buddies. All Rights Reserved.
            </p>
          </div>

        </div>
      </footer>

    </section>
  );
};

export default FinalCTA;
