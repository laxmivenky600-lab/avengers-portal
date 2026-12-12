import { useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { CharactersSection } from './components/CharactersSection';
import { FanEventSection } from './components/FanEventSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LatestUpdatesSection } from './components/LatestUpdatesSection';
import { MovieInfoSection } from './components/MovieInfoSection';
import { Navbar } from './components/Navbar';
import type { FavouriteCharacterOption } from './types/portal';

export function App() {
  const [selectedCharacter, setSelectedCharacter] =
    useState<FavouriteCharacterOption | null>(null);

  const handleSelectCharacterForEvent = (character: FavouriteCharacterOption) => {
    setSelectedCharacter(character);
    const eventSection = document.getElementById('fan-event');
    if (eventSection) {
      eventSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CharactersSection onSelectCharacterForEvent={handleSelectCharacterForEvent} />
        <MovieInfoSection />
        <LatestUpdatesSection />
        <FanEventSection preselectedCharacter={selectedCharacter} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
