import React from "react";
import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-brand-bg relative py-12 px-6">
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-brand-cyan hover:underline font-bold font-mono">
          ← Back to Home
        </Link>
        
        <GlassCard animate={false} className="space-y-6">
          <h1 className="font-heading font-black text-3xl text-white">Privacy Policy</h1>
          <p className="text-xs text-brand-text-body/60">Last Updated: July 2026</p>
          
          <p className="text-sm text-brand-text-body leading-relaxed">
            Welcome to AI Buddies. We respect your privacy and are committed to protecting your personal data. This privacy policy informs you how we look after your personal data when you visit our website and register for our workshops.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">1. Data We Collect</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            When you purchase our ₹9 workshop, we collect your name, email address, phone number (for WhatsApp updates), and billing address processed securely through Razorpay. We do not store credit card or bank credentials on our servers.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">2. How We Use Your Data</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            We use your contact details strictly to send order confirmations, Zoom access links, pre-workshop guides, and follow-up support resources. You can opt-out of communications at any time.
          </p>

          <h2 className="font-heading font-bold text-lg text-white mt-4">3. Security</h2>
          <p className="text-sm text-brand-text-body leading-relaxed">
            We implement industry-standard encryption protocols (SSL/TLS) to secure lead data in transit and rest. Transaction data is handled exclusively by PCI-DSS compliant processors.
          </p>
        </GlassCard>
      </div>
    </main>
  );
}
