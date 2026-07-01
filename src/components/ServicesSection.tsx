import { services } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/40">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <ScrollReveal>
          <div className="mb-16 max-w-3xl">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">
              04. Capabilities & Focus
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              What I Build & Solve
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Engineering services focused on architectural integrity, high load capacities, and fast shipping iterations.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={index * 100} className="flex">
              <div
                className="glass-card p-6 rounded-xl border border-white/5 hover:border-accent-blue/20 transition-all duration-300 group flex flex-col justify-between w-full"
              >
                <div>
                  {/* Accent icon/bar */}
                  <div className="w-8 h-1 rounded bg-accent-blue mb-4 group-hover:w-16 transition-all duration-300" />
                  <h4 className="font-bold text-white tracking-wide text-lg mb-2 group-hover:text-accent-blue transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Retainer Subtext */}
        <ScrollReveal delay={300}>
          <div className="text-center p-6 rounded-xl border border-white/5 bg-slate-950/60 max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              <span className="text-white font-semibold">Engagement Model:</span> I typically work on a monthly retainer contract or project-based milestones. Let&apos;s build production systems that match your startup constraints.
            </p>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
