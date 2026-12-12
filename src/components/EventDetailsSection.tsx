import {
  ArrowRight,
  Calendar,
  Clock,
  Info,
  MapPin,
  Ticket,
  Users,
} from 'lucide-react';
import { Reveal } from './Reveal';

export type EventLocationCity = 'Hyderabad' | 'Bengaluru' | 'Guntur' | 'Vijayawada';

interface EventLocationCard {
  city: EventLocationCity;
  region: string;
  image: string;
  tagline: string;
  venueNote: string;
}

const EVENT_LOCATIONS: EventLocationCard[] = [
  {
    city: 'Hyderabad',
    region: 'Telangana',
    image: '/images/city-hyderabad.jpg',
    tagline: 'Flagship city meetup hub & evening fan gathering.',
    venueNote: 'Venue & Timing TBA · Editable',
  },
  {
    city: 'Bengaluru',
    region: 'Karnataka',
    image: '/images/city-bengaluru.jpg',
    tagline: 'Community screening & multiverse lore meetup.',
    venueNote: 'Venue & Timing TBA · Editable',
  },
  {
    city: 'Guntur',
    region: 'Andhra Pradesh',
    image: '/images/city-guntur.jpg',
    tagline: 'Regional fan assembly, trivia & countdown session.',
    venueNote: 'Venue & Timing TBA · Editable',
  },
  {
    city: 'Vijayawada',
    region: 'Andhra Pradesh',
    image: '/images/city-vijayawada.jpg',
    tagline: 'Coastal fan gathering & interactive community meetup.',
    venueNote: 'Venue & Timing TBA · Editable',
  },
];

interface EventDetailCard {
  id: string;
  label: string;
  value: string;
  detail: string;
  badge?: string;
  icon: 'calendar' | 'clock' | 'venue' | 'participation';
}

/**
 * Editable placeholder event details.
 * Update these values once your community event schedule & venue are finalized.
 */
const EVENT_OVERVIEW = {
  title: 'Avengers: Doomsday – Community Fan Gathering',
  description:
    'An unofficial, community-organized celebration bringing fans together ahead of release—featuring multiverse trivia, character showcases, and synchronized watch-along discussions.',
  placeholderNotice:
    'Editable Placeholder Schedule: Dates, timings, and venue addresses below are placeholders until finalized by organizers.',
};

const EVENT_DETAIL_CARDS: EventDetailCard[] = [
  {
    id: 'date',
    label: 'Event Date',
    value: 'TBA — Placeholder Date',
    detail: 'Exact date will be updated here and confirmed to registered participants.',
    badge: 'Editable Placeholder',
    icon: 'calendar',
  },
  {
    id: 'time',
    label: 'Event Time',
    value: 'TBA — Placeholder Timing',
    detail: 'Session timings and check-in windows will be shared prior to the gathering.',
    badge: 'Editable Placeholder',
    icon: 'clock',
  },
  {
    id: 'venue',
    label: 'Venue & Online Access',
    value: 'Hybrid: Online or City Meetup',
    detail:
      'Choose Hyderabad, Bengaluru, Guntur, or Vijayawada for city meetups, or join remotely via our Online session.',
    icon: 'venue',
  },
  {
    id: 'participation',
    label: 'Participation Info',
    value: 'Free Fan Registration · Open to All',
    detail:
      'Select your preferred city and attendance mode in the registration form below to receive event updates.',
    icon: 'participation',
  },
];

function renderDetailIcon(icon: EventDetailCard['icon']) {
  const cls = 'h-5 w-5 text-[#9cb8a6]';
  switch (icon) {
    case 'calendar':
      return <Calendar className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'venue':
      return <MapPin className={cls} />;
    case 'participation':
      return <Users className={cls} />;
  }
}

interface EventDetailsSectionProps {
  onSelectLocationForEvent: (city: EventLocationCity) => void;
}

