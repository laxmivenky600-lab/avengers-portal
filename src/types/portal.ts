export type CharacterStatus = 'confirmed' | 'speculative';

export interface CharacterProfile {
  id: string;
  name: string;
  alias: string;
  image: string;
  status: CharacterStatus;
  statusLabel: string;
  description: string;
  fanNote: string;
  accentColor: 'crimson' | 'gold' | 'silver';
}

export interface MovieInfoCardItem {
  id: string;
  label: string;
  value: string;
  subtext?: string;
  source?: string;
  badge?: string;
  iconName: 'film' | 'layers' | 'globe' | 'calendar' | 'clapperboard' | 'shield';
}

export interface UpdateArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  isSample: boolean;
  image: string;
  shortDescription: string;
  fullContent: string[];
  sourceNote: string;
}

export type FavouriteCharacterOption =
  | 'Doctor Doom'
  | 'Doctor Strange'
  | 'Thor'
  | 'Captain America'
  | 'Loki'
  | 'Other';

export type EventPreferenceOption = 'Online' | 'Offline';

export interface FanRegistrationPayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  favouriteCharacter: FavouriteCharacterOption;
  eventPreference: EventPreferenceOption;
  reasonToJoin: string;
  agreedToParticipate: boolean;
  date: string;
  submittedAt: string;
  sourcePortal: 'avengers-doomsday-fan-portal';
}
