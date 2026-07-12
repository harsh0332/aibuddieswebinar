"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { triggerMetaPixel } from "@/lib/tracking";
import { WORKSHOP_CONFIG } from "@/config/workshop";
import { getWorkshopSundayDate } from "@/lib/urgency";
import { CheckCircle2, MessageSquare, Calendar, Compass } from "lucide-react";

export default function ThankYou() {
  const [dateStr, setDateStr] = useState<string>("");
  const [calendarUrl, setCalendarUrl] = useState<string>("");

  useEffect(() => {
    // 1. Calculate dates & dynamic calendar link
    const nextSunday = getWorkshopSundayDate();
    setDateStr(nextSunday);

    const generateCalendarLink = () => {
      const now = new Date();
      const day = now.getDay();
      const daysToAdd = day === 0 ? 7 : (7 - day);
      const targetDate = new Date(now);
      targetDate.setDate(now.getDate() + daysToAdd);

      const formatUTC = (d: Date, hr: number, min: number) => {
        const utcDate = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), hr, min, 0));
        return utcDate.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      };

      const start = formatUTC(targetDate, 8, 30); // 2:00 PM IST (GMT+5:30) is 8:30 AM UTC
      const end = formatUTC(targetDate, 11, 30); // 5:00 PM IST is 11:30 AM UTC

      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=AI+Creator+Stack+Live+Workshop+-+AI+Buddies&dates=${start}/${end}&details=Live+Zoom+workshop+by+AI+Buddies.+Please+check+your+email+and+WhatsApp+for+Zoom+room+credentials.&location=Zoom+Live&sf=true&output=xml`;
    };

    setCalendarUrl(generateCalendarLink());

    // 2. Fire Meta Pixel Purchase Event (Value: 9, Currency: INR)
    triggerMetaPixel("Purchase", {
      value: WORKSHOP_CONFIG.price,
      currency: "INR",
      content_name: "AI Creator Stack Workshop Ticket",
      content_type: "product",
    });

    // 3. Trigger confetti celebration (check prefers-reduced-motion)
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mediaQuery.matches) {
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: NodeJS.Timeout = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
  }, []);

  return (
    <main className="min-h-screen bg-brand-bg relative flex flex-col justify-between overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-violet/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar placeholder */}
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
        
        {/* Confetti / confirmed state */}
        <div className="mb-6 flex justify-center">
          <div className="p-3 rounded-full bg-brand-lime/10 border border-brand-lime/30 text-brand-lime animate-bounce">
            <CheckCircle2 className="h-10 w-10" />
          </div>
        </div>

        <h1 className="font-heading font-black text-4xl md:text-6xl text-white tracking-tight mb-4">
          🎉 You&apos;re In!
        </h1>
        <p className="text-brand-text-body text-base max-w-md mx-auto mb-10 leading-relaxed">
          Aapki seat successfully reserve ho chuki hai. Check your email for Zoom invite codes and workshop assets.
        </p>

        {/* 3-Step Next Steps Stack */}
        <div className="w-full space-y-4 text-left">
          
          {/* Step 1 */}
          <div className="rounded-xl p-5 border border-white/5 bg-white/[0.01] flex items-start gap-4">
            <div className="h-8 w-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan font-bold font-mono text-sm shrink-0">
              1
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm md:text-base text-white">Check WhatsApp Confirmation</h3>
              <p className="text-xs text-brand-text-body mt-1 leading-relaxed">
                We have sent your invoice receipt and quick setup files to your registered WhatsApp number.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="rounded-xl p-5 border border-brand-lime/15 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-8 w-8 rounded-lg bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center text-brand-lime font-bold font-mono text-sm shrink-0">
                2
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm md:text-base text-white">Join the VIP WhatsApp Group</h3>
                <p className="text-xs text-brand-text-body mt-1 leading-relaxed">
                  Join the private batch channel where we share live links and resource files.
                </p>
              </div>
            </div>
            <a
              href={WORKSHOP_CONFIG.whatsappGroupLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-lime text-brand-bg font-heading font-extrabold text-xs py-2.5 px-5 rounded-full flex items-center justify-center gap-1.5 shrink-0 shadow-[0_0_15px_rgba(191,255,60,0.2)] hover:scale-105 transition-transform"
            >
              <MessageSquare className="h-4.5 w-4.5" />
              <span>Join Group Link</span>
            </a>
          </div>

          {/* Step 3 */}
          <div className="rounded-xl p-5 border border-white/5 bg-white/[0.01] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-8 w-8 rounded-lg bg-brand-violet/10 border border-brand-violet/20 flex items-center justify-center text-brand-cyan font-bold font-mono text-sm shrink-0">
                3
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm md:text-base text-white">Add Sunday to Calendar</h3>
                <p className="text-xs text-brand-text-body mt-1 leading-relaxed">
                  Schedule it: {dateStr || "Upcoming Sunday"} at {WORKSHOP_CONFIG.time}. Don&apos;t miss the start!
                </p>
              </div>
            </div>
            {calendarUrl && (
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 text-white font-heading font-bold text-xs py-2.5 px-5 rounded-full flex items-center justify-center gap-1.5 shrink-0 hover:border-white/20 hover:bg-white/5 transition-all"
              >
                <Calendar className="h-4.5 w-4.5 text-brand-cyan" />
                <span>Add to Calendar</span>
              </a>
            )}
          </div>

        </div>

        {/* Soft Teaser Box */}
        <div className="w-full mt-10 p-5 rounded-2xl glass-card-border border-brand-violet/20 bg-brand-violet/[0.01] text-left relative overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
          <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-brand-violet/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex items-center space-x-2.5 mb-2 text-brand-cyan">
            <Compass className="h-4.5 w-4.5 shrink-0" />
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider">A Special Opportunity</h4>
          </div>
          <p className="text-xs text-brand-text-body leading-relaxed">
            Want us to build WITH you for 30 days? Watch closely for a highly special scaling opportunity revealed live inside the workshop session. 👀
          </p>
        </div>

      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-8 text-center text-xs text-brand-text-body/50 relative z-10 bg-brand-bg space-y-4">
        <div className="flex justify-center space-x-4 text-[10px] text-brand-text-body/75">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
          <Link href="/refund" className="hover:underline">Refund Policy</Link>
          <Link href="/contact" className="hover:underline">Contact Us</Link>
        </div>
        <p className="max-w-md mx-auto text-[10px] px-4 leading-relaxed">
          This site is not a part of the Facebook™/Meta™ website. AI Buddies teaches practical AI workflows. We make no specific revenue guarantees.
        </p>
        <p>© {new Date().getFullYear()} AI Buddies. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
