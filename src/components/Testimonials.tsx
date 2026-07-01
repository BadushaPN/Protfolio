import { testimonials } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute bottom-12 right-12 w-[350px] h-[350px] rounded-full bg-accent-indigo/5 blur-[100px] pointer-events-none" />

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

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <ScrollReveal key={index} delay={index * 100} className="flex">
              <div
                className="glass-card p-6 sm:p-8 rounded-xl border border-white/5 flex flex-col justify-between hover:border-accent-indigo/20 transition-all duration-300 relative w-full"
              >
                {/* Quotes Mark Decor */}
                <span className="absolute top-4 right-6 font-serif text-6xl text-white/5 select-none pointer-events-none">
                  &ldquo;
                </span>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic relative z-10 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author Details */}
                <div className="border-t border-white/5 pt-4 flex flex-col gap-0.5">
                  <span className="font-bold text-sm text-white">
                    {t.author}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {t.role}, <span className="text-accent-blue">{t.company}</span>
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
