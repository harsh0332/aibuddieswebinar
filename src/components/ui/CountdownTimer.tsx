"use client";

import React, { useState, useEffect } from "react";
import { getSecondsUntilMidnightIST, formatTimeRemaining } from "@/lib/urgency";

interface CountdownTimerProps {
  title?: string;
  className?: string;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  title = "⏳ Price increases to ₹499 in:",
  className = "",
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const updateTimer = () => {
      const remainingSeconds = getSecondsUntilMidnightIST();
      setTimeLeft(formatTimeRemaining(remainingSeconds));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div
      className={`flex flex-col items-center justify-center p-4 md:p-5 rounded-2xl glass-card-border w-full max-w-sm mx-auto bg-white/[0.01] ${className}`}
    >
      {title && (
        <span className="text-xs font-heading font-bold uppercase tracking-wider text-brand-text-body mb-3 text-center">
          {title}
        </span>
      )}
      <div className="flex items-center space-x-3">
        {timeBlocks.map((block, idx) => (
          <React.Fragment key={block.label}>
            {idx > 0 && <span className="text-2xl font-bold text-brand-lime/50 animate-pulse">:</span>}
            <div className="flex flex-col items-center">
              <div
                className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-brand-lime font-heading text-2xl md:text-3xl font-extrabold shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_0_15px_rgba(191,255,60,0.08)] tabular-nums"
              >
                {block.value}
              </div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-brand-text-body/60 mt-1.5">
                {block.label}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;
