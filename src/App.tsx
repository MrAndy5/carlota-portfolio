import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CyanotypesSection } from './components/CyanotypesSection';
import { FooterConnect } from './components/FooterConnect';
import { Hero } from './components/Hero';
import { IllustrationSection } from './components/IllustrationSection';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { PrintsSection } from './components/PrintsSection';
import { WipSection } from './components/WipSection';
import type { ArtworkItem } from './data/portfolio';

export function App() {
  const [lightboxItems, setLightboxItems] = useState<ArtworkItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenLightbox = useCallback(
    (items: ArtworkItem[], index: number) => {
      setLightboxItems(items);
      setLightboxIndex(index);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#161212] text-[#F5F5F0]">
        {/* Subtle tactile paper grain overlay */}
        <div className="paper-grain" aria-hidden="true" />

        <Navbar />

        <main>
          <Hero />
          <AboutSection />
          <IllustrationSection onOpenLightbox={handleOpenLightbox} />
          <PrintsSection onOpenLightbox={handleOpenLightbox} />
          <CyanotypesSection onOpenLightbox={handleOpenLightbox} />
          <WipSection onOpenLightbox={handleOpenLightbox} />
        </main>

        <FooterConnect />

        <Lightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onSelectIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
