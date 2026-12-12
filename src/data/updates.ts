import type { UpdateArticle } from '../types/portal';

/**
 * Easy-to-maintain sample updates list.
 * Replace entries here with verified announcements and authentic URLs later,
 * and toggle `isSample: false` once populated with real coverage.
 */
export const LATEST_UPDATES: UpdateArticle[] = [
  {
    id: 'sample-update-1',
    title: 'Fan Portal Launch: Countdown & Community Hub',
    date: 'Sample Entry · Dec 2026',
    category: 'Portal Announcement',
    isSample: true,
    image: '/images/update-portal.jpg',
    shortDescription:
      'Placeholder update introducing our unofficial fan hub, verified release tracker, and upcoming community watch-along preparations.',
    fullContent: [
      'This is a clearly labeled sample update entry created to demonstrate the Latest Updates layout for the Avengers: Doomsday Fan Portal.',
      'When you are ready to publish real community announcements or verified Marvel Studios news links, simply edit the array in src/data/updates.ts and replace the placeholder copy with sourced information.',
      'No fabricated press releases or unverified plot leaks are published on this portal.',
    ],
    sourceNote: 'Sample Placeholder Content — Replace with verified news when available.',
  },
  {
    id: 'sample-update-2',
    title: 'Community Fan Event: Online & In-Person Meetups',
    date: 'Sample Entry · Community',
    category: 'Fan Event',
    isSample: true,
    image: '/images/update-event.jpg',
    shortDescription:
      'Placeholder details for our fan celebration—featuring trivia sessions, costume showcases, and group countdown discussions.',
    fullContent: [
      'This sample update outlines how your fan community event announcements can be presented right above the registration section.',
      'Fans can select either Online (livestream watch party and digital trivia) or Offline (local fan meetup) when registering through the Fan Event form below.',
      'Once your venue or livestream schedule is finalized, update this card directly in src/data/updates.ts.',
    ],
    sourceNote: 'Sample Placeholder Content — Community event format subject to organizer schedule.',
  },
  {
    id: 'sample-update-3',
    title: 'Multiverse Lore Roundtable & Fan Art Showcase',
    date: 'Sample Entry · Editorial',
    category: 'Fan Spotlight',
    isSample: true,
    image: '/images/update-artwork.svg',
    shortDescription:
      'Placeholder feature highlighting comic-book inspirations behind Victor von Doom and classic Avengers crossover runs.',
    fullContent: [
      'This sample article demonstrates how speculative comic-book comparisons and fan-created artwork features can live alongside verified movie facts.',
      'Keeping speculative lore clearly separated from official studio announcements ensures visitors always know what is confirmed versus fan discussion.',
      'Swap in your own curated essays, podcast links, or verified trailer breakdowns at any time.',
    ],
    sourceNote: 'Sample Placeholder Content — Fan-created editorial spotlight.',
  },
];
