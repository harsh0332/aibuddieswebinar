import React from "react";
import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";
import { ArrowLeft, HelpCircle } from "lucide-react";

export default function Upgrade() {
  return (
    <main className="min-h-screen bg-brand-bg relative flex flex-col justify-between overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-violet/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-white/5 relative z-10">
        <div className="flex items-center space-x-2">
          <span className="h-8 w-8 rounded-lg bg-brand-gradient flex items-center justify-center font-heading font-black text-sm text-white shadow-[0_0_15px_rgba(124,58,237,0.35)]">
            ab
          </span>
          <span className="font-heading font-extrabold text-lg tracking-wider text-white">
            AI <span className="text-brand-cyan">BUDDIES</span>
          </span>
        </div>
        <Link
          href="/"
          className="text-xs font-heading font-bold text-brand-text-body hover:text-white uppercase tracking-widest border border-white/10 px-4 py-2 rounded-full hover:border-white/20 transition-all duration-200"
        >
          Home
        </Link>
      </header>

      {/* Content */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10 max-w-2xl mx-auto text-center w-full">
        
        <div className="mb-4">
          <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-lime bg-brand-lime/10 px-3 py-1 rounded-full border border-brand-lime/20">
            Academy Sneak Peek
          </span>
        </div>

        <h1 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight mb-4 max-w-xl mx-auto">
          AI Buddies Academy — <br />
          <span className="text-transparent bg-clip-text bg-brand-gradient">The Complete 30-Day Program</span>
        </h1>
        
        <p className="text-brand-text-body text-sm md:text-base max-w-md mx-auto mb-10 leading-relaxed">
          Details revealed live in the workshop. Stay tuned to claim your exclusive cohort offer.
        </p>

        {/* CTA Placeholder Card */}
        <GlassCard animate={true} className="border-dashed border-brand-violet/20 bg-brand-violet/[0.005] p-8 max-w-md mx-auto w-full text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-cyan mb-4 animate-pulse">
            <HelpCircle className="h-6 w-6 text-brand-cyan" />
          </div>
          <h3 className="font-heading font-bold text-base text-white mb-2">Locked Preview</h3>
          <p className="text-xs text-brand-text-body leading-relaxed mb-6">
            The full 30-day curriculum, mentor modules, and live agency onboarding forms will unlock during the final hour of your workshop batch.
          </p>
          
          <div className="w-full py-3.5 bg-white/5 border border-white/5 text-white/50 font-heading font-bold text-xs rounded-full cursor-not-allowed select-none">
            Unlocking Live in Zoom Batch ⚡
          </div>
        </GlassCard>

        <Link
          href="/thankyou"
          className="mt-10 inline-flex items-center text-xs font-heading font-bold text-brand-text-body hover:text-white uppercase tracking-widest gap-2 font-mono"
        >
          <ArrowLeft className="h-4 w-4 text-brand-cyan" />
          Go to Confirmation Page
        </Link>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-8 text-center text-xs text-brand-text-body/50 relative z-10 bg-brand-bg space-y-4">
        <div className="flex justify-center space-x-4 text-[10px] text-brand-text-body/75">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
          <Link href="/refund" className="hover:underline">Refund Policy</Link>
          <Link href="/contact" className="hover:underline">Contact Us</Link>
        </div>
        <p>© {new Date().getFullYear()} AI Buddies. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
