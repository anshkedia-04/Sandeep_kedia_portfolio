import React from 'react';
import { CheckCircle2, Terminal } from 'lucide-react';
import { RESUME } from '../data/resume';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Eyebrow + Trailing Hairline */}
        <div className="flex items-center gap-6 mb-12 md:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 whitespace-nowrap">
            // PROFILE SUMMARY
          </span>
          <div className="h-px flex-1 bg-black/[0.08]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns */}
          <div className="lg:col-span-5 space-y-7">
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.08] text-ink">
              {RESUME.about.headline}
            </h2>

            {/* Glass Quote Card */}
            <div className="relative overflow-hidden glass-panel rounded-2xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none -top-10 -right-10 absolute w-36 h-36 rounded-full bg-accent-mint/25 blur-2xl"
              />
              <div className="relative space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
                  <Terminal className="w-3.5 h-3.5 text-ink/70" />
                  <span>{RESUME.about.quoteLabel}</span>
                </div>
                <p className="font-mono italic text-sm leading-relaxed text-ink/80">
                  “{RESUME.about.quote}”
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-ink/85 leading-relaxed font-medium">
              {RESUME.profileSummary}
            </p>

            {RESUME.about.paragraphs.map((para, idx) => (
              <p key={idx} className="text-base text-ink/75 leading-relaxed">
                {para}
              </p>
            ))}

            <div className="pt-6 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESUME.about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="p-4 rounded-xl border border-black/[0.06] bg-white/45 hover:bg-white/85 transition-colors flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent-mint shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                      {fact.label}
                    </div>
                    <div className="font-sans font-bold text-base text-ink mt-0.5">
                      {fact.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
