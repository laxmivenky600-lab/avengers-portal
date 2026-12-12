import type { FavouriteCharacterOption } from '../types/portal';

export type CharacterGroup = 'Doctor Doom' | 'Avengers' | 'Fantastic Four' | 'Multiverse';

export interface CharacterShowcaseItem {
  id: string;
  name: string;
  subtitle: string;
  group: CharacterGroup;
  statusLabel: string;
  isConfirmed: boolean;
  image: string;
  imagePosition?: string;
  description: string;
  registerOption: FavouriteCharacterOption;
}

export const CHARACTER_GROUPS: Array<'All' | CharacterGroup> = [
  'All',
  'Doctor Doom',
  'Avengers',
  'Fantastic Four',
  'Multiverse',
];

export const CHARACTERS: CharacterShowcaseItem[] = [
  {
    id: 'doctor-doom',
    name: 'Doctor Doom',
    subtitle: 'Victor von Doom',
    group: 'Doctor Doom',
    statusLabel: 'Confirmed Cast · Robert Downey Jr.',
    isConfirmed: true,
    image: '/images/char-doom.jpg',
    imagePosition: 'object-top',
    description:
      'Armored sovereign and master of science and sorcery. Officially announced by Marvel Studios as the central adversary.',
    registerOption: 'Doctor Doom',
  },
  {
    id: 'captain-america',
    name: 'Captain America',
    subtitle: 'Sam Wilson · Avengers',
    group: 'Avengers',
    statusLabel: 'Confirmed Cast · Anthony Mackie',
    isConfirmed: true,
    image: '/images/char-captain.jpg',
    imagePosition: 'object-top',
    description:
      'Sentinel bearing the shield and tactical wings, officially confirmed among the Avengers ensemble.',
    registerOption: 'Captain America',
  },
  {
    id: 'thor',
    name: 'Thor',
    subtitle: 'God of Thunder · Avengers',
    group: 'Avengers',
    statusLabel: 'Confirmed Cast · Chris Hemsworth',
    isConfirmed: true,
    image: '/images/char-thor.jpg',
    imagePosition: 'object-top',
    description:
      'Veteran Asgardian warrior wielding storm power, confirmed to return in Marvel Studios’ ensemble reveal.',
    registerOption: 'Thor',
  },
  {
    id: 'reed-richards',
    name: 'Reed Richards',
    subtitle: 'Mister Fantastic · Fantastic Four',
    group: 'Fantastic Four',
    statusLabel: 'Confirmed Cast · Pedro Pascal',
    isConfirmed: true,
    image: '/images/char-reed.jpg',
    imagePosition: 'object-top',
    description:
      'Brilliant scientific visionary and leader of the Fantastic Four, confirmed in the official cast rollout.',
    registerOption: 'Other',
  },
  {
    id: 'sue-storm',
    name: 'Sue Storm',
    subtitle: 'Invisible Woman · Fantastic Four',
    group: 'Fantastic Four',
    statusLabel: 'Confirmed Cast · Vanessa Kirby',
    isConfirmed: true,
    image: '/images/char-sue.jpg',
    imagePosition: 'object-top',
    description:
      'Strategic heart of the Fantastic Four wielding force fields and invisibility, confirmed in the cast lineup.',
    registerOption: 'Other',
  },
  {
    id: 'johnny-storm',
    name: 'Johnny Storm',
    subtitle: 'Human Torch · Fantastic Four',
    group: 'Fantastic Four',
    statusLabel: 'Confirmed Cast · Joseph Quinn',
    isConfirmed: true,
    image: '/images/char-johnny.jpg',
    imagePosition: 'object-top',
    description:
      'High-flying pyrokinetic member of the Fantastic Four, confirmed alongside the ensemble cast.',
    registerOption: 'Other',
  },
  {
    id: 'doctor-strange',
    name: 'Doctor Strange',
    subtitle: 'Master of the Mystic Arts',
    group: 'Multiverse',
    statusLabel: 'Fan Spotlight · Unconfirmed Role',
    isConfirmed: false,
    image: '/images/char-strange.jpg',
    imagePosition: 'object-top',
    description:
      'Guardian of Earth against dimensional fractures. Featured here as a fan spotlight; involvement remains unconfirmed.',
    registerOption: 'Doctor Strange',
  },
  {
    id: 'loki',
    name: 'Loki',
    subtitle: 'God of Stories',
    group: 'Multiverse',
    statusLabel: 'Fan Spotlight · Unconfirmed Role',
    isConfirmed: false,
    image: '/images/char-loki.jpg',
    imagePosition: 'object-top',
    description:
      'Keeper of branching timelines across the multiverse. Highlighted for fan discussion without confirmed casting.',
    registerOption: 'Loki',
  },
];
