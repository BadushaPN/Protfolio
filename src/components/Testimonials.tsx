"use client";

import { testimonials } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";
import { useState, useEffect, useRef, useCallback } from "react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);
  const [progress, setProgress] = useState(0);

  const slideDuration = 6000; // 6 seconds

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    setProgress(0);
  }, []);

  // Handle Autoplay & Progress timer
  useEffect(() => {
    if (isHovered) {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
      return;
    }

    const intervalStep = 50; // update progress every 50ms
    const stepIncrement = (intervalStep / slideDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + stepIncrement;
      });
    }, intervalStep);

    autoplayTimer.current = timer;

    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  // Touch handlers for swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Get matching tech tag based on company
  const getProjectTag = (company: string) => {
    const lower = company.toLowerCase();
    if (lower.includes("learnli")) return "LearnLi Platform";
    if (lower.includes("soulful")) return "Soulful Haven Store";
    if (lower.includes("wedding")) return "WeddingSnap App";
    return "Engineering Partner";
  };

  // Get first letters of names
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("");
  };

  return (
    <section id="reviews" className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Ambient background glows */}
      <div className="absolute bottom-12 right-12 w-[350px] h-[350px] rounded-full bg-accent-indigo/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-12 left-12 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Title */}
        <ScrollReveal>
          <div className="mb-16 max-w-3xl">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">
              05. Client Endorsements
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Vouched by Engineering Leaders
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Feedback from CTOs, founders, and product owners on project execution, code standards, and system design.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Slider */}
        <ScrollReveal delay={100}>
          <div className="relative max-w-4xl mx-auto mt-8">
            <div
              className="overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {testimonials.map((t, index) => {
                  const initials = getInitials(t.author);
                  const tag = getProjectTag(t.company);

                  return (
                    <div key={index} className="w-full flex-shrink-0 px-2 sm:px-4 select-none">
                      <div className="glass-card rounded-2xl border border-white/10 hover:border-accent-blue/30 transition-all duration-500 relative flex flex-col glow-blue/5 overflow-hidden">
                        {/* IDE/Terminal Header */}
                        <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-slate-950/50">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                            <span className="text-[11px] font-mono text-zinc-500 ml-2">
                              testimonial_0{index + 1}.json
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
                            </span>
                            <span className="text-[10px] font-mono text-accent-blue font-semibold tracking-wider uppercase">
                              Verified Partner
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-between flex-grow min-h-[260px]">
                          {/* Rating & Decors */}
                          <div className="flex justify-between items-center mb-6">
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-4 h-4 text-accent-blue fill-current filter drop-shadow-[0_0_2px_rgba(0,240,255,0.7)]"
                                  viewBox="0 0 20 20"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>

                            <span className="font-serif text-5xl text-accent-indigo/20 select-none leading-none -mt-4">
                              &ldquo;
                            </span>
                          </div>

                          {/* Quote Detail */}
                          <p className="text-zinc-200 italic text-sm sm:text-base md:text-lg leading-relaxed relative z-10 mb-8 font-light">
                            {t.quote}
                          </p>

                          {/* Details Footer */}
                          <div className="border-t border-white/5 pt-5 flex items-center justify-between flex-wrap gap-4">
                            <div className="flex items-center gap-3">
                              {/* Avatar Block */}
                              <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-accent-blue/40 via-accent-indigo/40 to-slate-900 p-[1.5px] border border-white/10">
                                <div className="flex items-center justify-center w-full h-full rounded-full bg-[#050814] text-xs font-mono font-bold text-white tracking-wider">
                                  {initials}
                                </div>
                                <span className="absolute -bottom-1 -right-0.5 justify-center items-center flex w-4 h-4 bg-accent-blue border border-slate-950 rounded-full">
                                  <svg className="w-2 h-2 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                </span>
                              </div>

                              <div className="flex flex-col">
                                <span className="font-bold text-sm sm:text-base text-zinc-100 font-sans tracking-tight">
                                  {t.author}
                                </span>
                                <span className="text-[11px] sm:text-xs font-mono text-zinc-400">
                                  {t.role}, <span className="text-accent-blue font-medium">{t.company}</span>
                                </span>
                              </div>
                            </div>

                            {/* Tech Stack Reference */}
                            <div className="text-[10px] sm:text-xs font-mono bg-accent-indigo/15 text-accent-indigo border border-accent-indigo/20 px-3 py-1 rounded-md uppercase tracking-wider">
                              {tag}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop Navigation Floating Arrows */}
            <div className="hidden lg:block">
              <button
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="absolute -left-20 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 bg-slate-950/40 hover:bg-accent-blue/10 hover:border-accent-blue/30 text-zinc-400 hover:text-accent-blue flex items-center justify-center transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg hover:shadow-[0_0_15px_rgba(0,240,255,0.15)] group"
              >
                <svg className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="absolute -right-20 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 bg-slate-950/40 hover:bg-accent-indigo/10 hover:border-accent-indigo/30 text-zinc-400 hover:text-accent-indigo flex items-center justify-center transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg hover:shadow-[0_0_15px_rgba(171,61,255,0.15)] group"
              >
                <svg className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Pagination Bullet Indicators + Mobile arrows */}
            <div className="flex items-center justify-center gap-6 mt-8">
              <button
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="lg:hidden w-10 h-10 rounded-full border border-white/5 bg-slate-950/30 text-zinc-400 hover:text-accent-blue flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Bullet indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveIndex(index);
                      setProgress(0);
                    }}
                    className={`relative h-2 rounded-full transition-all duration-500 overflow-hidden cursor-pointer ${index === activeIndex ? "w-8 bg-zinc-700" : "w-2.5 bg-zinc-800 hover:bg-zinc-700"
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    {index === activeIndex && (
                      <div
                        className="absolute left-0 top-0 bottom-0 bg-accent-blue transition-all ease-linear"
                        style={{
                          width: `${progress}%`,
                          transitionDuration: progress === 0 ? '0ms' : '50ms'
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="lg:hidden w-10 h-10 rounded-full border border-white/5 bg-slate-950/30 text-zinc-400 hover:text-accent-indigo flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
