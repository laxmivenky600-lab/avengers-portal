import {
  Calendar,
  Clapperboard,
  Film,
  Globe,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { MOVIE_INFO_CARDS } from '../data/movieInfo';
import type { MovieInfoCardItem } from '../types/portal';
import { Reveal } from './Reveal';

function renderCardIcon(iconName: MovieInfoCardItem['iconName']) {
  const iconClass = 'h-5 w-5 text-amber-300';
  switch (iconName) {
    case 'film':
      return <Film className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
    case 'calendar':
      return <Calendar className={iconClass} />;
    case 'clapperboard':
      return <Clapperboard className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
  }
}

export function MovieInfoSection() {
  return (
    <section
      id="movie-info"
      className="relative py-24 sm:py-28 bg-[#08080c] overflow-hidden"
    >
      {/* Subtle architectural radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(127,29,29,0.16),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-red-400">
              <Film className="h-3.5 w-3.5 text-amber-400" />
              Production Dossier
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[0.06em] text-white">
              MOVIE <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-amber-200 to-slate-300">INFORMATION</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
              Verified release details and production facts compiled from official studio
              announcements. Dates and production credits remain subject to official updates.
            </p>
          </div>
        </Reveal>

        <div className="divider-metallic my-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOVIE_INFO_CARDS.map((card, idx) => (
            <Reveal key={card.id} delayMs={idx * 75}>
              <div className="group relative flex h-full flex-col justify-between rounded-xl border border-slate-800/90 bg-gradient-to-br from-zinc-900/90 via-[#0d0d13] to-[#08080b] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-amber-400/40 hover:-translate-y-1">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-red-500/30 bg-gradient-to-br from-red-950/70 to-zinc-900 shadow-[0_0_15px_rgba(185,28,28,0.2)] transition-transform duration-300 group-hover:scale-105">
                      {renderCardIcon(card.iconName)}
                    </div>

                    {card.badge && (
                      <span className="rounded-full border border-amber-400/30 bg-amber-950/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200">
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    {card.label}
                  </p>
                  <h3 className="mt-1.5 font-heading text-xl sm:text-2xl font-bold tracking-wide text-white">
                    {card.value}
                  </h3>

                  {card.subtext && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                      {card.subtext}
                    </p>
                  )}
                </div>

                {card.source && (
                  <div className="mt-5 pt-3 border-t border-white/10">
                    <p className="text-[11px] font-medium text-slate-400">{card.source}</p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
