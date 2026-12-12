import { useState } from 'react';
import { Globe, MessageSquare, Share2, ShieldAlert, Youtube } from 'lucide-react';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'characters', label: 'Characters' },
  { id: 'movie-info', label: 'Movie Info' },
  { id: 'latest-updates', label: 'Latest Updates' },
  { id: 'fan-event', label: 'Fan Event' },
];

const SOCIAL_PLACEHOLDERS = [
  { name: 'Community Forum (Placeholder)', icon: MessageSquare },
  { name: 'Video Channel (Placeholder)', icon: Youtube },
  { name: 'Fan Network (Placeholder)', icon: Globe },
  { name: 'Share Portal (Placeholder)', icon: Share2 },
];

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-slate-800/90 bg-[#050507] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & About */}
          <div className="md:col-span-5">
            <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] text-white">
              AVENGERS: DOOMSDAY – <span className="text-amber-300">FAN PORTAL</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              An independent, fan-created information hub celebrating the upcoming multiversal
              chapter of the Marvel Cinematic Universe with verified release tracking, curated
              character spotlights, and community fan event registration.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-slate-400 hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
              Community Channels
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Placeholder links ready for your community Discord, YouTube, or social handles.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SOCIAL_PLACEHOLDERS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={item.name}
                    onClick={() =>
                      setSocialNotice(
                        `${item.name} is a placeholder link—connect your community URL in Footer.tsx.`,
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-zinc-900/90 text-slate-300 hover:border-red-500/60 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            {socialNotice && (
              <p className="mt-3 text-[11px] text-amber-300/90">{socialNotice}</p>
            )}
          </div>
        </div>

        <div className="divider-metallic my-10" />

        {/* Disclaimer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-red-900/35 bg-red-950/20 px-5 py-4">
          <div className="flex items-start sm:items-center gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm text-slate-300">
              This is an unofficial fan-made website and is not affiliated with Marvel Studios,
              Disney, or any official movie production.
            </p>
          </div>
          <span className="text-[11px] uppercase tracking-[0.16em] text-slate-500 shrink-0">
            Fan Community Portal
          </span>
        </div>
      </div>
    </footer>
  );
}
