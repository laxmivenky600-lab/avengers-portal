import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, Newspaper, Tag, X } from 'lucide-react';
import { LATEST_UPDATES } from '../data/updates';
import type { UpdateArticle } from '../types/portal';
import { Reveal } from './Reveal';

export function LatestUpdatesSection() {
  const [selectedUpdate, setSelectedUpdate] = useState<UpdateArticle | null>(null);

  useEffect(() => {
    if (!selectedUpdate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedUpdate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedUpdate]);

  return (
    <section
      id="latest-updates"
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#08080c] via-[#0c0a0e] to-[#07070a] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-red-900/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-red-400">
                <Newspaper className="h-3.5 w-3.5 text-amber-400" />
                Dispatches &amp; Sample Feed
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[0.06em] text-white">
                LATEST <span className="text-red-500">UPDATES</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300/85 leading-relaxed">
                Community highlights and placeholder updates. Sample entries are clearly marked and
                structured in <code className="text-amber-300 text-xs">src/data/updates.ts</code>{' '}
                for effortless replacement with verified announcements later.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-950/35 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200">
              <Tag className="h-3.5 w-3.5 text-amber-300" />
              <span>Sample Content — Ready for Verified News</span>
            </div>
          </div>
        </Reveal>

        <div className="divider-metallic my-12" />

        {/* Update Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {LATEST_UPDATES.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-b from-zinc-900/85 to-[#08080b] shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-400 hover:-translate-y-1.5 hover:border-red-500/50 hover:shadow-[0_18px_40px_rgba(185,28,28,0.22)]">
                {/* Visual */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-black/35" />

                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                    {item.isSample && (
                      <span className="rounded-full border border-amber-400/50 bg-black/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300 backdrop-blur-md">
                        Sample Update
                      </span>
                    )}
                    <span className="rounded-full border border-white/15 bg-zinc-900/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-200 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-red-400" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="mt-2.5 font-heading text-xl font-bold tracking-wide text-white group-hover:text-amber-200 transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedUpdate(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-red-400 transition-colors hover:text-amber-300 cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedUpdate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="update-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedUpdate(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-gradient-to-b from-zinc-900 to-[#08080b] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={selectedUpdate.image}
                alt={selectedUpdate.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/30 to-black/50" />
              <button
                type="button"
                onClick={() => setSelectedUpdate(null)}
                aria-label="Close update details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-slate-200 hover:border-red-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {selectedUpdate.isSample && (
                  <span className="rounded-full border border-amber-400/50 bg-amber-950/60 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-amber-300">
                    Sample Content
                  </span>
                )}
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                  {selectedUpdate.category} · {selectedUpdate.date}
                </span>
              </div>

              <h3
                id="update-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide text-white"
              >
                {selectedUpdate.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {selectedUpdate.fullContent.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-400">
                {selectedUpdate.sourceNote}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedUpdate(null)}
                  className="rounded-md border border-slate-600/80 bg-zinc-800 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-red-500/60 hover:bg-red-950/50 transition-colors cursor-pointer"
                >
                  Close Dispatch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
