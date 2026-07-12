"use client";

import React, { useEffect, useState } from "react";
import { getWorkshopSundayDate, getSeatStats } from "@/lib/urgency";

export const AnnouncementBar: React.FC = () => {
  const [dateStr, setDateStr] = useState<string>("");
  const stats = getSeatStats();

  useEffect(() => {
    setDateStr(getWorkshopSundayDate());
  }, []);

  return (
    <div className="w-full bg-[#0E0E1C] border-b border-white/5 py-2.5 px-4 text-center sticky top-0 z-50">
      <p className="text-xs md:text-sm font-heading font-medium tracking-wide text-brand-text-body flex items-center justify-center flex-wrap gap-x-2 gap-y-1">
        <span className="text-brand-lime font-bold flex items-center gap-1">
          <span className="animate-pulse">⚡</span> Next LIVE Batch:
        </span>
        <span className="text-white font-bold">{dateStr || "Upcoming Sunday"}</span>
        <span className="text-white/20">•</span>
        <span>Only {stats.total} seats per batch</span>
        <span className="text-white/20">•</span>
        <span className="text-brand-lime font-bold bg-brand-lime/10 px-2 py-0.5 rounded-full text-[10px] md:text-xs">
          {stats.percentage}% seats filled
        </span>
      </p>
    </div>
  );
};

export default AnnouncementBar;
