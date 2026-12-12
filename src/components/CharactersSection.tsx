import { ArrowRight, Info, Sparkles } from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import type { FavouriteCharacterOption } from '../types/portal';
import { Reveal } from './Reveal';

interface CharactersSectionProps {
  onSelectCharacterForEvent: (character: FavouriteCharacterOption) => void;
}

export function CharactersSection({ onSelectCharacterForEvent }: CharactersSectionProps) {
  return (
    <section
      id="characters"
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#060608] via-[#0b0b10] to-[#08080c] overflow-hidden"
    >
      {/* Subtle atmospheric glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[700px] bg-red-900/15 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-red-400">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                Character Showcase
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[0.06em] text-white">
                ICONS OF THE <span className="text-amber-300">MULTIVERSE</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300/85 leading-relaxed">
                Explore fan-curated character profiles featured in our community portal. Confirmed
                cast appearances reflect official Marvel Studios announcements; speculative entries
                are clearly badged below.
              </p>
            </div>

            <div className="inline-flex items-start gap-2.5 rounded-lg border border-amber-400/25 bg-zinc-900/75 px-4 py-3 text-xs text-slate-300 max-w-md backdrop-blur-sm">
              <Info className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                No plot leaks or unverified casting claims are presented as fact. Speculative notes
                represent fan-portal discussion only.
              </span>
            </div>
          </div>
        </Reveal>

        <div className="divider-metallic mb-12" />

        {/* Character Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {CHARACTERS.map((character, idx) => {
            const isConfirmed = character.status === 'confirmed';
            return (
              <Reveal key={character.id} delayMs={idx * 80}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-b from-zinc-900/85 to-[#09090d] shadow-[0_12px_35px_rgba(0,0,0,0.55)] transition-all duration-500 hover:-translate-y-2 hover:border-red-500/60 hover:shadow-[0_18px_45px_rgba(185,28,28,0.28)]">
                  {/* Top accent bar */}
                  <div
                    className={`h-0.5 w-full transition-opacity duration-300 ${
                      character.accentColor === 'crimson'
                        ? 'bg-gradient-to-r from-transparent via-red-500 to-transparent'
                        : character.accentColor === 'gold'
                          ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent'
                          : 'bg-gradient-to-r from-transparent via-slate-300 to-transparent'
                    }`}
                  />

                  {/* Portrait Image */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950">
                    <img
                      src={character.image}
                      alt={`${character.name} stylized fan-art portrait`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-[#09090d]/20 to-transparent" />

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur-md border ${
                          isConfirmed
                            ? 'bg-red-950/80 text-red-200 border-red-500/40'
                            : 'bg-amber-950/80 text-amber-200 border-amber-400/40'
                        }`}
                      >
                        {character.statusLabel}
                      </span>
                    </div>

                    {/* Name overlay at bottom of image */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300/90">
                        {character.alias}
                      </p>
                      <h3 className="font-display text-xl font-extrabold tracking-wide text-white mt-0.5">
                        {character.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 pt-3">
                    <div>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90">
                        {character.description}
                      </p>
                      <p className="mt-3 rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-2 text-[11px] leading-snug text-slate-400">
                        {character.fanNote}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectCharacterForEvent(character.name as FavouriteCharacterOption)
                      }
                      className="mt-4 inline-flex items-center justify-between w-full rounded-md border border-slate-700/70 bg-zinc-900/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-200 transition-all duration-300 group-hover:border-red-500/50 group-hover:bg-red-950/40 group-hover:text-white cursor-pointer"
                    >
                      <span>Select in Fan Event</span>
                      <ArrowRight className="h-3.5 w-3.5 text-amber-300 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
