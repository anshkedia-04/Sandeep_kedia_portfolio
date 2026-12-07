import React from 'react';
import { Cpu, FileCheck, Layers, Users } from 'lucide-react';
import { CompetencyGroup, RESUME } from '../data/resume';

const renderIcon = (group: CompetencyGroup) => {
  const colorClass =
    group.accent === 'mint'
      ? 'text-emerald-600'
      : group.accent === 'lavender'
      ? 'text-violet-600'
      : 'text-cyan-600';

  switch (group.iconName) {
    case 'layers':
      return <Layers className={`w-5 h-5 ${colorClass}`} />;
    case 'users':
      return <Users className={`w-5 h-5 ${colorClass}`} />;
    case 'cpu':
      return <Cpu className={`w-5 h-5 ${colorClass}`} />;
    case 'fileCheck':
      return <FileCheck className={`w-5 h-5 ${colorClass}`} />;
  }
};

export const CompetenciesAndProcess: React.FC = () => {
  return (
    <>
      {/* Core Competencies Bento Grid */}
      <section id="competencies" className="py-24 md:py-32 border-t border-black/[0.06] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 block">
                // CORE COMPETENCIES &amp; SKILLS
              </span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
                Capabilities Matrix.
              </h2>
            </div>
            <p className="font-mono text-xs sm:text-sm text-ink/60 max-w-md leading-relaxed">
              Strategic procurement, inventory control, warehouse management, ERP systems, Microsoft Excel, and cross-functional team leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESUME.competencyGroups.map((group) => (
              <div
                key={group.code}
                className={`group rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-lg ${
                  group.spanWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-black/[0.04] border border-black/[0.05]">
                      {renderIcon(group)}
                    </div>
                    <span className="font-mono text-xs tracking-widest text-ink/45">
                      {group.code}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-ink">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-2 rounded-xl bg-black/[0.03] group-hover:bg-white border border-black/[0.06] hover:border-black/20 hover:scale-[1.02] transition-all font-sans text-xs sm:text-sm font-medium text-ink/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between font-mono text-[11px] text-ink/55">
                  <span>{group.skills.length} Capabilities</span>
                  <span className="inline-flex items-center gap-1.5 text-ink/75">
                    <span className="w-2 h-2 rounded-full bg-accent-mint" />
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Methodology / Process */}
      <section id="process" className="py-24 md:py-32 border-t border-black/[0.06] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 block">
                // OPERATIONAL METHODOLOGY
              </span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
                Materials Lifecycle.
              </h2>
            </div>
            <p className="font-mono text-xs sm:text-sm text-ink/60 max-w-md leading-relaxed">
              A repeatable four-stage operating rhythm connecting production-aligned purchase plans to supplier governance, FIFO &amp; GRN control, and finished goods dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {RESUME.processSteps.map((step) => (
              <div
                key={step.number}
                className="group rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/60 hover:bg-white/95 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-bold text-3xl sm:text-4xl text-ink/30 group-hover:text-ink transition-colors">
                      {step.number}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-accent-mint/60 group-hover:bg-accent-mint group-hover:scale-125 transition-all" />
                  </div>

                  <h3 className="font-sans font-bold text-xl text-ink">
                    {step.title}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/[0.06] space-y-2">
                  {step.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 font-mono text-[11px] text-ink/70"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-black/30 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
