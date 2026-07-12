import React from "react";
import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-brand-bg relative py-12 px-6">
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-brand-cyan hover:underline font-bold font-mono">
          ← Back to Home
        </Link>
        
        <GlassCard animate={false} className="space-y-6">
          <h1 className="font-heading font-black text-3xl text-white">Terms of Service</h1>
          <p className="text-xs text-brand-text-body/60">Last Updated: July 2026</p>
          
          <p className="text-sm text-brand-text-body leading-relaxed">
            By registering for the AI Creator Stack LIVE workshop offered by AI Buddies (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), you agree to comply with and be bound by the following terms of service.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">1. Access & Seats</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            Your payment of ₹9 grants you single-user live entry to the designated 3-hour Zoom workshop session. Recording, distribution, or sharing of screen streams or resources is strictly prohibited.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">2. Program Structure</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            This is a live educational workshop. While we demonstrate active client case studies and automation tools, we make no financial guarantees of income, client acquisition, or career performance.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">3. Conduct</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            Attendees are expected to maintain professional conduct in the chat. Spamming, advertising, or abusive comments will lead to immediate expulsion from the room without refund.
          </p>
        </GlassCard>
      </div>
    </main>
  );
}
