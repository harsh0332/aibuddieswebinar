"use client";

import React from "react";
import { motion } from "framer-motion";

interface BadgeProps {
  text: string;
  variant?: "primary" | "urgency";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "primary",
  className = "",
}) => {
  const isUrgency = variant === "urgency";

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-heading font-bold uppercase tracking-wider ${
        isUrgency
          ? "bg-brand-lime/10 text-brand-lime border border-brand-lime/30 shadow-[0_0_10px_rgba(191,255,60,0.15)]"
          : "bg-brand-violet/10 text-brand-cyan border border-brand-cyan/20"
      } ${className}`}
    >
      {isUrgency && (
        <span className="relative flex h-2 w-2 mr-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-lime opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-lime"></span>
        </span>
      )}
      {text}
    </motion.span>
  );
};

export default Badge;
