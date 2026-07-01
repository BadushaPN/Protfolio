"use client";

import { useState, useEffect } from "react";
import { personalInfo, stats } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

type Command = "profile" | "skills" | "metrics" | "git-log";

const commands = {
  profile: {
    input: "cat profile.md",
    output: `# Product Engineer Profile
- Name: ${personalInfo.name}
- Focus: Flutter Mobile/Web, Node.js & React
- Philosophy: Write clean code that scales, debug architecture early, measure metrics.
- SDE Readiness: Currently self-studying advanced System Design and DSA.
- Target Roles: Full-Time SDE at Series B/C startups & High-impact freelance contracts.`,
  },
  skills: {
    input: "npm run list-stack",
    output: `> protfolio@0.1.0 list-stack
> node ./scripts/print-stack.js

[MOBILE]  Flutter, Dart, GetX, BLoC, Platform Channels
[WEB]     React, Next.js, TypeScript, TailwindCSS
[BACKEND] Node.js, Express, REST APIs, Firebase Functions
[DATA]    Firestore, Realtime DB, PostgreSQL, MongoDB concepts
[DEVOPS]  Vercel, Firebase Hosting, Play Store, App Store`,
  },
  metrics: {
    input: "curl -s https://api.shipped.dev/v1/metrics",
    output: `{
  "status": "success",
  "data": {
    "majorProductionApps": 2,
    "contractProjectsCompleted": 22,
    "averageLoadTime": "<1.8s",
    "retentionLiftLearnLi": "+15%",
    "avgClientRating": "5.0 / 5.0",
    "verifiedClientsCount": 8
  }
}`,
  },
  "git-log": {
    input: "git log --oneline -n 3",
    output: `f9b8c2e (HEAD -> main) feat: optimize firestore queries & resolve e-commerce race conditions
a1e4d5c fix: solve WKWebView ITP session drops on iOS Chrome/Safari (+15% retention)
d3c2b1a feat: architect dual-client Sync gateway for WeddingSnap beta`,
  },
};

export default function TerminalHero() {
  const [activeCmd, setActiveCmd] = useState<Command>("profile");
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const handleCommandChange = (cmd: Command) => {
    if (cmd === activeCmd) return;
    setActiveCmd(cmd);
    setIsTyping(true);
    setTypingText("");
  };

  // Typing effect when switching commands
  useEffect(() => {
    if (!isTyping) return;

    const targetText = commands[activeCmd].input;
    let index = 0;
    
    const interval = setInterval(() => {
      if (index < targetText.length) {
        setTypingText(targetText.substring(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [activeCmd, isTyping]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent-blue/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-indigo/10 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Positioning */}
          <ScrollReveal delay={100} duration={800} className="lg:col-span-6 w-full">
            <div className="flex flex-col gap-6 text-left">
              {/* Tag */}
              <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-xs font-semibold text-accent-blue uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-ping" />
                SDE-Ready & Ship-Focused
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Flutter & Full-Stack Engineer <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-cyan">
                  Building Production Systems
                </span>{" "}
                at Scale
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                {personalInfo.subheading}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mt-2">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-lg bg-accent-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-blue/25 hover:bg-fuchsia-600 hover:shadow-fuchsia-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  View My Shipped Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 hover:bg-zinc-800 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Open to SDE Roles & Contracts
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Monospace Terminal */}
          <ScrollReveal delay={300} duration={800} distance="translate-y-12" className="lg:col-span-6 w-full">
            <div className="w-full rounded-xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-md shadow-2xl glow-indigo">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-zinc-500">guest@badusha-developer: ~</span>
                <div className="w-12" /> {/* spacer to balance controls */}
              </div>

              {/* Terminal Navigation Buttons */}
              <div className="flex flex-wrap border-b border-white/5 bg-zinc-950/40 p-2 gap-1.5">
                {(["profile", "skills", "metrics", "git-log"] as Command[]).map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => handleCommandChange(cmd)}
                    className={`px-3 py-1.5 rounded text-xs font-mono transition-all duration-200 ${
                      activeCmd === cmd
                        ? "bg-accent-blue/20 text-white border border-accent-blue/45"
                        : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {cmd === "git-log" ? "git-log" : `${cmd}.json`}
                  </button>
                ))}
              </div>

              {/* Terminal Display screen */}
              <div className="p-5 font-mono text-sm leading-relaxed text-zinc-300 min-h-[300px] flex flex-col justify-between">
                <div>
                  {/* Prompt */}
                  <div className="flex items-center gap-2 text-emerald-400">
                    <span>$</span>
                    <span>{typingText}</span>
                    {isTyping && <span className="w-2 h-4 bg-emerald-400 animate-blink" />}
                  </div>

                  {/* Output Display */}
                  {!isTyping && (
                    <pre className="mt-4 whitespace-pre-wrap text-zinc-300 overflow-x-auto text-xs sm:text-sm">
                      {commands[activeCmd].output}
                    </pre>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between text-[11px] text-zinc-600 border-t border-white/5 pt-4">
                  <span>Interactive Console v1.0</span>
                  <span>UTF-8</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* Core SDE Stats Display */}
        <ScrollReveal delay={500} duration={800} className="mt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-xl relative overflow-hidden group hover:border-white/10 transition-all duration-300"
              >
                {/* Highlight bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-blue to-accent-indigo" />
                <p className="text-2xl font-bold tracking-tight text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-zinc-400 group-hover:text-zinc-300 transition-colors">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
