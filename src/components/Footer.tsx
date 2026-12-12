import { ShieldAlert } from 'lucide-react';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'characters', label: 'Characters' },
  { id: 'event-details', label: 'Event Details' },
  { id: 'register', label: 'Register' },
];

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#040605] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold tracking-[0.16em] text-white">
              AVENGERS: DOOMSDAY – <span className="text-[#9cb8a6]">FAN PORTAL</span>
            </h2>
            <p className="mt-2 max-w-xl text-xs sm:text-sm text-slate-400">
              Unofficial fan-curated experience celebrating character spotlights and community
              events.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300/80 hover:text-[#b4cbbd] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="divider-metallic my-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-lg border border-white/8 bg-white/[0.02] px-4 py-3.5">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldAlert className="h-4 w-4 text-[#9cb8a6] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs text-slate-400">
              This is an unofficial fan-made website and is not affiliated with Marvel Studios,
              Disney, or any official movie production.
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500 shrink-0">
            Fan Community Portal
          </span>
        </div>
      </div>
    </footer>
  );
}
