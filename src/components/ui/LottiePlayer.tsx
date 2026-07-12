/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import LottieErrorBoundary from "./LottieErrorBoundary";

// Dynamic import of lottie-react to prevent SSR rendering and main-bundle JS inflation
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface LottiePlayerProps {
  animationDataPath: string;
  eager?: boolean;
  playOnce?: boolean;
  onEnterFrame?: (frame: number) => void;
  onComplete?: () => void;
  className?: string;
  style?: React.CSSProperties;
  fallback?: React.ReactNode;
}

export const LottiePlayerInner: React.FC<LottiePlayerProps> = ({
  animationDataPath,
  eager = false,
  playOnce = false,
  onEnterFrame,
  onComplete,
  className = "",
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lottieInstanceRef = useRef<any>(null);

  const [isInView, setIsInView] = useState(eager);
  const [animationData, setAnimationData] = useState<any>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Detect prefers-reduced-motion media query
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // 2. IntersectionObserver to detect viewport reach (+200px offset)
  useEffect(() => {
    if (eager) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        rootMargin: "200px",
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [eager]);

  // 3. Load the JSON data dynamically once within reach/view
  useEffect(() => {
    if (!isInView || animationData) return;

    let active = true;
    fetch(animationDataPath)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch Lottie JSON: ${res.statusText}`);
        return res.json();
      })
      .then((data) => {
        if (active) {
          setAnimationData(data);
          setIsLoaded(true);
        }
      })
      .catch((err) => {
        console.error("Error loading Lottie animation data:", err);
      });

    return () => {
      active = false;
    };
  }, [isInView, animationDataPath, animationData]);

  // 4. Play/Pause based on viewport visibility and reduced motion setting
  useEffect(() => {
    if (!lottieInstanceRef.current) return;

    if (isInView && !prefersReducedMotion) {
      lottieInstanceRef.current.play();
    } else {
      lottieInstanceRef.current.pause();
    }
  }, [isInView, prefersReducedMotion]);

  // 5. Connect frame listener callbacks
  useEffect(() => {
    const anim = lottieInstanceRef.current;
    if (!anim || !onEnterFrame) return;

    const handleEnterFrame = (e: any) => {
      if (e && typeof e.currentTime === "number") {
        onEnterFrame(e.currentTime);
      }
    };

    anim.addEventListener("enterFrame", handleEnterFrame);
    return () => {
      anim.removeEventListener("enterFrame", handleEnterFrame);
    };
  }, [animationData, onEnterFrame]);

  // Render static first frame poster if reduced-motion is requested
  const lottieOptions = {
    animationData,
    loop: !playOnce,
    autoplay: !prefersReducedMotion && isInView,
    rendererSettings: {
      progressiveLoad: true,
      hideOnTransparentPlay: true,
      className: "w-full h-full block",
      // Cap device pixel ratio at 2 to optimize memory footprint
      devicePixelRatio: 2,
    },
    onComplete: () => {
      if (onComplete) onComplete();
    },
  };

  return (
    <div
      ref={containerRef}
      className={`w-full h-full relative ${className}`}
      style={style}
    >
      {/* Visual Shimmer Loading Skeleton */}
      {(!isLoaded || !animationData) && (
        <div className="absolute inset-0 bg-white/[0.01] rounded-2xl animate-pulse flex items-center justify-center border border-white/5">
          <span className="text-[10px] font-mono text-brand-text-body/40">Loading UI Component...</span>
        </div>
      )}
      
      {animationData && (
        <Lottie
          lottieRef={lottieInstanceRef}
          {...lottieOptions}
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
};

export const LottiePlayer: React.FC<LottiePlayerProps> = (props) => {
  return (
    <LottieErrorBoundary fallback={props.fallback || <div className="w-full h-full bg-white/[0.02] border border-white/5 rounded-2xl" />}>
      <LottiePlayerInner {...props} />
    </LottieErrorBoundary>
  );
};

export default LottiePlayer;
