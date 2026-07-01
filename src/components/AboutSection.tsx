import { aboutNarrative, shippingPhilosophy, specializations } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/40">
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] rounded-full bg-accent-indigo/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <ScrollReveal delay={0}>
          <div className="mb-16 max-w-3xl">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">
              01. Engineering Narrative
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How I Think & Ship Products
            </h3>
          </div>
        </ScrollReveal>

        {/* Narrative & Specializations Grid */}
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            {/* Left Column: Narrative */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-400 text-base sm:text-lg leading-relaxed">
              <p className="font-medium text-white">
                {aboutNarrative.intro}
              </p>
              <p>
                {aboutNarrative.body}
              </p>
              <p className="border-l-2 border-accent-indigo pl-4 italic text-sm text-zinc-300">
                {aboutNarrative.careerGoal}
              </p>
            </div>

            {/* Right Column: Specializations */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                Focus & Specializations
              </h4>
              <div className="flex flex-col gap-4">
                {specializations.map((spec, index) => (
                  <div key={index} className="glass-card p-5 rounded-lg border border-white/5 hover:border-accent-blue/20 transition-all duration-300">
                    <h5 className="font-bold text-white mb-1.5 flex items-center gap-2">
                      <span className="text-accent-blue">#</span>
                      {spec.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-zinc-400">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Shipping Philosophy Section */}
        <ScrollReveal delay={300}>
          {/* Shipping Philosophy Header */}
          <div className="mb-10">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              Shipping Philosophy
            </h4>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Rules of thumb that guide my day-to-day engineering decisions
            </p>
          </div>

          {/* Shipping Philosophy Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shippingPhilosophy.map((item, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl relative hover:border-accent-indigo/25 transition-all duration-300 group"
              >
                {/* Highlight Dot */}
                <div className="w-1.5 h-1.5 rounded-full bg-accent-indigo mb-4 group-hover:scale-155 transition-transform" />
                <h5 className="font-bold text-white mb-2 group-hover:text-accent-indigo transition-colors">
                  {item.title}
                </h5>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
