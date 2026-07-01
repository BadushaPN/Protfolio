"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  duration?: number; // ms
  distance?: string; // translate distance like "translate-y-8"
  direction?: "up" | "down" | "left" | "right" | "none";
  threshold?: number;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 800,
  distance = "translate-y-8",
  direction = "up",
  threshold = 0.1,
  once = true,
}: ScrollRevealProps) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasMounted(true);
    
    // Fallback if IntersectionObserver is not supported
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsIntersecting(false);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -80px 0px", // triggers slightly before entering the viewport fully
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, once]);

  // Determine standard transform based on direction
  const getDirectionClass = () => {
    // During SSR or before mounting, keep it visible for SEO crawler compatibility
    if (!hasMounted) return "";
    
    if (!isIntersecting) {
      switch (direction) {
        case "up":
          return distance;
        case "down":
          return `-${distance}`;
        case "left":
          return "translate-x-8";
        case "right":
          return "-translate-x-8";
        case "none":
        default:
          return "";
      }
    }
    return "translate-x-0 translate-y-0";
  };

  const opacityClass = !hasMounted || isIntersecting ? "opacity-100" : "opacity-0 pointer-events-none";

  const transitionStyle = {
    transitionDuration: hasMounted ? `${duration}ms` : "0ms",
    transitionDelay: hasMounted ? `${delay}ms` : "0ms",
  };

  return (
    <div
      ref={ref}
      style={transitionStyle}
      className={`transition-all ease-[cubic-bezier(0.215,0.61,0.355,1)] ${opacityClass} ${getDirectionClass()} ${className}`}
    >
      {children}
    </div>
  );
}
