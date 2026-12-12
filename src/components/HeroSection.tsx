import { ChevronDown, Compass, Flame, Sparkles } from 'lucide-react';

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-88px)] flex items-center overflow-hidden bg-[#060608]"
    >
      {/* Background cinematic artwork */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-backdrop.jpg"
          alt="Cinematic multiverse cosmic rift atmospheric artwork"
          className="h-full w-full object-cover object-center opacity-70 animate-hero-bg"
        />
        {/* Multi-layered dark overlays for crisp typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#07070b]/85 to-[#07070b]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(185,28,28,0.22),transparent_55%)] animate-ember-glow" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Unofficial Tag */}
          <div className="animate-hero-1 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-zinc-950/80 px-4 py-1.5 backdrop-blur-md mb-6">
            <Flame className="h-3.5 w-3.5 text-red-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200/90">
              Unofficial Fan Information Portal
            </span>
          </div>

          {/* Main Display Title */}
          <h1 className="animate-hero-2 font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-[0.06em] leading-[1.06] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
            AVENGERS:{' '}
            <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-300 to-red-500">
              DOOMSDAY
            </span>
          </h1>

          {/* Subtitle */}
          <p className="animate-hero-3 mt-5 font-heading text-xl sm:text-2xl lg:text-3xl font-medium tracking-[0.08em] uppercase text-slate-200">
            &ldquo;The fate of the universe is approaching.&rdquo;
          </p>

          {/* Short intro */}
          <p className="animate-hero-3 mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
            Step into our independent fan-curated portal dedicated to{' '}
            <span className="text-white font-medium">Avengers: Doomsday</span>—bringing together
            verified release details, character spotlights, sample community dispatches, and
            registration for our upcoming global fan gathering.
          </p>

          {/* Action Buttons */}
          <div className="animate-hero-4 mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('characters')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-md border border-slate-400/40 bg-zinc-900/75 px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-amber-300/70 hover:bg-zinc-800/90 hover:text-white hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)] cursor-pointer"
            >
              <Compass className="h-4 w-4 text-slate-300 transition-transform duration-300 group-hover:rotate-45 group-hover:text-amber-300" />
              <span>EXPLORE CHARACTERS</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('fan-event')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-red-700 via-red-600 to-red-800 px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white border border-red-400/50 shadow-[0_0_28px_rgba(220,38,38,0.45)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(239,68,68,0.75)] hover:border-amber-300/70 hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:scale-110" />
              <span>JOIN THE FAN EVENT</span>
            </button>
          </div>

          {/* Subtle metadata strip */}
          <div className="animate-hero-4 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs uppercase tracking-[0.16em] text-slate-400">
            <span>Verified Release: Dec 18, 2026 (US)</span>
            <span className="hidden sm:inline text-red-500">•</span>
            <span>Directors: Anthony &amp; Joe Russo</span>
            <span className="hidden sm:inline text-red-500">•</span>
            <span className="text-amber-300/90">Unofficial Community Hub</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo('characters')}
        aria-label="Scroll to Characters section"
        className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-red-400" />
      </button>
    </section>
  );
}
