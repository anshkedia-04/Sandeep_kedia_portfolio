import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { RESUME } from '../data/resume';

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'operations', label: 'OPERATIONS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'competencies', label: 'COMPETENCIES' },
  { id: 'process', label: 'PROCESS' },
];

export const SidebarRail: React.FC = () => {
  return (
    <aside
      aria-label="Vertical Brand Rail"
      className="hidden lg:flex fixed left-0 top-0 bottom-0 w-16 xl:w-20 z-30 flex-col items-center justify-between py-8 border-r border-black/[0.06] bg-[#F5F5F3]/80 backdrop-blur-sm"
    >
      <a
        href="#top"
        aria-label="Back to top"
        className="w-9 h-9 rounded-xl border border-black/10 bg-white/70 flex items-center justify-center text-ink/70 hover:text-ink hover:border-black/25 transition-colors"
      >
        <Globe className="w-4 h-4" />
      </a>

      <div className="flex items-center justify-center">
        <span
          className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/45 whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          MATERIALS • PROCUREMENT • LOGISTICS
        </span>
      </div>

      <span className="font-mono text-[10px] tracking-[0.2em] text-ink/45">
        1993–NOW
      </span>
    </aside>
  );
};

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 900) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F5F3]/85 backdrop-blur-md py-4 border-b border-black/5 shadow-[0_4px_20px_rgba(0,0,0,0.03)]'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="lg:pl-16 xl:pl-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between gap-3">
            {/* Brand Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2 font-display font-bold text-base sm:text-lg tracking-tight text-ink whitespace-nowrap shrink-0"
            >
              <span>{RESUME.name}</span>
              <span className="w-2 h-2 rounded-full bg-accent-mint inline-block shrink-0" />
            </a>

            {/* Desktop Nav */}
            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`group relative py-1 font-mono text-xs tracking-[0.18em] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-ink font-semibold'
                        : 'text-ink/60 hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[2px] bg-accent-mint rounded-full transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg md:rounded-xl border border-black/15 bg-white/70 hover:bg-white text-[11px] sm:text-xs font-mono font-medium tracking-wider text-ink whitespace-nowrap transition-all duration-200 hover:shadow-[0_4px_18px_rgba(118,226,179,0.25)]"
              >
                <span className="sm:hidden">Contact</span>
                <span className="hidden sm:inline">Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/15 bg-white/80 text-ink shrink-0"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed top-[70px] left-0 right-0 z-30 bg-[#F5F5F3]/95 backdrop-blur-xl border-b border-black/10 shadow-2xl px-6 py-8">
          <nav className="flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleLinkClick}
                className="flex items-center justify-between font-mono text-sm tracking-[0.2em] text-ink/80 hover:text-ink"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-ink/40" />
              </a>
            ))}
          </nav>
          <div className="my-6 h-px bg-black/10" />
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-ink text-white font-mono text-xs uppercase tracking-[0.2em]"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-4 h-4 text-accent-mint" />
          </a>
        </div>
      )}
    </>
  );
};
