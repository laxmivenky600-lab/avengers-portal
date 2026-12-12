import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CHARACTER_GROUPS,
  CHARACTERS,
  type CharacterGroup,
} from '../data/characters';
import type { FavouriteCharacterOption } from '../types/portal';
import { Reveal } from './Reveal';

interface CharactersSectionProps {
  onSelectCharacterForEvent: (character: FavouriteCharacterOption) => void;
}

export function CharactersSection({ onSelectCharacterForEvent }: CharactersSectionProps) {
  const [activeGroup, setActiveGroup] = useState<'All' | CharacterGroup>('All');

  const filteredCharacters =
    activeGroup === 'All'
      ? CHARACTERS
      : CHARACTERS.filter((item) => item.group === activeGroup);

  return (
    <section
      id="characters"
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#050706] via-[#090d0b] to-[#060807] overflow-hidden"
    >
      {/* Subtle muted green atmospheric backlight */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-80 w-[760px] bg-[#2a4536]/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8cad99]">
                Ensemble &amp; Spotlights
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.06em] text-white">
                CHARACTERS
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300/85 leading-relaxed">
                Doctor Doom, the Avengers, the Fantastic Four, and key multiverse figures. Confirmed
                cast entries reflect official studio announcements; spotlight characters are labeled
                as unconfirmed.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter characters by group"
              className="flex flex-wrap gap-2"
            >
              {CHARACTER_GROUPS.map((group) => {
                const selected = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveGroup(group)}
                    className={`rounded-md px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer border ${
                      selected
                        ? 'border-[#7ca38b]/60 bg-[#1a2820] text-white'
                        : 'border-white/10 bg-[#0c100e]/80 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="divider-metallic my-12" />

        {/* Character Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCharacters.map((character, idx) => (
            <Reveal key={character.id} delayMs={idx * 55}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#111614] to-[#080b0a] shadow-[0_14px_38px_rgba(0,0,0,0.6)] transition-all duration-400 hover:-translate-y-1.5 hover:border-[#7ca38b]/50 hover:shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                {/* Portrait Photo */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#060807]">
                  <img
                    src={character.image}
                    alt={`${character.name} portrait`}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      character.imagePosition || 'object-top'
                    } brightness-[0.88] contrast-[1.06] saturate-[0.82] transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-95`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b0a] via-[#080b0a]/25 to-black/20" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md border ${
                        character.isConfirmed
                          ? 'border-[#7ca38b]/40 bg-[#0d1611]/85 text-[#c2d8ca]'
                          : 'border-slate-500/35 bg-black/75 text-slate-300'
                      }`}
                    >
                      {character.statusLabel}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9cb8a6]">
                      {character.subtitle}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold tracking-wide text-white">
                      {character.name}
                    </h3>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-4 pt-3">
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300/85">
                    {character.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectCharacterForEvent(character.registerOption)}
                    className="mt-4 inline-flex w-full items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200 transition-colors duration-200 group-hover:border-[#7ca38b]/45 group-hover:bg-[#17231c] group-hover:text-white cursor-pointer"
                  >
                    <span>Select for Event</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#9cb8a6] transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
