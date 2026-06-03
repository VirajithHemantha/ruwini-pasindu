'use client';

import { useState, useEffect } from 'react';
import IntroVideo from '@/components/sections/IntroVideo';
import HeroSection from '@/components/sections/HeroSection';
import WeddingInviteSection from '@/components/sections/WeddingInviteSection';
import CountdownSection from '@/components/sections/CountdownSection';
import VenueLocation from '@/components/sections/VenueLocation';
import BlessingsSection from '@/components/sections/BlessingsSection';
import RSVPSection from '@/components/sections/RSVPSection';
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
          <WeddingInviteSection />
          <CountdownSection />
          <VenueLocation />
          <BlessingsSection />
          <RSVPSection />
          <FooterSection />
        </>
      )}
    </div>
  );
}
