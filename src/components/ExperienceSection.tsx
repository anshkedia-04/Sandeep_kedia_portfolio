import React from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { RESUME } from '../data/resume';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Eyebrow + Trailing Hairline */}
        <div className="flex items-center gap-6 mb-14 md:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 whitespace-nowrap">
            // CAREER TIMELINE &amp; EDUCATION
          </span>
          <div className="h-px flex-1 bg-black/[0.08]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left 7 Columns: Work Experience Vertical Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.06] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-ink">
                  Professional Experience
                </h2>
                <p className="font-mono text-xs text-ink/55 mt-0.5">
                  1993 – Current • 33+ Years Across Manufacturing Organizations
                </p>
              </div>
            </div>

            <div className="relative pl-7 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-black/[0.08]">
              {RESUME.experience.map((exp) => (
                <article key={exp.id} className="group relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 sm:-left-8 top-6 w-4 h-4 rounded-full border-2 border-[#F5F5F3] bg-ink group-hover:bg-accent-mint transition-colors duration-300 shadow-sm"
                  />

                  <div className="rounded-2xl border border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm p-6 sm:p-8 transition-all duration-300 hover:shadow-lg space-y-5">
                    {/* Header Metadata */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-sans font-bold text-xl sm:text-2xl text-ink">
                          {exp.role}
                        </h3>
                        <div className="font-sans font-semibold text-base text-ink/80 mt-0.5">
                          {exp.company}
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-black text-accent-mint font-mono text-[11px] tracking-wider inline-flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-ink/60">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-ink/50" />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-ink/75 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-mint mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Bottom Skill Chips */}
                    <div className="pt-4 border-t border-black/[0.06] flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-black/[0.04] font-mono text-[11px] text-ink/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Education, Cross-Functional Coordination & Direct Channel */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.06] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-ink" />
                </div>
                <h2 className="font-sans font-bold text-2xl tracking-tight text-ink">
                  Education
                </h2>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-white/65 hover:bg-white/90 backdrop-blur-sm p-6 space-y-4 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50">
                      UNDERGRADUATE DEGREE
                    </div>
                    <h3 className="font-sans font-bold text-xl text-ink mt-1">
                      {RESUME.education.degree}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-accent-mint/25 border border-accent-mint/50 font-mono text-[11px] font-semibold text-ink">
                    {RESUME.education.year}
                  </span>
                </div>

                <div className="font-mono text-xs text-ink/70 flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-ink/50 mt-0.5 shrink-0" />
                  <span>{RESUME.education.university}</span>
                </div>
              </div>
            </div>

            {/* Cross-Functional Alignment */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.06] flex items-center justify-center">
                  <Layers className="w-5 h-5 text-ink" />
                </div>
                <h2 className="font-sans font-bold text-2xl tracking-tight text-ink">
                  Cross-Functional Alignment
                </h2>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-white/70 p-6 space-y-4">
                <p className="text-sm text-ink/75 leading-relaxed">
                  Direct operational coordination across core manufacturing and commercial stakeholders for efficient material flow and team supervision:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {RESUME.crossFunctionalTeams.map((team) => (
                    <div
                      key={team}
                      className="flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white/75 px-3 py-2.5 text-xs font-medium text-ink"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-mint shrink-0" />
                      <span>{team}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recruiter Direct Channel Callout */}
            <div className="rounded-2xl border border-accent-mint/45 bg-gradient-to-br from-accent-mint/15 via-white/70 to-accent-lavender/15 backdrop-blur-md p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
                <span className="w-2 h-2 rounded-full bg-accent-mint" />
                <span>Direct Contact</span>
              </div>
              <h3 className="font-sans font-bold text-xl text-ink">
                Senior Materials &amp; Supply Chain Leadership
              </h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Reach out directly by phone or email for roles in Materials Management, Strategic Procurement, Stores, Inventory Control, and Warehouse Operations.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:${RESUME.phone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink text-white font-mono text-xs tracking-wider hover:bg-black transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-accent-mint" />
                  <span>{RESUME.phone}</span>
                </a>
                <a
                  href={`mailto:${RESUME.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-black/15 text-ink font-mono text-xs tracking-wider hover:border-black/30 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Directly</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
