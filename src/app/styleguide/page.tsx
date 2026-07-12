"use client";

import React, { useState } from "react";
import Badge from "@/components/ui/Badge";
import GradientButton from "@/components/ui/GradientButton";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import CountdownTimer from "@/components/ui/CountdownTimer";
import AvatarStack from "@/components/ui/AvatarStack";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";
import LottiePlayer from "@/components/ui/LottiePlayer";
import { Eye, ShieldAlert, Sparkles, Layout, Palette, Type, Clock, Film } from "lucide-react";

export default function StyleGuide() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <main className="min-h-screen bg-brand-bg relative pb-24 px-4 sm:px-6 lg:px-8">
      {/* Background radial gradients for ambient environment */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-violet/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-lime/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header section */}
      <div className="max-w-7xl mx-auto pt-16 pb-10 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan animate-pulse" />
              <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan">
                Design System Showcase
              </span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl text-brand-text-head tracking-tight leading-none">
              AI Buddies <span className="text-transparent bg-clip-text bg-brand-gradient">Premium Dark</span>
            </h1>
            <p className="mt-3 text-brand-text-body text-base max-w-xl">
              A comprehensive system designed for ultra-high conversion mobile funnels. Built using Next.js 14, Tailwind CSS, and Framer Motion.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Badge text="Next.js 14" variant="primary" />
            <Badge text="Tailwind 3" variant="primary" />
            <Badge text="Framer Motion" variant="primary" />
            <Badge text="₹9 Webinar Funnel" variant="urgency" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar / Quick Navigation */}
        <aside className="lg:col-span-1 space-y-3 lg:sticky lg:top-8 h-fit">
          <p className="text-xs font-heading font-bold uppercase tracking-wider text-brand-text-body/60 px-3">
            Navigation
          </p>
          {[
            { id: "tokens", label: "Design Tokens", icon: Palette },
            { id: "typography", label: "Typography", icon: Type },
            { id: "headings", label: "Section Headings", icon: Layout },
            { id: "buttons", label: "Action Elements", icon: Sparkles },
            { id: "cards", label: "Containers (Glass)", icon: Eye },
            { id: "urgency", label: "Urgency System", icon: Clock },
            { id: "lottie", label: "Lottie Animations", icon: Film },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-brand-text-body hover:text-white transition-all duration-200"
            >
              <item.icon className="h-4.5 w-4.5 text-brand-cyan" />
              <span className="text-sm font-heading font-medium tracking-wide">{item.label}</span>
            </a>
          ))}
        </aside>

        {/* Components Feed */}
        <section className="lg:col-span-3 space-y-16">
          
          {/* Section: Design Tokens */}
          <div id="tokens" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20">
                <Palette className="h-5 w-5 text-brand-violet" />
              </span>
              Color & Accent Tokens
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <GlassCard animate={false} className="h-full">
                <div className="h-16 rounded-xl bg-[#0A0A14] border border-white/10 mb-4 flex items-center justify-center text-xs font-mono">
                  #0A0A14
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">Charcoal Navy</h3>
                <p className="text-xs text-brand-text-body leading-relaxed">
                  Deep base background layer with customized noise overlay for added luxury depth.
                </p>
              </GlassCard>

              <GlassCard animate={false} className="h-full">
                <div className="h-16 rounded-xl bg-brand-gradient mb-4 flex items-center justify-center text-xs font-mono text-white font-bold">
                  Violet → Cyan
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">Brand Identity</h3>
                <p className="text-xs text-brand-text-body leading-relaxed">
                  Primary gradient styling for headers, call-to-actions, visual icons, and interactive elements.
                </p>
              </GlassCard>

              <GlassCard animate={false} className="h-full border-brand-lime/20">
                <div className="h-16 rounded-xl bg-[#BFFF3C] mb-4 flex items-center justify-center text-xs font-mono text-black font-bold">
                  #BFFF3C
                </div>
                <h3 className="font-heading font-bold text-lg mb-1 text-brand-lime">Electric Lime</h3>
                <p className="text-xs text-brand-text-body leading-relaxed">
                  Strictly used for urgency triggers: timers, remaining seat counters, and pricing details.
                </p>
              </GlassCard>
            </div>
          </div>

          {/* Section: Typography */}
          <div id="typography" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20">
                <Type className="h-5 w-5 text-brand-violet" />
              </span>
              Typography & Languages
            </h2>
            <GlassCard animate={false} className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-cyan">
                  Heading Font: Space Grotesk
                </span>
                <p className="font-heading font-bold text-3xl md:text-5xl mt-2 tracking-tight text-white">
                  6 Money-Making AI Skills
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-cyan">
                  Devanagari Fallback: Noto Sans Devanagari
                </span>
                <p className="font-heading font-bold text-2xl md:text-3xl mt-2 tracking-tight text-white leading-relaxed">
                  सीखें 6 AI Skills <span className="text-brand-lime">LIVE Workshop</span> में।
                </p>
                <p className="text-xs text-brand-text-body mt-1">
                  Supports Hinglish expressions seamlessly while remaining locked to premium branding.
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-cyan">
                  Body Font: Inter
                </span>
                <p className="font-sans text-brand-text-body text-base mt-2 leading-relaxed">
                  Indian working professionals, freelancers, and small business owners can leverage simple prompt engineering methodologies to complete tasks 10x faster.
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Section: Headings */}
          <div id="headings" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20">
                <Layout className="h-5 w-5 text-brand-violet" />
              </span>
              Section Headings
            </h2>
            
            <div className="space-y-8 p-6 rounded-2xl bg-white/5 border border-white/5">
              <div>
                <p className="text-xs text-brand-text-body mb-4 font-mono">Alignment: Center</p>
                <SectionHeading
                  preTitle="Interactive Learning"
                  title="Master Content Automation in"
                  highlightedText="Under 3 Hours"
                  description="No coding experience required. We build and launch live generators directly during this masterclass session."
                  align="center"
                />
              </div>

              <div className="pt-8 border-t border-white/5">
                <p className="text-xs text-brand-text-body mb-4 font-mono">Alignment: Left</p>
                <SectionHeading
                  preTitle="High Profit Skills"
                  title="Learn 6 High-Income"
                  highlightedText="AI Abilities"
                  description="Develop prompt libraries, build AI voice clones, and create viral video stacks that sell products automatically."
                  align="left"
                />
              </div>
            </div>
          </div>

          {/* Section: Buttons & Badges */}
          <div id="buttons" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20">
                <Sparkles className="h-5 w-5 text-brand-violet" />
              </span>
              Action Buttons & Social Proof
            </h2>
            
            <GlassCard animate={false} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Buttons showcase */}
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-lg text-white">Gradient CTA Buttons</h3>
                  <div className="space-y-3">
                    <GradientButton className="w-full">
                      Book Seat for ₹9
                    </GradientButton>
                    <p className="text-xs text-center text-brand-text-body">
                      Hover to view ambient outer glow & scale transitions.
                    </p>
                  </div>
                </div>

                {/* Social Proof Showcase */}
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-lg text-white">Avatar Stacks</h3>
                  <div className="space-y-4 py-2">
                    <AvatarStack />
                    <AvatarStack countText="250+ aspiring creators joined in the last hour" />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Badges showcase */}
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-3">Badges</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge text="LIVE Masterclass" variant="primary" />
                    <Badge text="₹9 Only" variant="urgency" />
                    <Badge text="Limited Seats Left" variant="urgency" />
                    <Badge text="Hinglish" variant="primary" />
                  </div>
                </div>

                {/* Click test */}
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-3">Interactive CTA State Test</h3>
                  <GradientButton onClick={() => setClickCount(prev => prev + 1)} glow={false} className="text-sm">
                    Interactive Click Test
                  </GradientButton>
                  <p className="text-xs text-brand-text-body mt-2">
                    Clicked: <span className="text-brand-lime font-bold">{clickCount} times</span>
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Section: Containers */}
          <div id="cards" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20">
                <Eye className="h-5 w-5 text-brand-violet" />
              </span>
              Glassmorphism Cards
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard animate={true} delay={0.1}>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-xl bg-brand-gradient text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">Interactive Reveal</h3>
                </div>
                <p className="text-sm text-brand-text-body leading-relaxed">
                  These containers leverage Framer Motion viewport targets to slide upwards and fade in dynamically as the customer scrolls down their mobile viewport.
                </p>
              </GlassCard>

              <GlassCard animate={true} delay={0.2}>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-xl bg-white/10 text-brand-lime border border-white/5">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">Premium Borders</h3>
                </div>
                <p className="text-sm text-brand-text-body leading-relaxed">
                  Borders utilize masked gradients to render thin 1px accents without requiring double layers or blocking background filter overlays.
                </p>
              </GlassCard>
            </div>
          </div>

          {/* Section: Urgency System */}
          <div id="urgency" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20">
                <Clock className="h-5 w-5 text-brand-violet" />
              </span>
              Urgency & Scarcity Elements
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <GlassCard animate={false} className="border-brand-lime/10">
                <h3 className="font-heading font-bold text-lg text-white mb-2">Electric Lime Scarcity</h3>
                <p className="text-sm text-brand-text-body leading-relaxed mb-4">
                  By matching high-impact urgency widgets with the electric lime accent, we focus customer attention exactly where the buying impulse triggers.
                </p>
                <div className="flex items-center space-x-4">
                  <span className="text-3xl font-heading font-extrabold text-brand-lime">₹9</span>
                  <span className="text-sm text-brand-text-body line-through font-sans">₹999</span>
                  <Badge text="Save 99%" variant="urgency" />
                </div>
              </GlassCard>

              <CountdownTimer />
            </div>
          </div>

          {/* Section: Lottie Animations */}
          <div id="lottie" className="scroll-mt-12 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20">
                <Film className="h-5 w-5 text-brand-cyan" />
              </span>
              Lottie Animation System
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Animation 1: AI Assembly Line */}
              <GlassCard animate={false} className="space-y-4 flex flex-col justify-between">
                <div>
                  <Badge text="Desktop + Mobile Viewports" variant="primary" />
                  <h3 className="font-heading font-bold text-lg text-white mt-2">1. AI Assembly Line</h3>
                  <p className="text-xs text-brand-text-body mt-1">
                    Visualizes one product input photo turning into 6 different automated AI money-making assets.
                  </p>
                </div>
                
                <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-black/40 border border-white/5 relative mt-auto">
                  <LottiePlayer animationDataPath="/animations/ai_assembly_line.json" className="w-full h-full" />
                </div>
              </GlassCard>

              {/* Animation 2: AI Live Call */}
              <GlassCard animate={false} className="space-y-4 flex flex-col justify-between">
                <div>
                  <Badge text="Phone Portrait (800x1000)" variant="urgency" />
                  <h3 className="font-heading font-bold text-lg text-white mt-2">2. AI Live Voice Call</h3>
                  <p className="text-xs text-brand-text-body mt-1">
                    Mock smartphone layout wiggling on call triggers, green tap presses, and active live lime-cyan waveform equalizer lines.
                  </p>
                </div>

                <div className="w-full max-w-[240px] mx-auto aspect-[4/5] rounded-xl overflow-hidden bg-black/40 border border-white/5 relative mt-auto">
                  <LottiePlayer animationDataPath="/animations/ai_live_call.json" className="w-full h-full" />
                </div>
              </GlassCard>

              {/* Animation 3: n8n Flow Pulse */}
              <GlassCard animate={false} className="space-y-4 flex flex-col justify-between">
                <div>
                  <Badge text="Automation Canvas (1200x500)" variant="primary" />
                  <h3 className="font-heading font-bold text-lg text-white mt-2">3. n8n Flow Pulse</h3>
                  <p className="text-xs text-brand-text-body mt-1">
                    5 glass nodes connected by Bezier wires. Data packet travels along wires, triggering node lifts, green wiggles, and popup bubbles.
                  </p>
                </div>

                <div className="w-full aspect-[12/5] rounded-xl overflow-hidden bg-black/40 border border-white/5 relative mt-auto flex items-center justify-center">
                  <LottiePlayer animationDataPath="/animations/n8n_flow_pulse.json" className="w-full h-full" />
                </div>
              </GlassCard>

              {/* Animation 4: Value Receipt */}
              <GlassCard animate={false} className="space-y-4 flex flex-col justify-between">
                <div>
                  <Badge text="Receipt Card (900x1200)" variant="urgency" />
                  <h3 className="font-heading font-bold text-lg text-white mt-2">4. Value Receipt Printing</h3>
                  <p className="text-xs text-brand-text-body mt-1">
                    Glass receipt printing out mechanically, listing 7 assets, cross-tallying the total value, and stamping with the ₹9 lime badge.
                  </p>
                </div>

                <div className="w-full max-w-[240px] mx-auto aspect-[3/4] rounded-xl overflow-hidden bg-black/40 border border-white/5 relative mt-auto">
                  <LottiePlayer animationDataPath="/animations/value_receipt.json" className="w-full h-full" />
                </div>
              </GlassCard>
            </div>

            {/* Sub-Section: Micro-Animations */}
            <div className="space-y-6 pt-8 border-t border-white/5">
              <h3 className="font-heading font-bold text-xl text-white">Lottie Micro-Animations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Micro 1: cta_glow_sweep */}
                <GlassCard animate={false} className="space-y-3 flex flex-col justify-between">
                  <div>
                    <Badge text="400x120" variant="primary" />
                    <h4 className="font-heading font-semibold text-sm text-white mt-1">CTA Glow Sweep</h4>
                    <p className="text-[10px] text-brand-text-body mt-0.5">Diagonal light-streak sweep across button.</p>
                  </div>
                  <div className="w-full aspect-[4/1.2] rounded-lg overflow-hidden bg-white/5 border border-white/5 relative flex items-center justify-center p-2">
                    <LottiePlayer animationDataPath="/animations/cta_glow_sweep.json" className="w-full h-full" />
                  </div>
                </GlassCard>

                {/* Micro 2: live_badge */}
                <GlassCard animate={false} className="space-y-3 flex flex-col justify-between">
                  <div>
                    <Badge text="200x80" variant="urgency" />
                    <h4 className="font-heading font-semibold text-sm text-white mt-1">Live Badge Pulse</h4>
                    <p className="text-[10px] text-brand-text-body mt-0.5">Red broadcast dot with double pulse wave.</p>
                  </div>
                  <div className="w-full aspect-[2.5/1] rounded-lg overflow-hidden bg-white/5 border border-white/5 relative flex items-center justify-center p-2">
                    <LottiePlayer animationDataPath="/animations/live_badge.json" className="w-full h-full" />
                  </div>
                </GlassCard>

                {/* Micro 3: seat_progress */}
                <GlassCard animate={false} className="space-y-3 flex flex-col justify-between">
                  <div>
                    <Badge text="600x24" variant="primary" />
                    <h4 className="font-heading font-semibold text-sm text-white mt-1">Seats Filled Progress</h4>
                    <p className="text-[10px] text-brand-text-body mt-0.5">Filling 0 to 87% bar with edge breathing glow.</p>
                  </div>
                  <div className="w-full aspect-[4/1] rounded-lg overflow-hidden bg-white/5 border border-white/5 relative flex items-center justify-center p-2">
                    <LottiePlayer animationDataPath="/animations/seat_progress.json" className="w-full h-full" />
                  </div>
                </GlassCard>

                {/* Micro 4: logo_shimmer */}
                <GlassCard animate={false} className="space-y-3 flex flex-col justify-between">
                  <div>
                    <Badge text="300x300" variant="primary" />
                    <h4 className="font-heading font-semibold text-sm text-white mt-1">Logo Tile Shimmer</h4>
                    <p className="text-[10px] text-brand-text-body mt-0.5">ab Monogram tile scale breath and shimmer.</p>
                  </div>
                  <div className="w-full aspect-square max-w-[100px] mx-auto rounded-lg overflow-hidden bg-white/5 border border-white/5 relative flex items-center justify-center p-2">
                    <LottiePlayer animationDataPath="/animations/logo_shimmer.json" className="w-full h-full" />
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>

        </section>
      </div>

      {/* Sticky Mobile CTA simulation warning banner */}
      <div className="max-w-7xl mx-auto mt-12 p-4 rounded-xl border border-dashed border-white/20 bg-white/5 text-center">
        <p className="text-xs text-brand-text-body">
          📱 <strong>Mobile Preview:</strong> Shrink your viewport to mobile sizing and scroll down to see the persistent Sticky CTA drawer pop up.
        </p>
      </div>

      {/* Persistent CTA drawer for Mobile */}
      <StickyMobileCTA />
    </main>
  );
}
