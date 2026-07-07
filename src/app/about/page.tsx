"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { personalInfo } from "@/data/portfolioData";
import ScrollReveal from "@/components/ScrollReveal";

type ProjectTab = "learnli" | "soulful-haven" | "weddingsnap";

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<ProjectTab>("learnli");

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24 bg-slate-950 text-zinc-100 min-h-screen">
        
        {/* SECTION 1: HERO / TOP FOLD */}
        <section className="relative py-20 overflow-hidden border-b border-white/5">
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent-blue/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-indigo/10 blur-[120px] pointer-events-none" />

          <ScrollReveal>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Text Context */}
                <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                  <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-accent-indigo/10 border border-accent-indigo/20 text-xs font-semibold text-accent-indigo uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo animate-pulse" />
                    Behind the Code
                  </div>
                  
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                    From Learning to Shipping: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-cyan">
                      2 Years Building Products at Scale
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                    I'm <span className="text-white font-semibold">{personalInfo.name}</span>, a self-taught full-stack engineer based in Chennai. 
                    Over 2 years, I've shipped production apps with 10k+ users, debugged critical infrastructure issues, and learned what it takes to build systems that scale. Now exploring SDE roles while taking on selective contract work that challenges me.
                  </p>

                  <div className="flex flex-wrap gap-4 mt-2">
                    <a
                      href="#narrative"
                      className="inline-flex items-center justify-center rounded-lg bg-accent-blue px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-accent-blue/20 hover:bg-accent-cyan hover:shadow-accent-cyan/20 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      Read My Journey
                    </a>
                    <a
                      href="#cta"
                      className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 hover:bg-zinc-800 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      Work With Me
                    </a>
                  </div>
                </div>

                {/* Visual Element: Interactive Code Mockup */}
                <div className="lg:col-span-5 w-full">
                  <div className="w-full rounded-xl overflow-hidden border border-white/10 bg-slate-950/85 backdrop-blur-md shadow-2xl glow-blue">
                    
                    {/* File Tabs header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-xs font-mono text-zinc-400">session_manager.dart</span>
                      <div className="w-12" />
                    </div>

                    {/* Editor Code Screen */}
                    <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-zinc-300 min-h-[280px]">
                      <div className="text-zinc-500 mb-2">// Fix: Solve WKWebView session loss for iOS Chrome/Safari</div>
                      <div>
                        <span className="text-pink-500">class</span>{" "}
                        <span className="text-blue-400">SessionManager</span>{" "}&#123;
                      </div>
                      <div className="pl-4">
                        <span className="text-pink-500">final</span>{" "}
                        <span className="text-emerald-400">_firestore</span> = FirestoreService();
                      </div>
                      <div className="pl-4">
                        <span className="text-pink-500">final</span>{" "}
                        <span className="text-emerald-400">_localStorage</span> = LocalStorage();
                      </div>
                      <div className="pl-4 mt-2">
                        <span className="text-zinc-500">// ITP blocks third-party cookies; map tokens in Firestore</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-pink-500">Future&lt;void&gt;</span>{" "}
                        <span className="text-yellow-400">syncSession</span>(){" "}
                        <span className="text-pink-500">async</span>{" "}&#123;
                      </div>
                      <div className="pl-8">
                        <span className="text-pink-500">final</span> token ={" "}
                        <span className="text-pink-500">await</span> _localStorage.get(
                        <span className="text-amber-300">"session_token"</span>);
                      </div>
                      <div className="pl-8">
                        <span className="text-pink-500">if</span> (token =={" "}
                        <span className="text-indigo-400">null</span>) return;
                      </div>
                      <div className="pl-8 mt-1">
                        <span className="text-pink-500">final</span> session ={" "}
                        <span className="text-pink-500">await</span> _firestore.fetchSession(token);
                      </div>
                      <div className="pl-8">
                        <span className="text-pink-500">if</span> (session.isValid) &#123;
                      </div>
                      <div className="pl-12">
                        <span className="text-pink-500">await</span> _localStorage.persist(
                        <span className="text-amber-300">"user"</span>, session.user);
                      </div>
                      <div className="pl-12 text-teal-400">
                        print(<span className="text-amber-300">"Session recovered (+15% retention lift)"</span>);
                      </div>
                      <div className="pl-8">&#125;</div>
                      <div className="pl-4">&#125;</div>
                      <div>&#125;</div>
                    </div>
                    
                    {/* Status Bar */}
                    <div className="px-4 py-2 bg-zinc-900/90 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Production Sync: OK
                      </span>
                      <span>Line 24, Col 12</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 2: THE CREDIBILITY BLOCK */}
        <section className="py-16 bg-slate-900/30">
          <ScrollReveal>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Card 1 */}
                <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-accent-blue/30 transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent-blue/5 rounded-bl-full pointer-events-none group-hover:bg-accent-blue/10 transition-colors" />
                  <h3 className="text-sm font-mono text-accent-blue uppercase tracking-wider mb-2">01. Years</h3>
                  <p className="text-3xl font-extrabold text-white mb-2">2 Years</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Shipping production systems. Self-taught, bootstrapped from zero.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-accent-indigo/30 transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent-indigo/5 rounded-bl-full pointer-events-none group-hover:bg-accent-indigo/10 transition-colors" />
                  <h3 className="text-sm font-mono text-accent-indigo uppercase tracking-wider mb-2">02. Scale</h3>
                  <p className="text-3xl font-extrabold text-white mb-2">10k+ Users</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Across 2 major production apps and 22 client projects. Full-stack ownership.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-accent-cyan/30 transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/5 rounded-bl-full pointer-events-none group-hover:bg-accent-cyan/10 transition-colors" />
                  <h3 className="text-sm font-mono text-accent-cyan uppercase tracking-wider mb-2">03. Capabilities</h3>
                  <p className="text-3xl font-extrabold text-white mb-2">Full-Stack</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Frontend (React, Flutter), Backend (Node.js, Firebase), Database (Firestore, PostgreSQL).
                  </p>
                </div>

                {/* Card 4 */}
                <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
                  <h3 className="text-sm font-mono text-emerald-400 uppercase tracking-wider mb-2">04. Philosophy</h3>
                  <p className="text-3xl font-extrabold text-white mb-2">Production</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Production-first mindset: performance, observability, and shipping discipline.
                  </p>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 3: THE CORE MESSAGE ("ABOUT ME") */}
        <section id="narrative" className="py-24 border-t border-white/5 relative">
          <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />
          
          <ScrollReveal>
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">02. My Journey</h2>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Authentic path of a self-taught engineer
                </h3>
              </div>

              <div className="prose prose-invert max-w-none text-zinc-300 space-y-8 text-base sm:text-lg leading-relaxed">
                
                {/* Problem */}
                <div className="glass-card p-8 rounded-xl border-l-4 border-accent-blue bg-slate-950/60">
                  <h4 className="text-lg font-bold text-white mb-3 font-mono text-accent-blue">&gt;_ Why I Started</h4>
                  <p>
                    I didn't follow the traditional path. No Computer Science degree, no bootcamp, and no startup accelerator. Just sheer curiosity and a problem to solve: <strong className="text-white font-semibold">How do you build software people actually use?</strong>
                  </p>
                  <p className="mt-3">
                    That question led me down a 2-year rabbit hole of learning, breaking, and shipping production applications.
                  </p>
                </div>

                {/* Journey */}
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="text-accent-indigo">#</span> Production-Grade Learning
                  </h4>
                  <p>
                    I started by building <strong className="text-white">LearnLi</strong>—an ed-tech platform that's now used by <span className="text-accent-cyan font-semibold">10,000+ learners</span>. On day one, I hit a massive wall: iPhone users browsing on Chrome were losing their session state repeatedly. I couldn't just punt this to a "backend guy"—there was no backend guy, just me.
                  </p>
                  <p>
                    I dug deep into WKWebView ITP (Intelligent Tracking Prevention) cookie limitations, engineered custom token exchanges on top of Firestore, and shipped a fix. That experience taught me something important: <strong className="text-white">Real engineering isn't about knowing everything. It's about understanding the whole system and being comfortable in the gaps.</strong>
                  </p>
                  <p>
                    Since then, I've taken absolute product ownership to ship:
                  </p>
                  <ul className="list-disc list-inside pl-4 space-y-2.5 text-zinc-400">
                    <li>
                      <strong className="text-zinc-200">Soulful Haven</strong>: Mobile e-commerce app handling <span className="text-white font-medium">2,000+ orders</span> with transaction-isolated real-time inventory sync.
                    </li>
                    <li>
                      <strong className="text-zinc-200">WeddingSnap</strong>: Dynamic collaborative guest RSVP and real-time coordination workspace (currently in beta).
                    </li>
                    <li>
                      <strong className="text-zinc-200">22 Client Deliveries</strong>: Tailored systems ranging from performance tuning on client backends to full-stack dashboard utilities.
                    </li>
                  </ul>
                  <p className="text-sm italic text-zinc-400">
                    Each deployment taught me: performance matters, technical debt compounds rapidly, and shipping code is harder than writing it.
                  </p>
                </div>

                {/* Today */}
                <div className="glass-card p-8 rounded-xl border-l-4 border-accent-indigo bg-slate-950/60">
                  <h4 className="text-lg font-bold text-white mb-3 font-mono text-accent-indigo">&gt;_ Today's Trajectory</h4>
                  <p>
                    I'm at an inflection point. I have the production experience to be useful on a real engineering team from day one. I understand startup constraints because I've lived them. I can ship fast without cutting corners.
                  </p>
                  <p className="mt-3">
                    Right now, I am pursuing two paths: full-time SDE roles at Series B/C startups where I can tackle complex systems, and selective high-growth contract work that keeps my implementation skills sharp.
                  </p>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 4: SPECIALIZATIONS */}
        <section className="py-24 border-t border-white/5 bg-slate-900/10">
          <ScrollReveal>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-xs font-mono uppercase tracking-wider text-accent-indigo mb-3">03. Specializations</h2>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Where I Actually Add Value
                </h3>
                <p className="text-zinc-500 text-sm mt-2 max-w-xl mx-auto">
                  No generic skill categories. These are the product and engineering domains I have solved.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Card 1 */}
                <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/30 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">Full-Stack Product Development</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    I don't split responsibilities between frontend, backend, or DevOps. I take end-to-end code ownership.
                  </p>
                  <ul className="text-xs text-zinc-500 space-y-2 border-t border-white/5 pt-4">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                      How database queries affect UI render performance
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                      Shipped features end-to-end without handoff friction
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                      Debugging entire systemic workflows
                    </li>
                  </ul>
                  <div className="text-xs font-mono text-zinc-400 mt-4 bg-zinc-950/40 p-2.5 rounded border border-white/5">
                    Stack: Flutter, React, Node.js, Firebase, PostgreSQL
                  </div>
                </div>

                {/* Card 2 */}
                <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-indigo/30 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">Production Debugging & Performance</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    My first lesson came from diagnosing session loss under scale. I am comfortable tracking errors under pressure.
                  </p>
                  <ul className="text-xs text-zinc-500 space-y-2 border-t border-white/5 pt-4">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
                      Isolating memory leaks and profiling load times
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
                      Resolving database concurrency race conditions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo" />
                      WKWebView persistence & network bottlenecks
                    </li>
                  </ul>
                  <div className="text-xs font-mono text-zinc-400 mt-4 bg-zinc-950/40 p-2.5 rounded border border-white/5">
                    Focus: High stability under peaks
                  </div>
                </div>

                {/* Card 3 */}
                <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-cyan/30 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">Startup Realities</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    I understand the operational realities of early-stage startups and handle tradeoffs pragmatically.
                  </p>
                  <ul className="text-xs text-zinc-500 space-y-2 border-t border-white/5 pt-4">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                      Managing technical debt vs. shipping velocity
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                      Prioritizing MVP features that capture real feedback
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                      Resourceful usage of serverless databases
                    </li>
                  </ul>
                  <div className="text-xs font-mono text-zinc-400 mt-4 bg-zinc-950/40 p-2.5 rounded border border-white/5">
                    Value: Clean implementations shipped fast
                  </div>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 5: FLAGSHIP PROJECTS (AS MINI-CASE STUDIES) */}
        <section className="py-24 border-t border-white/5 relative">
          <div className="absolute top-1/3 right-0 w-[300px] h-[300px] rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />
          
          <ScrollReveal>
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <h2 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-3">04. Flagship Projects</h2>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    What I've Built
                  </h3>
                </div>

                {/* Dynamic Tabs */}
                <div className="flex bg-zinc-900/80 p-1.5 rounded-lg border border-white/5 gap-1.5 self-start">
                  <button
                    onClick={() => setActiveTab("learnli")}
                    className={`px-4 py-2 rounded-md text-xs font-mono font-semibold transition-all ${
                      activeTab === "learnli"
                        ? "bg-accent-blue text-zinc-950 shadow-md"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    LearnLi (Ed-Tech)
                  </button>
                  <button
                    onClick={() => setActiveTab("soulful-haven")}
                    className={`px-4 py-2 rounded-md text-xs font-mono font-semibold transition-all ${
                      activeTab === "soulful-haven"
                        ? "bg-accent-blue text-zinc-950 shadow-md"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    Soulful Haven (E-Comm)
                  </button>
                  <button
                    onClick={() => setActiveTab("weddingsnap")}
                    className={`px-4 py-2 rounded-md text-xs font-mono font-semibold transition-all ${
                      activeTab === "weddingsnap"
                        ? "bg-accent-blue text-zinc-950 shadow-md"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    WeddingSnap (Beta)
                  </button>
                </div>
              </div>

              {/* Case Studies Display Container */}
              <div className="glass-card rounded-2xl border border-white/5 overflow-hidden shadow-xl">
                
                {/* LearnLi Slide */}
                {activeTab === "learnli" && (
                  <div className="p-8 sm:p-12 space-y-8 animate-fadeIn">
                    
                    {/* Title & Metadata */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/5 pb-6">
                      <div>
                        <h4 className="text-2xl font-bold text-white">LearnLi (Scalable Learning Ecosystem)</h4>
                        <p className="text-sm text-zinc-400 font-mono mt-1">Role: Full-stack Owner (Architecture, Frontend, Backend, DevOps)</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-accent-blue/10 border border-accent-blue/30 text-accent-blue rounded text-xs font-mono">10k+ Signups</span>
                        <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded text-xs font-mono">4.8/5 Rating</span>
                        <span className="px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan rounded text-xs font-mono">+15% Retention</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left: Detail */}
                      <div className="lg:col-span-7 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                        <div>
                          <strong className="text-white font-semibold">The Problem:</strong>
                          <p className="text-zinc-400 mt-1">
                            A startup founder needed a responsive, highly-interactive course platform. Shortly after soft launch, iPad/iPhone Safari and Chrome users consistently experienced session dropouts due to cookies failing to persist across subdomains.
                          </p>
                        </div>

                        <div>
                          <strong className="text-white font-semibold">What I Built:</strong>
                          <ul className="list-disc list-inside pl-2 space-y-1.5 text-zinc-400 mt-1">
                            <li>Responsive Flutter Web application interface.</li>
                            <li>Firebase Firestore state cache configuration.</li>
                            <li>Session-state synchronization bypass avoiding Standard Cookie drops.</li>
                            <li>Telemetry systems and Cloud API endpoints.</li>
                          </ul>
                        </div>

                        <div>
                          <strong className="text-white font-semibold">The Learning:</strong>
                          <p className="text-zinc-400 mt-1">
                            Cross-origin cookie management on iOS is heavily restricted by Apple's ITP (Intelligent Tracking Prevention). To bypass third-party cookie restrictions, I shifted from HTTP-only cookie dependencies to an optimized secure auth token pipeline backed by Firestore session mappings and custom offline storage persistence.
                          </p>
                        </div>
                      </div>

                      {/* Right: Architecture Diagram Mockup */}
                      <div className="lg:col-span-5 w-full bg-slate-950 p-6 rounded-xl border border-white/5 font-mono text-[10px] leading-relaxed text-zinc-400 overflow-x-auto select-none">
                        <div className="text-zinc-500 mb-2">// System Architecture Flow</div>
                        <div>┌───────────────────────────────────────┐</div>
                        <div>│           Flutter Web UI              │</div>
                        <div>│   (GetX State + Local Cache Auth)     │</div>
                        <div>└───────────────────┬───────────────────┘</div>
                        <div className="text-accent-blue text-center">│ HTTPS Requests</div>
                        <div className="text-accent-blue text-center">▼</div>
                        <div>┌───────────────────────────────────────┐</div>
                        <div>│       Firebase Cloud Functions        │</div>
                        <div>│      (Custom Security Validation)     │</div>
                        <div>└───────────────────┬───────────────────┘</div>
                        <div className="text-accent-indigo text-center">│ Session Fetch</div>
                        <div className="text-accent-indigo text-center">▼</div>
                        <div>┌───────────────────────────────────────┐</div>
                        <div>│        Cloud Firestore Cache          │</div>
                        <div>│     (ITP-Bypassed Active Map)         │</div>
                        <div>└───────────────────────────────────────┘</div>
                      </div>
                    </div>

                    {/* Tech Badges & GitHub */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6">
                      <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-400">
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Flutter</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Dart</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Firebase Firestore</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">GetX</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">REST APIs</span>
                      </div>
                      <a
                        href="https://github.com/badushapn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-accent-blue hover:text-white font-mono transition-colors"
                      >
                        Inspect Repository Source →
                      </a>
                    </div>

                  </div>
                )}

                {/* Soulful Haven Slide */}
                {activeTab === "soulful-haven" && (
                  <div className="p-8 sm:p-12 space-y-8 animate-fadeIn">
                    
                    {/* Title & Metadata */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/5 pb-6">
                      <div>
                        <h4 className="text-2xl font-bold text-white">Soulful Haven (E-Commerce Platform)</h4>
                        <p className="text-sm text-zinc-400 font-mono mt-1">Role: Full-stack Owner (Mobile Clients, payment API, deployment)</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-accent-blue/10 border border-accent-blue/30 text-accent-blue rounded text-xs font-mono">2k+ Orders Shipped</span>
                        <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded text-xs font-mono">4.9/5 Store Rating</span>
                        <span className="px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan rounded text-xs font-mono">&lt;2s Load Time</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left: Detail */}
                      <div className="lg:col-span-7 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                        <div>
                          <strong className="text-white font-semibold">The Problem:</strong>
                          <p className="text-zinc-400 mt-1">
                            A small-business brand was experiencing severe double-selling issues during high-velocity flash sales. Multiple users could finalize checking out the exact same product stock concurrently due to race conditions.
                          </p>
                        </div>

                        <div>
                          <strong className="text-white font-semibold">What I Built:</strong>
                          <ul className="list-disc list-inside pl-2 space-y-1.5 text-zinc-400 mt-1">
                            <li>Cross-platform native-ready mobile apps using Flutter.</li>
                            <li>Atomic transaction checkout triggers inside Firestore.</li>
                            <li>BLoC architecture to coordinate secure cart checkouts.</li>
                            <li>Stripe and Razorpay billing interfaces with callback verification.</li>
                          </ul>
                        </div>

                        <div>
                          <strong className="text-white font-semibold">The Learning:</strong>
                          <p className="text-zinc-400 mt-1">
                            Real-time multi-user synchronization requires atomic locks. Attempting to manage inventory locally was a race-condition nightmare. I refactored the checkout flow to resolve conflicts server-side using Firestore Transactions and implemented optimistic UI updates in BLoC, reducing refund overhead to zero.
                          </p>
                        </div>
                      </div>

                      {/* Right: Architecture Diagram Mockup */}
                      <div className="lg:col-span-5 w-full bg-slate-950 p-6 rounded-xl border border-white/5 font-mono text-[10px] leading-relaxed text-zinc-400 overflow-x-auto select-none">
                        <div className="text-zinc-500 mb-2">// Inventory Transaction Schema</div>
                        <div>┌───────────────────────────────────────┐</div>
                        <div>│          Flutter App Checkout         │</div>
                        <div>│     (BLoC State + Optimistic UI)      │</div>
                        <div>└───────────────────┬───────────────────┘</div>
                        <div className="text-accent-blue text-center">│ Transaction Request</div>
                        <div className="text-accent-blue text-center">▼</div>
                        <div>┌───────────────────────────────────────┐</div>
                        <div>│         Firestore Database            │</div>
                        <div>│     (Atomic Decrement Operation)     │</div>
                        <div>└───────────────────┬───────────────────┘</div>
                        <div className="text-emerald-500 text-center">│ Webhook Sync</div>
                        <div className="text-emerald-500 text-center">▼</div>
                        <div>┌───────────────────────────────────────┐</div>
                        <div>│         Stripe / Razorpay API         │</div>
                        <div>│      (Verification and Payment)       │</div>
                        <div>└───────────────────────────────────────┘</div>
                      </div>
                    </div>

                    {/* Tech Badges & GitHub */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6">
                      <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-400">
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Flutter</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">BLoC Pattern</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Firebase Realtime DB</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Stripe API</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Razorpay</span>
                      </div>
                      <a
                        href="https://github.com/badushapn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-accent-blue hover:text-white font-mono transition-colors"
                      >
                        Inspect Repository Source →
                      </a>
                    </div>

                  </div>
                )}

                {/* WeddingSnap Slide */}
                {activeTab === "weddingsnap" && (
                  <div className="p-8 sm:p-12 space-y-8 animate-fadeIn">
                    
                    {/* Title & Metadata */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/5 pb-6">
                      <div>
                        <h4 className="text-2xl font-bold text-white">WeddingSnap (Collaborative Wedding Planner)</h4>
                        <p className="text-sm text-zinc-400 font-mono mt-1">Role: Full-stack Architect (Dual clients, unified gateway, API design)</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-accent-indigo/15 border border-accent-indigo/30 text-accent-indigo rounded text-xs font-mono">Dual-Client Sync</span>
                        <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded text-xs font-mono">Zero Guest Friction</span>
                        <span className="px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan rounded text-xs font-mono">Currently in Beta</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left: Detail */}
                      <div className="lg:col-span-7 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                        <div>
                          <strong className="text-white font-semibold">The Problem:</strong>
                          <p className="text-zinc-400 mt-1">
                            Couples needed a way to manage guest RSVPs and share wedding photos in real-time. The friction of requiring guests to download an app was unacceptable. Organizers, on the other hand, needed a native app workspace to coordinate details.
                          </p>
                        </div>

                        <div>
                          <strong className="text-white font-semibold">What I'm Building:</strong>
                          <ul className="list-disc list-inside pl-2 space-y-1.5 text-zinc-400 mt-1">
                            <li>Cross-platform: Flutter mobile app for wedding organizers + React Web app for guests.</li>
                            <li>Real-time chat and image updates with Firestore and Cloud Storage.</li>
                            <li>Express/Node.js custom REST API server.</li>
                            <li>Offline synchronization logic to buffer content during poor reception.</li>
                          </ul>
                        </div>

                        <div>
                          <strong className="text-white font-semibold">Why I'm Building This:</strong>
                          <p className="text-zinc-400 mt-1">
                            To demonstrate full competence in multi-platform system architecture. Syncing active states between a Node.js server, standard React applications, and a native Flutter client under high-latency mobile conditions is non-trivial.
                          </p>
                        </div>
                      </div>

                      {/* Right: Architecture Diagram Mockup */}
                      <div className="lg:col-span-5 w-full bg-slate-950 p-6 rounded-xl border border-white/5 font-mono text-[9px] leading-relaxed text-zinc-400 overflow-x-auto select-none">
                        <div className="text-zinc-500 mb-1.5">// Sync Integration Flow</div>
                        <div className="flex justify-between">
                          <span>[Flutter Mobile Organizer]</span>
                          <span>[React Web Guest]</span>
                        </div>
                        <div className="text-center text-accent-blue">│                           │</div>
                        <div className="text-center text-accent-blue">▼                           ▼</div>
                        <div className="border border-white/10 p-1.5 rounded text-center bg-zinc-900/60 my-1">
                          Node.js / Express Custom API Gateway
                        </div>
                        <div className="text-center text-accent-indigo">│</div>
                        <div className="text-center text-accent-indigo">▼</div>
                        <div className="flex justify-between border border-dashed border-white/10 p-1.5 rounded bg-slate-950">
                          <span>Firestore Realtime</span>
                          <span>Cloud Storage</span>
                        </div>
                      </div>
                    </div>

                    {/* Tech Badges & GitHub */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6">
                      <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-400">
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">React.js</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">TypeScript</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Flutter Mobile</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Node.js</span>
                        <span className="px-2.5 py-1 bg-zinc-900 border border-white/5 rounded">Firebase Storage</span>
                      </div>
                      <a
                        href="https://github.com/badushapn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-accent-blue hover:text-white font-mono transition-colors"
                      >
                        Inspect Repository Source →
                      </a>
                    </div>

                  </div>
                )}

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 6: WHY SELF-TAUGHT? */}
        <section className="py-24 border-t border-white/5 bg-slate-900/10">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="glass-card p-10 rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[90px] pointer-events-none" />
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                  {/* Visual Indicator */}
                  <div className="w-16 h-16 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue font-mono font-bold text-lg shrink-0">
                    &lt;/&gt;
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-extrabold text-white">Self-Taught: A Feature, Not a Bug</h3>
                    <p className="text-zinc-400 text-base leading-relaxed">
                      I do not have a CS degree. I did not attend a coding bootcamp. In the conventional local market, this often results in instant HR filters.
                    </p>
                    <p className="text-zinc-300 text-base leading-relaxed">
                      But here is what being a self-taught engineer means for my output:
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      <div className="flex items-start gap-2.5">
                        <span className="text-accent-blue mt-1 font-mono">→</span>
                        <p className="text-zinc-400 text-sm"><strong className="text-zinc-200">Learn by Shipping:</strong> I acquire concepts by implementing functional systems rather than theoretical homework assignments.</p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="text-accent-blue mt-1 font-mono">→</span>
                        <p className="text-zinc-400 text-sm"><strong className="text-zinc-200">Pragmatic Focus:</strong> I build first-load optimization and observability layers over chasing hypothetical complex designs.</p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="text-accent-blue mt-1 font-mono">→</span>
                        <p className="text-zinc-400 text-sm"><strong className="text-zinc-200">High Autonomy:</strong> I'm completely comfortable operating inside documentation gaps and resolving issues independently.</p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="text-accent-blue mt-1 font-mono">→</span>
                        <p className="text-zinc-400 text-sm"><strong className="text-zinc-200">Startups-Tuned:</strong> I prioritize speed, but retain discipline so codebases can scale.</p>
                      </div>
                    </div>

                    <p className="text-zinc-500 text-xs mt-6 border-t border-white/5 pt-4 font-mono">
                      * Actively studying advanced Data Structures & Algorithms and Distributed Systems (Striver's A2Z & NeetCode) to back product delivery with core fundamentals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 7: WHAT'S NEXT (SDE TRAJECTORY) */}
        <section className="py-24 border-t border-white/5">
          <ScrollReveal>
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-xs font-mono uppercase tracking-wider text-accent-indigo mb-3">05. Next Chapter</h2>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Where I'm Going
                </h3>
                <p className="text-zinc-400 text-sm mt-2 max-w-xl mx-auto">
                  Two directions, one unified goal: keep deploying high-performance software.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* SDE Direction */}
                <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-blue/20 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 bg-accent-blue/10 border border-accent-blue/30 text-accent-blue rounded text-xs font-mono font-semibold">Direction 1</span>
                      <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">Full-Time SDE Role</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                      I am looking to join early-to-mid stage tech teams (Series B/C scale) as a junior/mid full-stack software engineer. My goal is to work alongside senior mentors, own complex architecture systems, and manage infrastructure under real scale.
                    </p>
                    <div className="border-t border-white/5 pt-4">
                      <p className="text-xs text-zinc-500 font-mono">Target Scales / Teams:</p>
                      <p className="text-sm font-semibold text-zinc-300 mt-1">Juspay, Slice, Jar, Khatabook, Smallcase, Niyo</p>
                    </div>
                  </div>
                  <div className="mt-8">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-blue hover:text-white transition-colors"
                    >
                      Discuss hiring opportunities →
                    </a>
                  </div>
                </div>

                {/* Freelance Direction */}
                <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent-indigo/20 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 bg-accent-indigo/15 border border-accent-indigo/30 text-accent-indigo rounded text-xs font-mono font-semibold">Direction 2</span>
                      <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">Selective Contract Work</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                      I take on limited freelance assignments that align with my architectural and systemic growth. I avoid standard basic static sites and focus on full-stack web/mobile application ecosystems requiring real performance tuning and state persistence.
                    </p>
                    <div className="border-t border-white/5 pt-4">
                      <p className="text-xs text-zinc-500 font-mono">Acceptance Criteria:</p>
                      <p className="text-sm font-semibold text-zinc-300 mt-1">Full-stack systems only, retainer-based, clear scaling challenges</p>
                    </div>
                  </div>
                  <div className="mt-8">
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-indigo hover:text-white transition-colors"
                    >
                      Check contract availability →
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 8: THE SKILLS CALLOUT */}
        <section className="py-24 border-t border-white/5 bg-slate-900/20">
          <ScrollReveal>
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">06. Skills Catalog</h2>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Technical Foundations & Mindset
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Block 1 */}
                <div className="space-y-4">
                  <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-400 border-b border-white/5 pb-2">Technical foundations</h4>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li className="flex items-center gap-2"><span className="text-accent-blue font-bold">→</span> Languages: Dart, JS, TS, Java, C++</li>
                    <li className="flex items-center gap-2"><span className="text-accent-blue font-bold">→</span> Frontend: Flutter, React, TailwindCSS</li>
                    <li className="flex items-center gap-2"><span className="text-accent-blue font-bold">→</span> Backend: Node.js, Express, Firebase</li>
                    <li className="flex items-center gap-2"><span className="text-accent-blue font-bold">→</span> Databases: Firestore, PostgreSQL, MongoDB</li>
                    <li className="flex items-center gap-2"><span className="text-accent-blue font-bold">→</span> DevOps: Hosting, Vercel, Docker, CI/CD</li>
                  </ul>
                </div>

                {/* Block 2 */}
                <div className="space-y-4">
                  <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-400 border-b border-white/5 pb-2">Systems Thinking</h4>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li className="flex items-center gap-2"><span className="text-accent-indigo font-bold">→</span> State Management (GetX, BLoC, Redux)</li>
                    <li className="flex items-center gap-2"><span className="text-accent-indigo font-bold">→</span> API and Gateway Design (REST)</li>
                    <li className="flex items-center gap-2"><span className="text-accent-indigo font-bold">→</span> DB Optimization (Index, N+1 problem)</li>
                    <li className="flex items-center gap-2"><span className="text-accent-indigo font-bold">→</span> Performance profiling and memory tracking</li>
                    <li className="flex items-center gap-2"><span className="text-accent-indigo font-bold">→</span> Concurrency, race condition isolation</li>
                  </ul>
                </div>

                {/* Block 3 */}
                <div className="space-y-4">
                  <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-400 border-b border-white/5 pb-2">Mindset & Active Studies</h4>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li className="flex items-center gap-2"><span className="text-accent-cyan font-bold">→</span> Strict shipping discipline, weekly sprints</li>
                    <li className="flex items-center gap-2"><span className="text-accent-cyan font-bold">→</span> Quick self-guided learning velocity</li>
                    <li className="flex items-center gap-2"><span className="text-accent-cyan font-bold">→</span> Pragmatic MVP implementation over-engineering</li>
                    <li className="flex items-center gap-2"><span className="text-accent-cyan font-bold">→</span> DSA Studies (Striver A2Z roadmap)</li>
                    <li className="flex items-center gap-2"><span className="text-accent-cyan font-bold">→</span> Distributed Systems & Design (NeetCode)</li>
                  </ul>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 9: PERSONAL TOUCH */}
        <section className="py-24 border-t border-white/5">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="glass-card p-10 rounded-2xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-indigo/5 rounded-bl-full pointer-events-none" />
                
                <h3 className="text-xs font-mono uppercase tracking-wider text-accent-indigo mb-3">07. Outside the Editor</h3>
                <h4 className="text-2xl font-extrabold text-white mb-6">Real engineers are interesting humans</h4>
                
                <div className="space-y-4 text-zinc-400 text-sm sm:text-base leading-relaxed">
                  <p>
                    Outside of code editor terminals, I actively study film editing and directing. I love breaking down story structures and want to produce short films (comedy and thriller).
                  </p>
                  <p>
                    I also perform stand-up comedy. Running stand-up sets teaches you a lot about clear communication, timing under pressure, and instantly reading a room's expectations.
                  </p>
                  <p className="border-t border-white/5 pt-6 text-zinc-500 font-mono text-xs">
                    Routine: Gym early morning, shipping projects in chunks, and dedications to DSA and YouTube breakdowns in the evenings.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* SECTION 10: CALL-TO-ACTION (Bottom of About Page) */}
        <section id="cta" className="py-28 border-t border-white/5 bg-gradient-to-b from-slate-950 to-slate-900 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-blue/10 blur-[120px] pointer-events-none" />
          
          <ScrollReveal>
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">08. Contact & Collaboration</h2>
                <h3 className="text-4xl font-extrabold text-white tracking-tight">
                  Let's Build Something Real
                </h3>
                <p className="text-zinc-400 text-sm mt-3 max-w-xl mx-auto">
                  No generic contact requests. Choose the path that matches your current goal:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                
                {/* Option A */}
                <div className="glass-card p-10 rounded-2xl border border-white/5 hover:border-accent-blue/40 transition-all duration-300 flex flex-col justify-between bg-slate-950/70">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white">Looking to Hire an SDE?</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Check out my GitHub source patterns and review the code setups for LearnLi and Soulful Haven. If you have an active open SDE role at an early-stage startup, let's schedule an interview.
                    </p>
                  </div>
                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href="https://github.com/badushapn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-accent-blue px-4 py-2.5 text-sm font-bold text-zinc-950 shadow-lg hover:bg-accent-cyan transition-colors text-center"
                    >
                      Inspect my GitHub
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors text-center"
                    >
                      Email SDE Resume Request
                    </a>
                  </div>
                </div>

                {/* Option B */}
                <div className="glass-card p-10 rounded-2xl border border-white/5 hover:border-accent-indigo/40 transition-all duration-300 flex flex-col justify-between bg-slate-950/70">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white">Have a Contract Project?</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      I build selective full-stack applications requiring robust synchronization. Let's schedule a call to see if your product challenges match my learning and growth trajectory.
                    </p>
                  </div>
                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-accent-indigo px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-violet-600 transition-colors text-center"
                    >
                      Message via WhatsApp
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}?subject=Contract%20Inquiry`}
                      className="inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors text-center"
                    >
                      Email Project Outline
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </ScrollReveal>
        </section>

      </main>
      <Footer />
    </>
  );
}
