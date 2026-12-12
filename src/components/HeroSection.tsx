import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const HERO_IMAGE_URL =
  'https://i.pinimg.com/originals/c1/4e/ba/c14ebada401463581491316f6ce1aa40.jpg';

export function HeroSection() {
  const [imgSrc, setImgSrc] = useState(HERO_IMAGE_URL);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end sm:items-center overflow-hidden bg-[#050706]"
    >
      {/* Full-screen reference background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={imgSrc}
          onError={() => {
            if (imgSrc !== '/images/hero-doomsday.jpg') {
              setImgSrc('/images/hero-doomsday.jpg');
            }
          }}
          alt="Doctor Doom emerging through dark emerald mist"
          className="h-full w-full object-cover object-center animate-hero-bg"
        />
        {/* Subtle atmospheric dark overlays preserving the figure & mist while keeping text sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040605]/92 via-[#050807]/58 to-[#050807]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050706] via-[#050706]/25 to-[#050706]/65" />
      </div>

      {/* Hero Typography & CTA */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="animate-hero-1 inline-block rounded-full border border-[#7ca38b]/35 bg-[#0b100e]/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b4cbbd] backdrop-blur-md">
            Unofficial Fan Portal
          </p>

          <h1 className="animate-hero-2 mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.07em] leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-[#8d9d95] drop-shadow-[0_10px_32px_rgba(0,0,0,0.9)]">
            AVENGERS:
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-slate-200 via-[#a8c2b2] to-slate-300">
              DOOMSDAY
            </span>
          </h1>

          <p className="animate-hero-3 mt-5 font-heading text-lg sm:text-2xl font-normal tracking-[0.14em] uppercase text-[#c7d6cd]">
            A New Sovereign Rises Across Fractured Worlds.
          </p>

          <p className="animate-hero-3 mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300/90">
            An unofficial fan-curated portal uniting character spotlights, community gathering
            details, and event registration in a dark cinematic experience.
          </p>

          <div className="animate-hero-4 mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('register')}
              className="group inline-flex items-center justify-center gap-3 rounded-md border border-[#84a993]/55 bg-gradient-to-r from-[#1c2b23] via-[#273d31] to-[#1a2820] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-[#b5d0bf] hover:from-[#24382d] hover:to-[#22342a] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>JOIN THE FAN EVENT</span>
              <ArrowRight className="h-4 w-4 text-[#a8c5b3] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <button
        type="button"
        onClick={() => scrollTo('characters')}
        aria-label="Scroll to Characters section"
        className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-400 hover:text-[#b4cbbd] transition-colors cursor-pointer"
      >
        <span>Explore</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#84a993]" />
      </button>
    </section>
  );
}
