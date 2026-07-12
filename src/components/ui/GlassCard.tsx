"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  animate = true,
  delay = 0,
}) => {
  const cardContent = (
    <div
      className={`glass-card-border glass-card-glow rounded-2xl p-6 md:p-8 backdrop-blur-md transition-all duration-500 overflow-hidden ${className}`}
    >
      {/* Background ambient spotlight effect */}
      <div className="absolute -right-20 -top-20 w-40 h-40 bg-brand-violet/10 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-violet/25 transition-all duration-500" />
      <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-brand-cyan/5 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-cyan/20 transition-all duration-500" />
      
      <div className="relative z-10">{children}</div>
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay }}
        className="group relative"
      >
        {cardContent}
      </motion.div>
    );
  }

  return <div className="group relative">{cardContent}</div>;
};

export default GlassCard;
