import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLinkItem {
  id: string;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'characters', label: 'Characters' },
  { id: 'event-details', label: 'Event Details' },
  { id: 'register', label: 'Register' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 160;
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
    <header className="fixed top-0 inset-x-0 z-50 w-full">
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070908]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.7)]'
            : 'bg-gradient-to-b from-black/60 via-black/25 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded border border-[#7ca38b]/45 bg-[#0f1512]/80 text-[#b8cec0] transition-colors duration-300 group-hover:border-[#9cb8a6] group-hover:text-white">
              <span className="font-display text-sm font-bold">A</span>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-slate-100">
                AVENGERS: DOOMSDAY
              </span>
              <span className="text-[10px] font-medium tracking-[0.26em] text-[#8fad9b] uppercase">
                Fan Portal
              </span>
            </div>
          </a>

          {/* Desktop 4-Item Navigation */}
          <div className="hidden md:flex items-center gap-2">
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
                  className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#8eb39c] to-transparent transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-white/15 bg-[#0c100e]/85 p-2 text-slate-200 hover:border-[#7ca38b]/60 hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileOpen
              ? 'max-h-72 border-t border-white/10 bg-[#070908]/95 backdrop-blur-xl opacity-100'
              : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-5 py-4 space-y-1.5">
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
                  className={`block rounded-md px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'bg-[#19241e] text-white border-l-2 border-[#7ca38b]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
