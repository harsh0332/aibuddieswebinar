import React from "react";
import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";
import { MessageSquare, Mail, MapPin } from "lucide-react";

export default function ContactUs() {
  return (
    <main className="min-h-screen bg-brand-bg relative py-12 px-6">
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-brand-cyan hover:underline font-bold font-mono">
          ← Back to Home
        </Link>
        
        <GlassCard animate={false} className="space-y-6">
          <h1 className="font-heading font-black text-3xl text-white">Contact Us</h1>
          <p className="text-xs text-brand-text-body/60">We&apos;re here to help you</p>
          
          <p className="text-sm text-brand-text-body leading-relaxed">
            Have questions about registration, billing, corporate workshop bookings, or onboarding? Reach out to our support desk below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/5">
            <div className="space-y-2">
              <div className="h-9 w-9 rounded-lg bg-brand-lime/10 border border-brand-lime/25 flex items-center justify-center text-brand-lime">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="font-heading font-bold text-sm text-white">WhatsApp Chat</h3>
              <p className="text-xs text-brand-text-body leading-relaxed">
                +91 98765 43210 <br />
                <span className="opacity-60">(Fastest response: 10 AM - 7 PM)</span>
              </p>
            </div>

            <div className="space-y-2">
              <div className="h-9 w-9 rounded-lg bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="font-heading font-bold text-sm text-white">Email Address</h3>
              <p className="text-xs text-brand-text-body leading-relaxed">
                support@aibuddies.in <br />
                <span className="opacity-60">(Replies in 4-6 hours)</span>
              </p>
            </div>

            <div className="space-y-2">
              <div className="h-9 w-9 rounded-lg bg-brand-violet/10 border border-brand-violet/25 flex items-center justify-center text-brand-violet">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-heading font-bold text-sm text-white">Office</h3>
              <p className="text-xs text-brand-text-body leading-relaxed">
                AI Buddies Education Ltd. <br />
                <span className="opacity-60">Indore, MP, India</span>
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
