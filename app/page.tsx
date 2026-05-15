'use client';

import { useState, useEffect } from 'react';
import IntroVideo from '@/components/sections/IntroVideo';
import HeroSection from '@/components/sections/HeroSection';
import StorySection from '@/components/sections/StorySection';
import CeremonyDetails from '@/components/sections/CeremonyDetails';
import CountdownSection from '@/components/sections/CountdownSection';
import VenueLocation from '@/components/sections/VenueLocation';
import BlessingsSection from '@/components/sections/BlessingsSection';
import GallerySection from '@/components/sections/GallerySection';
import FooterSection from '@/components/sections/FooterSection';
import MusicPlayer from '@/components/MusicPlayer';

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('scroll-smooth');
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden bg-background">
      {/* Persistent floating music player */}
      <MusicPlayer isEnabled={isOpened} />

      {!isOpened ? (
        <IntroVideo onComplete={() => setIsOpened(true)} />
      ) : (
        <>
          <HeroSection />
          <StorySection />
          <CeremonyDetails />
          <CountdownSection />
          <VenueLocation />
          <BlessingsSection />
          <GallerySection />
          <FooterSection />
        </>
      )}
    </div>
  );
}
