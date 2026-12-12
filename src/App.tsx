import { useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { CharactersSection } from './components/CharactersSection';
import {
  EventDetailsSection,
  type EventLocationCity,
} from './components/EventDetailsSection';
import { FanEventSection } from './components/FanEventSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import type { FavouriteCharacterOption } from './types/portal';

export function App() {
  const [selectedCharacter, setSelectedCharacter] =
    useState<FavouriteCharacterOption | null>(null);
  const [selectedLocation, setSelectedLocation] =
    useState<EventLocationCity | null>(null);

  const scrollToRegister = () => {
    const registerSection = document.getElementById('register');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCharacterForEvent = (character: FavouriteCharacterOption) => {
    setSelectedCharacter(character);
    scrollToRegister();
  };

  const handleSelectLocationForEvent = (city: EventLocationCity) => {
    setSelectedLocation(city);
    scrollToRegister();
  };

  return (
    <div className="min-h-screen bg-[#050706] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CharactersSection onSelectCharacterForEvent={handleSelectCharacterForEvent} />
        <EventDetailsSection onSelectLocationForEvent={handleSelectLocationForEvent} />
        <FanEventSection
          preselectedCharacter={selectedCharacter}
          preselectedLocation={selectedLocation}
        />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
