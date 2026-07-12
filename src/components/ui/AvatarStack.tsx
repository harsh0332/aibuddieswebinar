"use client";

import React from "react";
import { motion } from "framer-motion";

interface Avatar {
  id: number;
  initials: string;
  bgColor: string;
}

interface AvatarStackProps {
  avatars?: Avatar[];
  countText?: string;
  className?: string;
}

const defaultAvatars: Avatar[] = [
  { id: 1, initials: "AM", bgColor: "bg-purple-600" },
  { id: 2, initials: "RK", bgColor: "bg-cyan-600" },
  { id: 3, initials: "SS", bgColor: "bg-pink-600" },
  { id: 4, initials: "VP", bgColor: "bg-teal-600" },
  { id: 5, initials: "NJ", bgColor: "bg-indigo-600" },
];

export const AvatarStack: React.FC<AvatarStackProps> = ({
  avatars = defaultAvatars,
  countText = "14,200+ professionals registered",
  className = "",
}) => {
  return (
    <div className={`flex flex-col sm:flex-row items-center gap-3 ${className}`}>
      <div className="flex -space-x-3 overflow-hidden">
        {avatars.map((avatar, idx) => (
          <motion.div
            key={avatar.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            className={`inline-block h-9 w-9 rounded-full ring-2 ring-brand-bg ${avatar.bgColor} flex items-center justify-center select-none`}
          >
            <span className="text-[9px] font-heading font-black text-white tracking-tighter">
              {avatar.initials}
            </span>
          </motion.div>
        ))}
      </div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-xs md:text-sm font-sans font-medium text-brand-text-body text-center sm:text-left"
      >
        <span className="text-white font-bold">{countText.split(" ")[0]}</span>{" "}
        {countText.split(" ").slice(1).join(" ")}
      </motion.p>
    </div>
  );
};

export default AvatarStack;
