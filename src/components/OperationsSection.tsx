import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { OperationalPillar, RESUME } from '../data/resume';

const PillarVisual: React.FC<{ pillar: OperationalPillar }> = ({ pillar }) => {
  const accentBg =
    pillar.accent === 'mint'
      ? 'from-accent-mint/25 via-white/70 to-accent-cyan/15'
      : pillar.accent === 'lavender'
      ? 'from-accent-lavender/25 via-white/70 to-accent-mint/15'
      : 'from-accent-cyan/25 via-white/70 to-accent-lavender/15';

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${accentBg} flex items-center justify-center p-6 transition-transform duration-500 group-hover:scale-105`}
    >
      {pillar.visualType === 'procurement' && (
        <svg viewBox="0 0 360 180" className="w-full h-full max-w-[300px]" fill="none">
          <rect x="18" y="34" width="92" height="54" rx="10" fill="white" stroke="#111111" strokeOpacity="0.14" />
          <text x="32" y="57" fill="#111111" fontSize="10" fontFamily="Space Mono" opacity="0.55">PLANNING</text>
          <text x="32" y="74" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans">Production</text>

          <path d="M110 61 H142" stroke="#111111" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="126" cy="61" r="4" fill="#76E2B3" />

          <rect x="142" y="34" width="92" height="54" rx="10" fill="white" stroke="#111111" strokeOpacity="0.14" />
          <text x="156" y="57" fill="#111111" fontSize="10" fontFamily="Space Mono" opacity="0.55">SOURCING</text>
          <text x="156" y="74" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans">PO &amp; AMC</text>

          <path d="M234 61 H264" stroke="#111111" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="249" cy="61" r="4" fill="#C9B6FD" />

          <rect x="264" y="34" width="80" height="54" rx="10" fill="#111111" />
          <text x="276" y="57" fill="#76E2B3" fontSize="10" fontFamily="Space Mono">QCD</text>
          <text x="276" y="74" fill="white" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans">Approved</text>

          <rect x="24" y="108" width="312" height="34" rx="8" fill="white" fillOpacity="0.88" stroke="#111111" strokeOpacity="0.08" />
          <circle cx="44" cy="125" r="4" fill="#76E2B3" />
          <text x="188" y="129" textAnchor="middle" fill="#111111" fontSize="9.5" fontFamily="Space Mono" opacity="0.78">
            ZERO-DOWNTIME RAW &amp; PACKING SUPPLY
          </text>
        </svg>
      )}

      {pillar.visualType === 'store' && (
        <svg viewBox="0 0 360 180" className="w-full h-full max-w-[300px]" fill="none">
          <rect x="28" y="30" width="304" height="114" rx="12" fill="white" fillOpacity="0.88" stroke="#111111" strokeOpacity="0.1" />
          <line x1="28" y1="68" x2="332" y2="68" stroke="#111111" strokeOpacity="0.08" />
          <line x1="28" y1="106" x2="332" y2="106" stroke="#111111" strokeOpacity="0.08" />
          <circle cx="50" cy="49" r="5" fill="#76E2B3" />
          <text x="65" y="53" fill="#111111" fontSize="11" fontFamily="Space Mono">INDENT + INVOICE VS PO CHECK</text>
          <circle cx="50" cy="87" r="5" fill="#C9B6FD" />
          <text x="65" y="91" fill="#111111" fontSize="11" fontFamily="Space Mono">QUALITY APPROVAL &amp; GRN ENTRY</text>
          <circle cx="50" cy="125" r="5" fill="#72DCF0" />
          <text x="65" y="129" fill="#111111" fontSize="11" fontFamily="Space Mono">FIFO + MIN-MAX + FINANCE SUBMIT</text>
        </svg>
      )}

      {pillar.visualType === 'warehouse' && (
        <svg viewBox="0 0 360 180" className="w-full h-full max-w-[300px]" fill="none">
          <rect x="24" y="34" width="66" height="66" rx="10" fill="white" stroke="#111111" strokeOpacity="0.12" />
          <text x="35" y="63" fill="#111111" fontSize="10" fontFamily="Space Mono" opacity="0.55">SKU-A</text>
          <text x="35" y="81" fill="#111111" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans">Storage</text>

          <rect x="102" y="34" width="66" height="66" rx="10" fill="white" stroke="#111111" strokeOpacity="0.12" />
          <text x="113" y="63" fill="#111111" fontSize="10" fontFamily="Space Mono" opacity="0.55">SKU-B</text>
          <text x="113" y="81" fill="#111111" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans">Storage</text>

          <path d="M178 67 H218" stroke="#111111" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="198" cy="67" r="4" fill="#72DCF0" />

          <rect x="224" y="34" width="112" height="66" rx="10" fill="#111111" />
          <text x="236" y="61" fill="#76E2B3" fontSize="10" fontFamily="Space Mono">DISPATCH</text>
          <text x="236" y="80" fill="white" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans">Sales &amp; Logistics</text>

          <rect x="24" y="114" width="312" height="30" rx="8" fill="white" fillOpacity="0.88" stroke="#111111" strokeOpacity="0.08" />
          <text x="180" y="133" textAnchor="middle" fill="#111111" fontSize="9" fontFamily="Space Mono" opacity="0.78">
            MATERIAL HANDLING • STOCK ACCURACY • DISPATCH
          </text>
        </svg>
      )}

      {pillar.visualType === 'planning' && (
        <svg viewBox="0 0 360 180" className="w-full h-full max-w-[300px]" fill="none">
          <rect x="26" y="34" width="308" height="110" rx="12" fill="white" fillOpacity="0.9" stroke="#111111" strokeOpacity="0.1" />
          <rect x="44" y="96" width="38" height="32" rx="6" fill="#C9B6FD" fillOpacity="0.65" />
          <rect x="96" y="78" width="38" height="50" rx="6" fill="#72DCF0" fillOpacity="0.65" />
          <rect x="148" y="58" width="38" height="70" rx="6" fill="#76E2B3" fillOpacity="0.85" />
          <rect x="206" y="54" width="110" height="74" rx="8" fill="#111111" />
          <text x="220" y="78" fill="#76E2B3" fontSize="10" fontFamily="Space Mono">1993–2010</text>
          <text x="220" y="96" fill="white" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans">MIS &amp; Cost</text>
          <text x="220" y="112" fill="white" fontSize="10" fontFamily="Space Mono" opacity="0.7">Perpetual Stock</text>
        </svg>
      )}
    </div>
  );
};

export const OperationsSection: React.FC = () => {
  const [activeTabs, setActiveTabs] = useState<Record<string, 'scope' | 'controls'>>({});
  const [selectedPillar, setSelectedPillar] = useState<OperationalPillar | null>(null);

  useEffect(() => {
    if (!selectedPillar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPillar(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPillar]);

  const getTab = (id: string) => activeTabs[id] ?? 'scope';

  return (
    <section id="operations" className="py-24 md:py-32 border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 block">
              // CORE OPERATIONAL MANDATES
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink">
              Functional Scope.
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ink/60 max-w-md leading-relaxed">
            End-to-end ownership across Purchase, Store Management, and Warehouse Operations backed by disciplined ERP, FIFO, and vendor governance.
          </p>
        </div>

        {/* 2x2 Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {RESUME.operationalPillars.map((pillar) => {
            const tab = getTab(pillar.id);
            return (
              <article
                key={pillar.id}
                className="group rounded-2xl md:rounded-3xl border border-black/[0.08] bg-white/70 backdrop-blur-md hover:border-black/20 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Visual Media Slot */}
                <div
                  onClick={() => setSelectedPillar(pillar)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedPillar(pillar);
                  }}
                  className="relative aspect-[16/10] overflow-hidden border-b border-black/[0.06] cursor-pointer"
                >
                  <PillarVisual pillar={pillar} />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <div className="glass-pill rounded-full px-2.5 sm:px-3 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-ink truncate min-w-0">
                      {pillar.category}
                    </div>

                    <div className="glass-pill rounded-full px-2.5 sm:px-3 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-ink/70 whitespace-nowrap shrink-0">
                      {pillar.organization}
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-accent-mint shrink-0" />
                      <span className="font-mono text-[11px] font-medium text-ink truncate">
                        {pillar.impactMetric}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink/70 whitespace-nowrap">
                      DEEP DIVE ↗
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-sans font-bold text-xl sm:text-2xl text-ink tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-ink/65 mt-1">{pillar.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Open details for ${pillar.title}`}
                        onClick={() => setSelectedPillar(pillar)}
                        className="w-10 h-10 rounded-xl border border-black/15 flex items-center justify-center text-ink hover:bg-black hover:text-white transition-colors shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Interactive Segmented Toggle */}
                    <div className="p-1 rounded-xl bg-black/[0.04] grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveTabs((prev) => ({ ...prev, [pillar.id]: 'scope' }))
                        }
                        className={`py-2 px-3 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-all ${
                          tab === 'scope'
                            ? 'bg-white text-ink shadow-sm font-semibold'
                            : 'text-ink/55 hover:text-ink'
                        }`}
                      >
                        Operational Scope
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveTabs((prev) => ({ ...prev, [pillar.id]: 'controls' }))
                        }
                        className={`py-2 px-3 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-all ${
                          tab === 'controls'
                            ? 'bg-white text-ink shadow-sm font-semibold'
                            : 'text-ink/55 hover:text-ink'
                        }`}
                      >
                        Controls &amp; Governance
                      </button>
                    </div>

                    <p className="text-sm text-ink/75 leading-relaxed min-h-[4.5rem]">
                      {tab === 'scope' ? pillar.scopeSummary : pillar.controlsSummary}
                    </p>
                  </div>

                  {/* Footer Tags */}
                  <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {pillar.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-black/[0.04] font-mono text-[11px] text-ink/75"
                        >
                          {tag}
                        </span>
                      ))}
                      {pillar.tags.length > 3 && (
                        <span className="px-2 py-1 font-mono text-[11px] text-ink/50">
                          +{pillar.tags.length - 3}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPillar(pillar)}
                      className="font-mono text-[11px] uppercase tracking-wider text-ink/70 hover:text-ink whitespace-nowrap"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Modal */}
      {selectedPillar && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPillar.title}
          onClick={() => setSelectedPillar(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#F5F5F3] rounded-2xl md:rounded-3xl shadow-2xl border border-black/10"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-black/[0.08] flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-black/[0.05] font-mono text-[10px] uppercase tracking-wider text-ink">
                  {selectedPillar.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-black text-accent-mint font-mono text-[10px] uppercase tracking-wider">
                  {selectedPillar.badgeText}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedPillar(null)}
                className="w-9 h-9 rounded-full border border-black/15 bg-white flex items-center justify-center text-ink hover:bg-black hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="font-mono text-xs text-ink/55 uppercase tracking-[0.2em]">
                  {selectedPillar.organization} • {selectedPillar.code}
                </div>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl text-ink mt-1">
                  {selectedPillar.title}
                </h3>
                <p className="text-sm sm:text-base text-ink/70 mt-1.5">
                  {selectedPillar.subtitle}
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-black/[0.08] aspect-[16/8]">
                <PillarVisual pillar={selectedPillar} />
              </div>

              <div className="bg-white rounded-2xl p-6 border border-black/[0.06] space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/55">
                  Key Responsibilities &amp; Execution
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {selectedPillar.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-ink/80">
                      <CheckCircle2 className="w-4 h-4 text-accent-mint shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedPillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl bg-white border border-black/[0.08] font-mono text-xs text-ink/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
