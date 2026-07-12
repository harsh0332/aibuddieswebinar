"use client";

import React, { useMemo } from "react";

interface AuroraBgProps {
  intensity?: number; // Multiply all opacity tokens (default: 1.0)
  className?: string;
}

export const AuroraBg: React.FC<AuroraBgProps> = ({ intensity = 1.0, className = "" }) => {
  // Generate static star coordinates coordinates to prevent SSR/hydration mismatch
  const starFieldBoxShadow = useMemo(() => {
    const starCoords = [
      "12vw 18vh", "24vw 82vh", "85vw 14vh", "41vw 32vh", "92vw 88vh", "7vw 64vh", "54vw 73vh", "63vw 22vh",
      "88vw 51vh", "15vw 47vh", "33vw 95vh", "72vw 61vh", "96vw 15vh", "3vw 12vh", "51vw 85vh", "67vw 41vh",
      "22vw 36vh", "79vw 89vh", "48vw 53vh", "83vw 77vh", "18vw 68vh", "59vw 19vh", "37vw 81vh", "90vw 29vh",
      "5vw 92vh", "28vw 57vh", "75vw 44vh", "44vw 6vh", "61vw 98vh", "11vw 79vh", "82vw 3vh", "50vw 27vh",
      "69vw 70vh", "93vw 66vh", "14vw 2vh", "39vw 49vh", "87vw 91vh", "27vw 16vh", "58vw 84vh", "70vw 9vh"
    ];
    // Map to box-shadow elements
    return starCoords.map(coord => `${coord} 0px 1px rgba(250, 250, 250, ${0.15 * intensity})`).join(", ");
  }, [intensity]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
      {/* 1. VIOLET GRADIENT BLOB (top-left, 45vw, 12% opacity, 120px blur) */}
      <div 
        className="absolute top-[-10%] left-[-10%] rounded-full blur-[120px] will-change-transform"
        style={{
          width: "45vw",
          height: "45vw",
          background: `radial-gradient(circle, rgba(124, 58, 237, ${0.12 * intensity}) 0%, transparent 80%)`,
          animation: "aurora-drift-violet 25s infinite alternate ease-in-out",
        }}
      />

      {/* 2. CYAN GRADIENT BLOB (bottom-right, 55vw, 10% opacity, 120px blur) */}
      <div 
        className="absolute bottom-[-10%] right-[-10%] rounded-full blur-[120px] will-change-transform"
        style={{
          width: "55vw",
          height: "55vw",
          background: `radial-gradient(circle, rgba(6, 182, 212, ${0.10 * intensity}) 0%, transparent 80%)`,
          animation: "aurora-drift-cyan 33s infinite alternate ease-in-out",
        }}
      />

      {/* 3. 3% NOISE OVERLAY */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* 4. STARFIELD DOTS (twinkling on a 60s loop) */}
      <div 
        className="absolute inset-0"
        style={{
          boxShadow: starFieldBoxShadow,
          animation: "star-twinkle 60s infinite ease-in-out",
          width: "1px",
          height: "1px",
        }}
      />
    </div>
  );
};

export default AuroraBg;
