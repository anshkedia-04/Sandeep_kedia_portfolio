import React from 'react';
import { ArrowDown, ArrowUpRight, Building2, CheckCircle2, MapPin, PackageCheck } from 'lucide-react';
import { RESUME } from '../data/resume';

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-8 overflow-hidden"
    >
      {/* Ambient Pastel Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-accent-lavender/35 via-accent-mint/25 to-accent-cyan/30 blur-3xl opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-[10%] w-[350px] h-[350px] rounded-full bg-accent-mint/25 blur-2xl opacity-60"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full my-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-mint opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-mint" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/75">
                {RESUME.eyebrow}
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="font-sans font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[6.2rem] tracking-tight leading-[0.95] text-ink">
                {RESUME.firstName}
              </h1>
              <h2 className="font-sans font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] tracking-tight leading-[1] text-ink pl-6 sm:pl-12 md:pl-20">
                {RESUME.lastName}.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-ink/75 max-w-2xl leading-relaxed">
              {RESUME.heroTagline}
            </p>

            {/* Metric Counters backed by subtle dashed SVG node-graph */}
            <div className="relative pt-4 max-w-2xl">
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 520 170"
                fill="none"
              >
                <path
                  d="M24 28 H260 V110 H480"
                  stroke="#D4D4CE"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <path
                  d="M260 28 V140 H48"
                  stroke="#D4D4CE"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <circle cx="24" cy="28" r="4" fill="#76E2B3" />
                <circle cx="260" cy="28" r="4" fill="#C9B6FD" />
                <circle cx="260" cy="110" r="4" fill="#72DCF0" />
                <circle cx="48" cy="140" r="4" fill="#76E2B3" />
              </svg>

              <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {RESUME.heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="min-w-0 rounded-2xl bg-white/60 backdrop-blur-sm border border-black/[0.06] p-4 sm:p-5 hover:bg-white/90 transition-colors"
                  >
                    <div className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-ink whitespace-nowrap">
                      {metric.value}
                    </div>
                    <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-xs text-ink/65">{metric.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Layered Executive Telemetry Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] aspect-[4/5] rounded-2xl md:rounded-3xl hero-glow-card bg-gradient-to-br from-accent-mint/30 via-accent-lavender/35 to-accent-cyan/25 backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between">
              {/* Inner Hairline Frame */}
              <div className="relative flex-1 rounded-xl border border-black/[0.08] bg-white/55 backdrop-blur-md p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
                {/* Corner Telemetry */}
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                  <span>SYS.PROFILE</span>
                  <span>33+ YRS</span>
                </div>

                {/* Central Executive Emblem & Summary */}
                <div className="my-auto py-4 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-ink text-white flex items-center justify-center font-display font-bold text-2xl tracking-tight shadow-lg">
                      SK
                    </div>
                    <div>
                      <div className="font-sans font-bold text-xl text-ink leading-tight">
                        {RESUME.name}
                      </div>
                      <div className="font-mono text-xs text-ink/65 mt-0.5">
                        {RESUME.roleTitle}
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-black/[0.08]" />

                  <div className="space-y-3 text-xs sm:text-sm text-ink/80">
                    <div className="flex items-start gap-2.5">
                      <Building2 className="w-4 h-4 text-ink/70 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-semibold text-ink">Orient Bell Limited</div>
                        <div className="font-mono text-[11px] text-ink/55">
                          Jan 2011 – Current • Senior Manager – Materials
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <PackageCheck className="w-4 h-4 text-ink/70 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-semibold text-ink">
                          Purchase, Stores &amp; Warehouse
                        </div>
                        <div className="font-mono text-[11px] text-ink/55">
                          Strategic Sourcing • FIFO • GRN • Dispatch
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-ink/70 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-semibold text-ink">{RESUME.currentLocation}</div>
                        <div className="font-mono text-[11px] text-ink/55">
                          ERP Systems &amp; Microsoft Excel
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Credential Strip */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="rounded-xl bg-white/75 border border-black/[0.06] px-3 py-2">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink/45">
                        Career Span
                      </div>
                      <div className="font-sans font-bold text-sm text-ink mt-0.5">
                        1993 – Current
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/75 border border-black/[0.06] px-3 py-2">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink/45">
                        Qualification
                      </div>
                      <div className="font-sans font-bold text-sm text-ink mt-0.5">
                        B.Sc. (1993)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Inner Telemetry */}
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-accent-mint" />
                    MDU Rohtak
                  </span>
                  <span>{RESUME.currentLocation}</span>
                </div>
              </div>

              {/* Floating Bottom-Left Glass Badge */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="glass-panel rounded-xl px-3.5 py-2 inline-flex items-center gap-2.5 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-mint opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-mint" />
                  </span>
                  <span className="font-mono text-[11px] font-medium tracking-wider text-ink">
                    33+ YRS MATERIALS LEADERSHIP
                  </span>
                </div>
                <a
                  href="#contact"
                  className="glass-pill rounded-xl px-3 py-2 font-mono text-[11px] text-ink hover:bg-white transition-colors inline-flex items-center gap-1"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-10 flex items-center justify-between text-xs font-mono text-ink/55 relative z-10">
        <a href="#about" className="hover:text-ink transition-colors uppercase tracking-[0.2em]">
          Scroll down
        </a>
        <a
          href="#about"
          className="group inline-flex items-center gap-2.5 hover:text-ink transition-colors uppercase tracking-[0.2em]"
        >
          <span>Discover More</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
          <span className="w-2 h-2 rounded-full bg-accent-mint animate-bounce" />
        </a>
      </div>
    </section>
  );
};