export function EventDetailsSection({
  onSelectLocationForEvent,
}: EventDetailsSectionProps) {
  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="event-details"
      className="relative py-24 sm:py-28 bg-[#060807] overflow-hidden"
    >
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-96 bg-[#243b2e]/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#8cad99]">
                <Ticket className="h-3.5 w-3.5" />
                Fan Gathering Schedule
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.06em] text-white">
                EVENT DETAILS
              </h2>
            </div>

            <div className="inline-flex items-start gap-2.5 rounded-lg border border-[#7ca38b]/25 bg-[#0e1411]/90 px-4 py-3 text-xs text-slate-300 max-w-md">
              <Info className="h-4 w-4 text-[#9cb8a6] shrink-0 mt-0.5" />
              <span>{EVENT_OVERVIEW.placeholderNotice}</span>
            </div>
          </div>
        </Reveal>

        <div className="divider-metallic my-12" />

        {/* Featured Event Title & Description Card */}
        <Reveal>
          <div className="mb-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#111714] via-[#0b0f0d] to-[#070908] p-6 sm:p-8 shadow-[0_16px_44px_rgba(0,0,0,0.55)]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-3xl">
                <span className="inline-block rounded border border-[#7ca38b]/35 bg-[#15201a] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b4cbbd]">
                  Community Event Overview
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                  {EVENT_OVERVIEW.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300/90">
                  {EVENT_OVERVIEW.description}
                </p>
              </div>

              <button
                type="button"
                onClick={scrollToRegister}
                className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-md border border-[#84a993]/50 bg-[#1a2820] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#b5d0bf] hover:bg-[#22342a] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Reserve Your Spot</span>
                <ArrowRight className="h-4 w-4 text-[#a8c5b3] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* 4 Key Detail Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENT_DETAIL_CARDS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 65}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-b from-[#101513] to-[#080a09] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#7ca38b]/45 hover:-translate-y-1">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7ca38b]/30 bg-[#141d18]">
                      {renderDetailIcon(item.icon)}
                    </div>
                    {item.badge && (
                      <span className="rounded border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    {item.label}
                  </p>
                  <h4 className="mt-1.5 font-heading text-lg sm:text-xl font-semibold tracking-wide text-white">
                    {item.value}
                  </h4>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300/80">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Event Locations Showcase */}
        <Reveal>
          <div className="mt-16 mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#8cad99]">
                <MapPin className="h-3.5 w-3.5" />
                Host Cities
              </span>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-[0.05em] text-white">
                EVENT LOCATIONS
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Select a city below to pre-fill your Event Location in the registration form. Exact
              venue addresses remain editable until announced.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENT_LOCATIONS.map((loc, idx) => (
            <Reveal key={loc.city} delayMs={idx * 75}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#111614] to-[#080a09] shadow-[0_14px_36px_rgba(0,0,0,0.55)] transition-all duration-400 hover:-translate-y-1.5 hover:border-[#7ca38b]/55 hover:shadow-[0_20px_46px_rgba(0,0,0,0.8)]">
                {/* City Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060807]">
                  <img
                    src={loc.image}
                    alt={`${loc.city} landmark view`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.08] saturate-[0.72] transition-all duration-700 ease-out group-hover:scale-106 group-hover:brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b0a] via-[#080b0a]/30 to-black/25" />

                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded border border-white/15 bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-200 backdrop-blur-md">
                      {loc.region}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h4 className="font-display text-2xl font-bold tracking-wide text-white">
                      {loc.city}
                    </h4>
                  </div>
                </div>

                {/* Location Card Content */}
                <div className="flex flex-1 flex-col justify-between p-4 pt-3">
                  <div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300/85">
                      {loc.tagline}
                    </p>
                    <p className="mt-3 rounded border border-white/8 bg-white/[0.025] px-2.5 py-1.5 text-[11px] font-medium text-[#9cb8a6]">
                      {loc.venueNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectLocationForEvent(loc.city)}
                    className="mt-4 inline-flex w-full items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200 transition-colors duration-200 group-hover:border-[#7ca38b]/45 group-hover:bg-[#17231c] group-hover:text-white cursor-pointer"
                  >
                    <span>Register in {loc.city}</span>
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
