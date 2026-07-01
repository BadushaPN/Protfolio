"use client";

import { useState } from "react";
import { projects } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

export default function ProjectCaseStudies() {
  const [activeTab, setActiveTab] = useState(projects[0].id);
  const activeProject = projects.find((p) => p.id === activeTab) || projects[0];

  return (
    <section id="work" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/20">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-indigo/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <ScrollReveal>
          <div className="mb-16 max-w-3xl">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">
              03. Selected Shipped Works
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Shipped Products & Systems
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Flagship platforms built and deployed. Click each tab to inspect the technical challenges, architecture flow, and results.
            </p>
          </div>
        </ScrollReveal>

        {/* Tab System Layout */}
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Tab Selectors */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 border-b lg:border-b-0 lg:border-l border-white/5 pb-4 lg:pb-0 lg:pl-0 scrollbar-none">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setActiveTab(project.id)}
                  className={`px-4 py-3 text-left font-mono text-xs sm:text-sm whitespace-nowrap transition-all duration-300 lg:border-l-2 ${
                    activeTab === project.id
                      ? "text-white bg-accent-blue/10 lg:-ml-[2px] lg:border-accent-blue font-bold"
                      : "text-zinc-500 hover:text-zinc-300 lg:border-transparent bg-transparent"
                  }`}
                >
                  {project.title}
                </button>
              ))}
            </div>

            {/* Right Column: Deep Dive Details */}
            <div className="lg:col-span-9">
              <div className="glass-card p-6 sm:p-8 rounded-xl border border-white/5 animate-fadeIn">
                
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 pb-6 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                        {activeProject.role}
                      </span>
                    </div>
                    <h4 className="text-2xl font-extrabold text-white tracking-tight">
                      {activeProject.title} — <span className="text-zinc-400 font-normal">{activeProject.subtitle}</span>
                    </h4>
                  </div>

                  {/* Project Links */}
                  {activeProject.links.github && (
                    <a
                      href={activeProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex self-start items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-white/10 hover:border-white/20 text-xs font-mono text-zinc-300 hover:text-white transition-colors duration-200"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      <span>Inspect Code</span>
                    </a>
                  )}
                </div>

                {/* Metrics Highlights */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {activeProject.metrics.map((metric, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 rounded-lg p-3 text-center">
                      <p className="text-lg sm:text-xl font-mono font-bold text-accent-cyan">
                        {metric.split(" ")[0]}
                      </p>
                      <p className="text-[10px] sm:text-xs text-zinc-400 mt-1 uppercase font-medium tracking-wider">
                        {metric.split(" ").slice(1).join(" ")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Problem/Solution/Impact Narrative */}
                <div className="space-y-6 text-sm leading-relaxed text-zinc-300 mb-8">
                  <div>
                    <h5 className="font-bold text-white mb-1.5 uppercase text-xs tracking-wider text-accent-blue">
                      The Problem
                    </h5>
                    <p>{activeProject.problem}</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1.5 uppercase text-xs tracking-wider text-accent-blue">
                      The Engineering Solution
                    </h5>
                    <p>{activeProject.solution}</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1.5 uppercase text-xs tracking-wider text-accent-blue">
                      Impact & Outcomes
                    </h5>
                    <p>{activeProject.impact}</p>
                  </div>
                </div>

                {/* Tech Badges Used */}
                <div className="mb-8">
                  <h5 className="font-bold text-white mb-3 uppercase text-xs tracking-wider text-accent-blue">
                    Core Technologies Integrated
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded bg-accent-blue/10 border border-accent-blue/20 text-xs font-mono text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architecture Diagram Monospace Block */}
                <div>
                  <h5 className="font-bold text-white mb-3 uppercase text-xs tracking-wider text-accent-blue">
                    System Architecture Flow
                  </h5>
                  <div className="relative">
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-500">
                      ASCII Flow
                    </div>
                    <pre className="p-4 sm:p-5 rounded-lg bg-zinc-950 font-mono text-xs overflow-x-auto border border-white/5 text-emerald-400/90 leading-normal select-all">
                      {activeProject.architectureDiagram}
                    </pre>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
