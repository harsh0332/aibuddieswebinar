"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const list: FAQItem[] = [
    {
      q: "Is it really live?",
      a: "Yes, 100% live on Zoom. Nothing is pre-recorded. You will see us build workflows and agents in real time, and you can ask questions live.",
    },
    {
      q: "Will I get a recording?",
      a: "No. This workshop is live-only — that's why it works. We want active participation and commitment. If you can't attend live, please do not register.",
    },
    {
      q: "Do I need coding/tech background?",
      a: "Zero. Everything we demonstrate is no-code and beginner-friendly. If you can browse websites and use basic tools, you can easily follow along.",
    },
    {
      q: "What is the medium of instruction?",
      a: "We use a friendly mix of Hindi and English (Hinglish) so that it is simple, easy, and comfortable for everyone to learn and absorb.",
    },
    {
      q: "What do I need to attend?",
      a: "A laptop is highly preferred so you can practice alongside, but a phone is fine too. You will need a stable internet connection and a notebook to write notes.",
    },
    {
      q: "How do I get access after paying?",
      a: "As soon as you pay, you will receive an instant confirmation WhatsApp message and email containing your onboarding steps, Zoom link, and details on how to access the bonuses.",
    },
    {
      q: "Will I get a certificate?",
      a: "Yes, a LinkedIn-ready certificate of completion from AI Buddies will be emailed to you after you attend the live workshop.",
    },
    {
      q: "Is there a refund policy?",
      a: "Yes. If you attend the full workshop and feel it wasn't worth 100x what you paid, just message us on WhatsApp. We will refund your ₹9 instantly with no questions asked, and you can keep all the bonuses.",
    },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-violet/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan mb-3 inline-block bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20">
            Frequently Asked Questions
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Have Questions? <br />
            We Have <span className="text-transparent bg-clip-text bg-brand-gradient">Answers</span>
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {list.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-colors duration-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 select-none font-heading font-bold text-sm md:text-base text-white hover:text-brand-cyan transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                    {item.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4.5 w-4.5 text-brand-text-body shrink-0" />
                  ) : (
                    <ChevronDown className="h-4.5 w-4.5 text-brand-text-body shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-brand-text-body leading-relaxed border-t border-white/5 bg-white/[0.005]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
