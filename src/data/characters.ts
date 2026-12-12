import type { CharacterProfile } from '../types/portal';

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'doctor-doom',
    name: 'Doctor Doom',
    alias: 'Victor von Doom',
    image: '/images/char-doom.jpg',
    status: 'confirmed',
    statusLabel: 'Officially Announced',
    description:
      'Armored sovereign and master of both arcane arts and advanced science. Marvel Studios officially announced Robert Downey Jr. in the role.',
    fanNote:
      'Fan Portal Note: Plot motivations and comic-inspired multiversal arcs remain unconfirmed by the studio.',
    accentColor: 'crimson',
  },
  {
    id: 'doctor-strange',
    name: 'Doctor Strange',
    alias: 'Stephen Strange',
    image: '/images/char-strange.svg',
    status: 'speculative',
    statusLabel: 'Speculative / Fan Spotlight',
    description:
      'Master of the Mystic Arts who guards Earth against dimensional fractures and multiversal threats.',
    fanNote:
      'Speculative Content: Included as a fan-favorite character spotlight; official role in this film is not confirmed here.',
    accentColor: 'gold',
  },
  {
    id: 'thor',
    name: 'Thor',
    alias: 'God of Thunder',
    image: '/images/char-thor.jpg',
    status: 'confirmed',
    statusLabel: 'Officially Announced',
    description:
      'Asgardian warrior and veteran Avenger wielding cosmic storm power. Chris Hemsworth was confirmed in Marvel Studios’ ensemble reveal.',
    fanNote:
      'Fan Portal Note: Specific storyline details and battle alliances remain officially undisclosed.',
    accentColor: 'silver',
  },
  {
    id: 'captain-america',
    name: 'Captain America',
    alias: 'Sam Wilson',
    image: '/images/char-captain.svg',
    status: 'confirmed',
    statusLabel: 'Officially Announced',
    description:
      'Bearing the iconic shield and tactical wings, leading the next generation of heroes. Anthony Mackie was confirmed in the cast lineup.',
    fanNote:
      'Fan Portal Note: Team roster dynamics and mission objectives are fan speculation until official release.',
    accentColor: 'crimson',
  },
  {
    id: 'loki',
    name: 'Loki',
    alias: 'God of Stories',
    image: '/images/char-loki.jpg',
    status: 'speculative',
    statusLabel: 'Speculative / Fan Spotlight',
    description:
      'Keeper of the branching multiverse timelines, widely discussed by fans as a pivotal cosmic figure.',
    fanNote:
      'Speculative Content: Featured for fan lore discussion; official film appearance and plot involvement remain unverified.',
    accentColor: 'gold',
  },
];
