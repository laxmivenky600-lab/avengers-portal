import { useEffect, useState } from 'react';
import { Menu, ShieldAlert, Sparkles, X } from 'lucide-react';

interface NavLinkItem {
  id: string;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'characters', label: 'Characters' },
  { id: 'movie-info', label: 'Movie Info' },
  { id: 'latest-updates', label: 'Latest Updates' },
  { id: 'fan-event', label: 'Fan Event' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Unofficial fan-portal clarity strip */}
      <div className="bg-gradient-to-r from-[#0a0a0e] via-red-950/60 to-[#0a0a0e] border-b border-red-900/30 px-4 py-1.5 text-center">
        <p className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-wider uppercase text-slate-300/90">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-400 shrink-0" />
          <span>
            Unofficial Fan-Made Information Portal — Not Affiliated with Marvel Studios or Disney
          </span>
        </p>
      </div>

      {/* Main sticky nav */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#07070a]/92 backdrop-blur-xl border-slate-700/40 shadow-[0_10px_40px_rgba(0,0,0,0.75)]'
            : 'bg-[#07070a]/75 backdrop-blur-md border-white/10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-red-700 via-red-900 to-zinc-900 border border-amber-400/40 shadow-[0_0_14px_rgba(220,38,38,0.45)] transition-transform duration-300 group-hover:scale-105">
              <span className="font-display text-sm font-black text-amber-300">A</span>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-extrabold tracking-[0.16em] text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-amber-200">
                AVENGERS: DOOMSDAY
              </span>
              <span className="text-[10px] font-semibold tracking-[0.28em] text-red-400/90 uppercase">
                Fan Portal
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-red-500 transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#fan-event"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('fan-event');
              }}
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-red-700 via-red-600 to-red-800 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white border border-red-400/40 shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(239,68,68,0.65)] hover:-translate-y-0.5 hover:border-amber-300/60"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>JOIN THE FAN EVENT</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center rounded-md border border-slate-700/70 bg-zinc-900/90 p-2 text-slate-200 hover:border-red-500/60 hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileOpen ? 'max-h-96 border-t border-slate-800/80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-[#09090d]/98 px-4 py-4 space-y-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`block rounded-md px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-red-950/60 text-white border-l-2 border-red-500'
                      : 'text-slate-300 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-2">
              <a
                href="#fan-event"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('fan-event');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-red-700 to-red-800 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white border border-red-400/40 shadow-[0_0_18px_rgba(220,38,38,0.4)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>JOIN THE FAN EVENT</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
