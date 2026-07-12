"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { handleCtaRedirect } from "@/lib/tracking";
import { ArrowRight, Flame } from "lucide-react";

export const StickyMobileCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ minutes: "15", seconds: "00" });

  useEffect(() => {
    // 1. Scroll listener to trigger visibility past Hero section (approx 550px)
    const handleScroll = () => {
      if (window.scrollY > 550) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // 2. Evergreen relative 15-minute countdown (900 seconds) for high urgency
    const targetSeconds = 900;
    let elapsed = 0;
    
    // Check session storage to maintain timer across refreshes during same session
    if (typeof window !== "undefined") {
      const storedStart = sessionStorage.getItem("webinar_timer_start");
      if (storedStart) {
        const diff = Math.floor((Date.now() - parseInt(storedStart, 10)) / 1000);
        if (diff < targetSeconds) {
          elapsed = diff;
        } else {
          sessionStorage.setItem("webinar_timer_start", Date.now().toString());
        }
      } else {
        sessionStorage.setItem("webinar_timer_start", Date.now().toString());
      }
    }

    const interval = setInterval(() => {
      const remaining = targetSeconds - elapsed;
      if (remaining <= 0) {
        elapsed = 0;
        if (typeof window !== "undefined") {
          sessionStorage.setItem("webinar_timer_start", Date.now().toString());
        }
      } else {
        elapsed++;
      }

      const mins = Math.floor(remaining / 60);
      const secs = remaining % 60;

      setTimeLeft({
        minutes: mins.toString().padStart(2, "0"),
        seconds: secs.toString().padStart(2, "0"),
      });
    }, 1000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* MOBILE STICKY BOTTOM BAR (md:hidden) */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-brand-bg/90 backdrop-blur-xl border-t border-white/10 px-4 py-3 pb-safe shadow-[0_-10px_35px_rgba(10,10,20,0.9)] pb-[env(safe-area-inset-bottom)]"
          >
            <div className="flex items-center justify-between space-x-3 max-w-md mx-auto">
              <div className="flex flex-col">
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-2xl font-heading font-black text-brand-lime tracking-tight">
                    ₹{WORKSHOP_CONFIG.price}
                  </span>
                  <span className="text-xs text-brand-text-body line-through opacity-60">
                    ₹{WORKSHOP_CONFIG.originalPrice}
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-[9px] text-brand-lime font-mono">
                  <Flame className="h-2.5 w-2.5 animate-pulse" />
                  <span>Offer closes: {timeLeft.minutes}:{timeLeft.seconds}</span>
                </div>
              </div>
              
              <a
                href={WORKSHOP_CONFIG.razorpayLink}
                onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
                className="flex-1 max-w-[180px] bg-brand-gradient hover:brightness-110 font-heading font-extrabold text-white text-xs py-3 px-4 rounded-full flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(124,58,237,0.3)] select-none text-center"
              >
                Join Now <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP SLIM STICKY TOP-RIGHT BUTTON (hidden md:flex) */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-6 z-50 hidden md:flex items-center space-x-3.5 bg-brand-bg/80 backdrop-blur-md border border-white/10 p-2.5 pl-4 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
          >
            <div className="text-right">
              <div className="flex items-baseline justify-end space-x-1">
                <span className="text-base font-heading font-black text-brand-lime">
                  ₹{WORKSHOP_CONFIG.price}
                </span>
                <span className="text-[10px] text-brand-text-body line-through">
                  ₹{WORKSHOP_CONFIG.originalPrice}
                </span>
              </div>
              <p className="text-[8px] text-brand-lime font-mono leading-none">
                Closing in: {timeLeft.minutes}:{timeLeft.seconds}
              </p>
            </div>
            
            <a
              href={WORKSHOP_CONFIG.razorpayLink}
              onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
              className="bg-brand-gradient hover:brightness-110 font-heading font-bold text-white text-xs px-5 py-2.5 rounded-full flex items-center gap-1 shadow-[0_0_10px_rgba(124,58,237,0.2)]"
            >
              Join Now <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StickyMobileCTA;
