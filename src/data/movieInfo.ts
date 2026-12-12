import type { MovieInfoCardItem } from '../types/portal';

export const MOVIE_INFO_CARDS: MovieInfoCardItem[] = [
  {
    id: 'title',
    label: 'Movie Title',
    value: 'Avengers: Doomsday',
    subtext: 'Fifth mainline Avengers motion picture',
    badge: 'Official Title',
    iconName: 'film',
  },
  {
    id: 'category',
    label: 'Movie Category',
    value: 'Superhero / Action / Science Fiction',
    subtext: 'Ensemble multiversal event cinema',
    iconName: 'layers',
  },
  {
    id: 'universe',
    label: 'Universe',
    value: 'Marvel Cinematic Universe',
    subtext: 'Multiverse Saga — Crossover Chapter',
    iconName: 'globe',
  },
  {
    id: 'release',
    label: 'Release Information',
    value: 'December 18, 2026 (United States)',
    subtext:
      'Select international territories including India scheduled for December 17, 2026. Dates are subject to change by the distributor.',
    source: 'Source: Marvel Studios Official Release Schedule',
    badge: 'Subject to Change',
    iconName: 'calendar',
  },
  {
    id: 'direction',
    label: 'Direction & Confirmed Ensemble',
    value: 'Directed by Anthony & Joe Russo',
    subtext:
      'Marvel Studios unveiled a multi-franchise ensemble including Robert Downey Jr. as Victor von Doom, alongside Avengers, Fantastic Four, and X-Men cast members.',
    source: 'Source: Marvel.com Cast Rollout',
    iconName: 'clapperboard',
  },
  {
    id: 'overview',
    label: 'Portal Overview',
    value: 'Verified Facts Without Spoilers',
    subtext:
      'While official plot details remain closely guarded, Avengers: Doomsday unites major MCU teams to confront Victor von Doom. Any character theories elsewhere on this site are clearly marked as fan speculation.',
    badge: 'Unofficial Guide',
    iconName: 'shield',
  },
];
