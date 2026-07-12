"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  glow?: boolean;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  children,
  onClick,
  href,
  className = "",
  glow = true,
}) => {
  const content = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative z-10 flex items-center justify-center w-full h-full font-heading font-bold text-white tracking-wide rounded-full px-8 py-4 transition-all duration-300 ${
        glow ? "animate-pulse-glow" : ""
      } bg-brand-gradient hover:brightness-110`}
    >
      {children}
    </motion.span>
  );

  const wrapperClass = `relative inline-flex items-center justify-center p-[2px] rounded-full group cursor-pointer text-center select-none ${className}`;

  if (href) {
    return (
      <Link href={href} className={wrapperClass}>
        {/* Glow backdrop shadow */}
        {glow && (
          <span className="absolute inset-0 rounded-full bg-brand-gradient opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-300" />
        )}
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={wrapperClass}>
      {/* Glow backdrop shadow */}
      {glow && (
        <span className="absolute inset-0 rounded-full bg-brand-gradient opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-300" />
      )}
      {content}
    </button>
  );
};

export default GradientButton;
