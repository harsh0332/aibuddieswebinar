import React from "react";
import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";

export default function RefundPolicy() {
  return (
    <main className="min-h-screen bg-brand-bg relative py-12 px-6">
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-brand-cyan hover:underline font-bold font-mono">
          ← Back to Home
        </Link>
        
        <GlassCard animate={false} className="space-y-6">
          <h1 className="font-heading font-black text-3xl text-white">Refund Policy</h1>
          <p className="text-xs text-brand-text-body/60">Last Updated: July 2026</p>
          
          <p className="text-sm text-brand-text-body leading-relaxed">
            We are fully committed to providing massive value. Our refund policy is simple, transparent, and completely risk-free.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">1. The ₹9 Workshop Guarantee</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            If you attend the full 3-hour LIVE masterclass and honestly feel it did not deliver at least 100x the value of what you paid, you can claim a complete refund of your ₹9 ticket fee.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">2. How to Claim</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            Simply email us at <strong>support@aibuddies.in</strong> or send a message to our WhatsApp support line at <strong>+91 98765 43210</strong> with your payment receipt. No questions asked.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">3. Keep Your Bonuses</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            Even if you receive a refund, we will let you keep the entire Bonus pack (n8n workflows, prompt libraries, avatar blueprints) as a thank you for trying our session!
          </p>
        </GlassCard>
      </div>
    </main>
  );
}
