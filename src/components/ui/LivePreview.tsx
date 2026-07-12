"use client";

import React from "react";
import LottiePlayer from "@/components/ui/LottiePlayer";

export const LivePreview: React.FC = () => {
  return (
    <div className="w-full mx-auto flex items-center justify-center select-none py-1">
      {/* DESKTOP ANIMATION: 1600x900 (16:9) */}
      <div className="hidden md:block w-full aspect-[16/9] relative overflow-hidden">
        <LottiePlayer 
          animationDataPath="/animations/ai_assembly_line.json" 
          eager={true}
          className="relative z-10 w-full h-full"
        />
      </div>

      {/* MOBILE ANIMATION: 600x900 (2:3) */}
      <div className="block md:hidden w-full max-w-[360px] aspect-[2/3] relative overflow-hidden">
        <LottiePlayer 
          animationDataPath="/animations/ai_assembly_line_mobile.json" 
          eager={true}
          className="relative z-10 w-full h-full"
        />
      </div>
    </div>
  );
};

export default LivePreview;
