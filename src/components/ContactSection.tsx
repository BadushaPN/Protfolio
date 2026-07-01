import { whyChooseMe, personalInfo } from "@/data/portfolioData";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 w-[350px] h-[350px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[350px] h-[350px] bg-accent-indigo/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Differentiation Heading */}
        <ScrollReveal>
          <div className="mb-16 max-w-3xl">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-blue mb-3">
              06. Engineering Values
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Why I&apos;m Different
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Moving away from typical freelance service checklists to focus on product-minded, long-term engineering health.
            </p>
          </div>
        </ScrollReveal>

        {/* Why Choose Me Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-24">
          {whyChooseMe.map((item, index) => (
            <ScrollReveal
              key={index}
              delay={index * 100}
              className={`flex ${index === 0 ? "lg:col-span-2" : "lg:col-span-1"}`}
            >
              <div
                className={`glass-card p-5 rounded-xl border border-white/5 transition-all duration-300 hover:border-accent-blue/20 flex flex-col justify-between w-full ${
                  index === 0 ? "border-accent-blue/15" : ""
                }`}
              >
                <div>
                  <span className="font-mono text-xs text-accent-blue font-bold block mb-3">
                    ↓ {item.title.split(",")[0]}
                  </span>
                  <h4 className="font-bold text-white text-sm sm:text-base tracking-wide mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Contact Container */}
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-slate-950/60 border border-white/5 rounded-2xl p-8 sm:p-12 glow-indigo">
            
            {/* Talk Details */}
            <div className="lg:col-span-7">
              <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-6">
                Let&apos;s talk if:
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-zinc-300 text-sm sm:text-base">
                    You are looking to ship fast without accumulating technical debt.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-zinc-300 text-sm sm:text-base">
                    You need a self-directed, full-stack engineer who understands startup constraints.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-zinc-300 text-sm sm:text-base">
                    You represent a Series B/C company and are exploring SDE hires.
                  </p>
                </li>
              </ul>
            </div>

            {/* Quick Links / CTA */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-white/5 hover:border-accent-blue/30 text-white transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-lg bg-accent-blue/10 text-accent-blue">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-zinc-500 font-mono">SEND EMAIL</span>
                    <span className="text-xs sm:text-sm font-medium">{personalInfo.email}</span>
                  </div>
                </div>
                <svg className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-1.5 p-4 rounded-xl bg-zinc-900/60 border border-white/5 hover:border-emerald-500/20 text-white transition-all duration-300"
                >
                  <span className="text-[10px] text-zinc-500 font-mono">WHATSAPP CHAT</span>
                  <span className="text-xs sm:text-sm font-bold text-emerald-400">Ping Directly</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-1.5 p-4 rounded-xl bg-zinc-900/60 border border-white/5 hover:border-accent-indigo/20 text-white transition-all duration-300"
                >
                  <span className="text-[10px] text-zinc-500 font-mono">LINKEDIN</span>
                  <span className="text-xs sm:text-sm font-bold text-accent-indigo">View Profile</span>
                </a>
              </div>
              
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3.5 rounded-xl border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors text-xs font-mono"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>Explore GitHub Repositories</span>
              </a>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
