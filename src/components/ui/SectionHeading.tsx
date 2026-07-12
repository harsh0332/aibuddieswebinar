"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  highlightedText?: string;
  preTitle?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  highlightedText,
  preTitle,
  description,
  align = "center",
  className = "",
}) => {
  const isCenter = align === "center";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`flex flex-col mb-12 md:mb-16 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {preTitle && (
        <motion.span
          variants={itemVariants}
          className="text-xs font-heading font-bold uppercase tracking-widest text-brand-cyan mb-3 bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/20"
        >
          {preTitle}
        </motion.span>
      )}

      <motion.h2
        variants={itemVariants}
        className="font-heading font-bold text-3xl md:text-5xl text-brand-text-head tracking-tight max-w-3xl leading-[1.15]"
      >
        {title}{" "}
        {highlightedText && (
          <span className="text-transparent bg-clip-text bg-brand-gradient">
            {highlightedText}
          </span>
        )}
      </motion.h2>

      {description && (
        <motion.p
          variants={itemVariants}
          className="mt-4 text-brand-text-body text-base md:text-lg max-w-2xl leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
