"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect, triggerMetaPixel } from "@/lib/tracking";
import { X, Gift } from "lucide-react";

export const ExitIntentModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if already shown in this session
    if (typeof window !== "undefined") {
      const shown = sessionStorage.getItem("exit_modal_shown");
      if (shown) return;
    }

    // Trigger modal helper
    const triggerModal = () => {
      setIsOpen(true);
      sessionStorage.setItem("exit_modal_shown", "true");
      triggerMetaPixel("ExitIntentTriggered");
    };

    // 1. Desktop Exit Intent (Mouse leaves viewport)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20) {
        triggerModal();
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);

    // 2. Mobile Scroll Stall (Scroll past 40% height, then remains idle for 7s or scrolls up)
    let hasScrolledPastThreshold = false;
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (window.scrollY / pageHeight) * 100;

      if (scrollPercent > 40 && !hasScrolledPastThreshold) {
        hasScrolledPastThreshold = true;
        
        // If idle on mobile for 7 seconds after scrolling past 40%
        scrollTimeout = setTimeout(() => {
          triggerModal();
          window.removeEventListener("scroll", handleScroll);
        }, 7000);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="w-full max-w-md rounded-2xl glass-card-border border-brand-lime/20 bg-[#0C0C18]/90 p-6 md:p-8 relative shadow-[0_0_50px_rgba(191,255,60,0.1)] z-10 text-center"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Icon */}
            <div className="mx-auto h-12 w-12 rounded-xl bg-brand-lime/10 border border-brand-lime/25 flex items-center justify-center text-brand-lime mb-5 shadow-[0_0_15px_rgba(191,255,60,0.15)]">
              <Gift className="h-6 w-6 text-brand-lime animate-bounce" />
            </div>

            {/* Content */}
            <h3 className="font-heading font-black text-2xl text-white mb-2 leading-tight">
              Ruko! Wait a minute...
            </h3>
            
            <p className="text-sm text-brand-text-body leading-relaxed mb-6">
              <span className="text-white font-bold block mb-1.5">₹9 mein 6 AI skills — yeh price dobara nahi milega.</span>
              🎁 Extra bonus stack worth <span className="text-brand-lime font-bold">₹15,993</span> expires tonight at midnight. Don&apos;t miss this.
            </p>

            {/* Actions */}
            <div className="space-y-3.5">
              <a
                href={WORKSHOP_CONFIG.razorpayLink}
                onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
                className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-sm py-3.5 rounded-full flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(124,58,237,0.3)] select-none text-center"
              >
                Claim Seat & Bonuses for ₹{WORKSHOP_CONFIG.price} →
              </a>

              <button
                onClick={handleClose}
                className="text-[10px] md:text-xs text-brand-text-body/55 hover:text-white transition-colors underline uppercase font-bold font-mono tracking-wide"
              >
                No thanks, I&apos;ll pay ₹499 later
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ExitIntentModal;
