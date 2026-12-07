import React, { useState } from 'react';
import { ArrowUp, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { RESUME } from '../data/resume';

export const ContactAndFooter: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  return (
    <>
      <section id="contact" className="py-24 md:py-32 border-t border-black/[0.06] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Eyebrow + Trailing Hairline */}
          <div className="flex items-center gap-6 mb-14 md:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 whitespace-nowrap">
              // INITIATE CONVERSATION
            </span>
            <div className="h-px flex-1 bg-black/[0.08]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Columns */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink leading-[1.08]">
                Let’s discuss materials leadership.
              </h2>
              <p className="text-base text-ink/75 leading-relaxed">
                Connect directly regarding leadership opportunities in Strategic Procurement, Materials Management, Inventory Control, and Warehouse Operations.
              </p>
            </div>

            {/* Right 7 Columns: 3 Pastel-Tinted Contact Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-accent-mint/25 flex items-center justify-center text-ink shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                      Email
                    </div>
                    <a
                      href={`mailto:${RESUME.email}`}
                      className="font-sans font-semibold text-sm sm:text-base text-ink hover:underline break-all"
                    >
                      {RESUME.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy(RESUME.email, 'email')}
                  className="px-3.5 py-2 rounded-lg border border-black/10 bg-white hover:bg-black hover:text-white font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent-mint" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent-cyan/25 flex items-center justify-center text-ink shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                      Phone
                    </div>
                    <a
                      href={`tel:${RESUME.phone}`}
                      className="font-sans font-semibold text-sm sm:text-base text-ink hover:underline"
                    >
                      {RESUME.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy(RESUME.phone, 'phone')}
                  className="px-3.5 py-2 rounded-lg border border-black/10 bg-white hover:bg-black hover:text-white font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent-mint" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent-lavender/25 flex items-center justify-center text-ink shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
                    Current Location
                  </div>
                  <div className="font-sans font-semibold text-sm sm:text-base text-ink">
                    {RESUME.currentLocation}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-12 border-t border-black/[0.08] bg-[#F5F5F3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-lg text-ink">
              {RESUME.name}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-mint" />
            <span className="font-mono text-xs text-ink/55">
              {RESUME.roleTitle}
            </span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white/70 hover:bg-white font-mono text-xs uppercase tracking-wider text-ink transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
};
