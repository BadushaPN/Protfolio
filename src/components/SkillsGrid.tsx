import { skillGroups } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

export default function SkillsGrid() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <ScrollReveal>
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">
                02. Technical Expertise
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Systems Thinking & Stack Depth
              </h3>
            </div>
            {/* DSA subtext */}
            <div className="md:max-w-xs p-3.5 rounded-lg border border-accent-indigo/20 bg-accent-indigo/5 font-mono text-[11px] text-zinc-400">
              <span className="text-accent-indigo font-bold">READINESS:</span> Currently self-studying Data Structures & Algorithms (Striver&apos;s A2Z) and System Design (NeetCode) for SDE capabilities.
            </div>
          </div>
        </ScrollReveal>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <ScrollReveal
              key={index}
              delay={index * 100}
              className={
                group.domain.includes("Systems")
                  ? "md:col-span-2 lg:col-span-3"
                  : ""
              }
            >
              <div
                className={`glass-card p-6 rounded-xl border border-white/5 transition-all duration-300 ${
                  group.domain.includes("Systems")
                    ? "border-accent-blue/20 glow-blue"
                    : "hover:border-white/10"
                }`}
              >
                {/* Category Header */}
                <div className="flex flex-col gap-1 mb-4 pb-4 border-b border-white/5">
                  <h4 className="font-bold text-white tracking-wide text-lg flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                    {group.domain}
                  </h4>
                  <p className="text-[11px] text-zinc-500 italic">
                    <span className="font-semibold text-zinc-400">Why this matters:</span> {group.whyItMatters}
                  </p>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs ${
                        group.domain.includes("Systems")
                          ? "bg-accent-blue/15 text-accent-blue border border-accent-blue/30"
                          : "bg-white/5 text-zinc-300 border border-white/5 hover:border-white/10"
                      } transition-all duration-200`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
