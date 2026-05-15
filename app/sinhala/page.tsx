'use client';

import { useState, useEffect } from 'react';
import IntroVideoSinhala from '@/components/sections/sinhala/IntroVideoSinhala';
import HeroSinhala from '@/components/sections/sinhala/HeroSinhala';
import StorySinhala from '@/components/sections/sinhala/StorySinhala';
import CeremonyDetails from '@/components/sections/CeremonyDetails';
import CountdownSinhala from '@/components/sections/sinhala/CountdownSinhala';
import VenueLocation from '@/components/sections/VenueLocation';
import BlessingsSinhala from '@/components/sections/sinhala/BlessingsSinhala';
import GallerySection from '@/components/sections/GallerySection';
import FooterSinhala from '@/components/sections/sinhala/FooterSinhala';
import MusicPlayer from '@/components/MusicPlayer';

export default function SinhalaPage() {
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
        <IntroVideoSinhala onComplete={() => setIsOpened(true)} />
      ) : (
        <>
          <HeroSinhala />
          <StorySinhala />
          <CeremonyDetails />
          <CountdownSinhala />
          <VenueLocation />
          <BlessingsSinhala />
          <GallerySection />
          <FooterSinhala />
        </>
      )}
    </div>
  );
}
