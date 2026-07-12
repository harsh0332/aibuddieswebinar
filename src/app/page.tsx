"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import AnnouncementBar from "@/components/ui/AnnouncementBar";
import CountdownTimer from "@/components/ui/CountdownTimer";
import AvatarStack from "@/components/ui/AvatarStack";
import LivePreview from "@/components/ui/LivePreview";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";
import GlassCard from "@/components/ui/GlassCard";
import ExitIntentModal from "@/components/ui/ExitIntentModal";
import LottiePlayer from "@/components/ui/LottiePlayer";
import AuroraBg from "@/components/ui/AuroraBg";

// Lazy-load below-the-fold components to reduce Initial JS Footprint
const TheShift = dynamic(() => import("@/components/sections/TheShift"));
const Curriculum = dynamic(() => import("@/components/sections/Curriculum"));
const CaseStudies = dynamic(() => import("@/components/sections/CaseStudies"));
const Mentors = dynamic(() => import("@/components/sections/Mentors"));
const ValueStack = dynamic(() => import("@/components/sections/ValueStack"));
const Guarantee = dynamic(() => import("@/components/sections/Guarantee"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const Qualification = dynamic(() => import("@/components/sections/Qualification"));
const FAQ = dynamic(() => import("@/components/sections/FAQ"));
const FinalCTA = dynamic(() => import("@/components/sections/FinalCTA"));

import { WORKSHOP_CONFIG } from "@/config/workshop";
import { getWorkshopSundayDate, getSeatStats } from "@/lib/urgency";
import { initUtmTracking, handleCtaRedirect, triggerMetaPixel } from "@/lib/tracking";
import { Sparkles, ShieldCheck, Flame } from "lucide-react";

export default function Home() {
  const [workshopDate, setWorkshopDate] = useState<string>("");
  const stats = getSeatStats();

  useEffect(() => {
    // 1. Calculate dynamic evergreen dates
    setWorkshopDate(getWorkshopSundayDate());

    // 2. Initialize UTM preservation parameters
    initUtmTracking();

    // 3. Scroll depth tracker: fire event when user scrolls past 50%
    let scrollFired = false;
    const checkScrollDepth = () => {
      if (scrollFired) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = (window.scrollY / docHeight) * 100;
      if (percent >= 50) {
        scrollFired = true;
        triggerMetaPixel("ViewContent", {
          content_name: "Webinar Page Middle Stack",
          content_category: "Scroll Depth",
        });
        window.removeEventListener("scroll", checkScrollDepth);
      }
    };
    window.addEventListener("scroll", checkScrollDepth);
    return () => window.removeEventListener("scroll", checkScrollDepth);
  }, []);

  const socialProofAvatars = [
    { id: 1, initials: "RY", bgColor: "bg-gradient-to-tr from-purple-600 to-indigo-600" },
    { id: 2, initials: "AM", bgColor: "bg-gradient-to-tr from-cyan-500 to-blue-600" },
    { id: 3, initials: "SK", bgColor: "bg-gradient-to-tr from-pink-500 to-rose-600" },
    { id: 4, initials: "VM", bgColor: "bg-gradient-to-tr from-emerald-500 to-teal-600" },
    { id: 5, initials: "NP", bgColor: "bg-gradient-to-tr from-amber-500 to-orange-600" },
    { id: 6, initials: "JB", bgColor: "bg-gradient-to-tr from-violet-600 to-fuchsia-600" },
    { id: 7, initials: "TC", bgColor: "bg-gradient-to-tr from-indigo-500 to-purple-600" },
    { id: 8, initials: "HR", bgColor: "bg-gradient-to-tr from-cyan-600 to-teal-600" },
  ];

  return (
    <main className="min-h-screen bg-brand-bg relative flex flex-col justify-between overflow-x-hidden pb-16">
      
      {/* Drifting Aurora backgrounds and box-shadow starfield */}
      <AuroraBg />

      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-6">
        
        {/* HERO SECTION */}
        <section className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto py-4 md:py-10">
          
          {/* 1. AI Buddies logo + trust chip */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 mt-2 select-none">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-9 w-9 relative select-none pointer-events-none shrink-0">
                <LottiePlayer animationDataPath="/animations/logo_shimmer.json" className="w-full h-full" />
              </div>
              <span className="font-heading font-extrabold text-base tracking-wider text-white">
                AI <span className="text-brand-cyan">BUDDIES</span>
              </span>
            </Link>
            <span className="hidden sm:inline text-white/20">|</span>
            <div className="flex items-center space-x-1 bg-white/5 border border-white/10 px-3.5 py-1 rounded-full text-xs font-medium text-brand-text-body">
              <span className="text-yellow-400">★</span>
              <span>4.8/5 from 2,000+ learners</span>
            </div>
          </div>

          {/* 2. Eyebrow badge (glass pill) */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-red-500/30 bg-red-500/5 text-red-400 font-heading font-bold text-[10px] md:text-xs uppercase tracking-wider mb-6 shadow-[0_0_15px_rgba(239,68,68,0.05)]">
            <div className="w-12 h-6 mr-1 shrink-0 select-none pointer-events-none">
              <LottiePlayer animationDataPath="/animations/live_badge.json" className="w-full h-full" />
            </div>
            3-HOUR LIVE WORKSHOP — NOT RECORDED
          </div>

          {/* 3. H1 (the money headline) */}
          <h1 className="font-heading font-black text-[28px] sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15] mb-5 max-w-3xl px-2">
            Learn{" "}
            <span className="text-transparent bg-clip-text bg-brand-gradient">
              6 AI Skills
            </span>{" "}
            That Brands Pay{" "}
            <span className="text-transparent bg-clip-text bg-brand-gradient">
              ₹15,000–₹50,000
            </span>{" "}
            For — LIVE, In Just 3 Hours
          </h1>

          {/* 4. Subheadline */}
          <p className="text-xs sm:text-sm md:text-base text-brand-text-body max-w-2xl leading-relaxed mb-6 font-sans px-3">
            <span className="text-white font-semibold">AI Ads</span> •{" "}
            <span className="text-white font-semibold">AI Videos</span> •{" "}
            <span className="text-white font-semibold">AI Avatars</span> •{" "}
            <span className="text-white font-semibold">AI Music</span> •{" "}
            <span className="text-white font-semibold">AI Voice Agents</span> •{" "}
            <span className="text-white font-semibold">n8n Automation</span> — sab kuch LIVE build hoga, aapke saamne.{" "}
            <span className="text-brand-cyan font-bold block sm:inline mt-1">No theory. No boring slides. Sirf real skills.</span>
          </p>

          {/* 5. VISUAL: Layered Live Demo composite */}
          <div className="w-full max-w-md mx-auto mb-6 md:mb-10">
            <LivePreview />
          </div>

          {/* 6. PRICE BLOCK (glass card) */}
          <div className="w-full max-w-md mx-auto mb-8 p-6 rounded-2xl glass-card-border bg-white/[0.02] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] md:text-xs text-brand-text-body font-mono">
                Total Value: <span className="line-through text-white/40">₹{WORKSHOP_CONFIG.anchorPrice}</span>
              </span>
              <span className="text-[9px] uppercase font-bold tracking-wider text-brand-lime bg-brand-lime/10 px-2 py-0.5 rounded border border-brand-lime/20">
                Special Offer
              </span>
            </div>
            
            <div className="flex items-baseline justify-center space-x-2.5 mb-5 select-none">
              <span className="text-xs font-sans text-brand-text-body font-semibold">Today&apos;s Price:</span>
              <span className="text-5xl font-heading font-black text-brand-lime tracking-tight shadow-[0_0_15px_rgba(191,255,60,0.1)]">
                ₹{WORKSHOP_CONFIG.price}
              </span>
              <span className="text-xs text-brand-lime/80 font-bold font-heading tracking-wide">
                (less than one chai ☕)
              </span>
            </div>
            
            <div className="relative w-full overflow-hidden rounded-full mb-3.5">
              <a
                href={WORKSHOP_CONFIG.razorpayLink}
                onClick={(e) => handleCtaRedirect(e, WORKSHOP_CONFIG.razorpayLink)}
                className="w-full bg-brand-gradient hover:brightness-110 font-heading font-black text-white text-base py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(124,58,237,0.35)] animate-pulse-glow transition-all duration-300 text-center select-none"
              >
                Reserve My Seat for ₹{WORKSHOP_CONFIG.price} →
              </a>
              {/* Overlay Lottie Glow Sweep */}
              <div className="absolute inset-0 pointer-events-none select-none mix-blend-screen opacity-70">
                <LottiePlayer animationDataPath="/animations/cta_glow_sweep.json" className="w-full h-full" />
              </div>
            </div>
            
            <p className="text-[9px] md:text-[10px] text-brand-text-body font-mono flex items-center justify-center gap-1.5 opacity-90">
              <span>🔒 100% Money-Back Guarantee</span>
              <span>•</span>
              <span>Instant WhatsApp Confirmation</span>
            </p>

            {/* Dynamic Seats Progress Bar */}
            <div className="mt-4 pt-4 border-t border-white/5 text-left">
              <div className="flex justify-between items-center text-[10px] md:text-xs text-brand-text-body/80 mb-1.5 font-sans font-medium">
                <span>Seats remaining: <span className="text-brand-lime font-bold">{stats.remaining}</span></span>
                <span className="font-bold text-white">{stats.filled}/{stats.total} seats filled</span>
              </div>
              <div className="w-full aspect-[25/1] relative select-none pointer-events-none overflow-hidden rounded-full">
                <LottiePlayer 
                  animationDataPath="/animations/seat_progress.json" 
                  playOnce={true} 
                  className="w-full h-full" 
                />
              </div>
            </div>
          </div>

          {/* 7. Event details strip */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-sm sm:max-w-xl mx-auto text-[10px] md:text-xs">
            <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 font-sans font-medium text-brand-text-body flex items-center gap-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
              <span className="shrink-0 text-base">📅</span> <span>{workshopDate || "Upcoming Sunday"}</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 font-sans font-medium text-brand-text-body flex items-center gap-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
              <span className="shrink-0 text-base">⏰</span> <span>{WORKSHOP_CONFIG.time}</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 font-sans font-medium text-brand-text-body flex items-center gap-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
              <span className="shrink-0 text-base">📍</span> <span>Live on Zoom</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 font-sans font-medium text-brand-text-body flex items-center gap-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
              <span className="shrink-0 text-base">🗣️</span> <span>Hindi + English</span>
            </div>
          </div>

          {/* 8. COUNTDOWN TIMER */}
          <div className="w-full max-w-xs mx-auto mb-8">
            <CountdownTimer className="border-brand-lime/10" />
          </div>

          {/* 9. Social proof avatar stack */}
          <div className="w-full max-w-md mx-auto flex justify-center py-2 border-t border-white/5">
            <AvatarStack
              avatars={socialProofAvatars}
              countText="Riya, Aman & 2,847 others enrolled this month"
              className="justify-center"
            />
          </div>

        </section>

        {/* SECTION A: The Shift */}
        <TheShift />

        {/* SECTION B: What You'll Build LIVE */}
        <Curriculum />

        {/* SECTION C: Real Clients Case Studies */}
        <CaseStudies />

        {/* SECTION D: Mentors */}
        <Mentors />

        {/* SECTION E: Value Stack */}
        <ValueStack />

        {/* SECTION F: Guarantee Risk Reversal */}
        <Guarantee />

        {/* SECTION G: Testimonials Proof Wall */}
        <Testimonials />

        {/* SECTION H: Is This For You */}
        <Qualification />

        {/* SECTION I: FAQ Accordion */}
        <FAQ />

        {/* SECTION J: Final CTA & Legal Footer */}
        <FinalCTA />

      </div>

      {/* Funnel route preview cards block (Staging Navigation) */}
      <section className="max-w-4xl mx-auto w-full px-6 py-8 relative z-10 border-t border-white/5">
        <div className="text-center mb-6">
          <p className="text-[10px] uppercase font-mono tracking-widest text-brand-cyan">Funnel Staging Map</p>
        </div>
        <GlassCard animate={true} className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div>
            <div className="flex items-center space-x-2 text-brand-cyan mb-2">
              <Sparkles className="h-4.5 w-4.5" />
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white">Funnel entry</h4>
            </div>
            <p className="text-xs text-brand-text-body mb-3 leading-relaxed">
              Interactive design tokens checklist showcasing layout component styles.
            </p>
            <Link href="/styleguide" className="text-xs text-brand-cyan hover:underline font-bold">
              View Style Guide →
            </Link>
          </div>

          <div className="pt-6 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-white/10">
            <div className="flex items-center space-x-2 text-brand-violet mb-2">
              <ShieldCheck className="h-4.5 w-4.5" />
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white">Confirmation page</h4>
            </div>
            <p className="text-xs text-brand-text-body mb-3 leading-relaxed">
              Scaffolded confirmation flow capturing leads and delivering instructions.
            </p>
            <Link href="/thankyou" className="text-xs text-brand-violet hover:underline font-bold">
              Launch /thankyou Shell →
            </Link>
          </div>

          <div className="pt-6 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-white/10">
            <div className="flex items-center space-x-2 text-brand-lime mb-2">
              <Flame className="h-4.5 w-4.5" />
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white">Upgrade offer</h4>
            </div>
            <p className="text-xs text-brand-text-body mb-3 leading-relaxed">
              VIP ticket upgrades and resource vaults to increase Average Order Value (AOV).
            </p>
            <Link href="/upgrade" className="text-xs text-brand-lime hover:underline font-bold">
              Launch /upgrade Shell →
            </Link>
          </div>
        </GlassCard>
      </section>

      {/* Sticky Conversion Layer (Mobile + Desktop Top Slim Sticky) */}
      <StickyMobileCTA />

      {/* Exit Intent (desktop) + Scroll Stall (mobile) urgency modal */}
      <ExitIntentModal />

    </main>
  );
}
