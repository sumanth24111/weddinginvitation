import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CeremonySection } from './components/CeremonySection';
import { CountdownSection } from './components/CountdownSection';
import { CurtainIntro } from './components/CurtainIntro';
import { FamilyBlessingsSection } from './components/FamilyBlessingsSection';
import { FloatingPetals } from './components/FloatingPetals';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { InvitationCardSection } from './components/InvitationCardSection';
import { NavigationBar } from './components/NavigationBar';
import { VenueDirectionsSection } from './components/VenueDirectionsSection';
import { Language, weddingData } from './data/weddingData';

const LANG_STORAGE_KEY = 'wedding_invitation_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'kn') return saved;
    } catch {
      // ignore storage errors
    }
    return 'kn';
  });

  const [curtainDismissed, setCurtainDismissed] = useState(false);
  const [curtainKey, setCurtainKey] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleChangeLang = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // ignore storage errors
    }
  };

  // Sync HTML lang attribute for screen readers and typography shaping
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Lock body scrolling while curtain overlay is closed or portrait lightbox is open
  useEffect(() => {
    const shouldLock = !curtainDismissed || lightboxOpen;
    document.body.style.overflow = shouldLock ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtainDismissed, lightboxOpen]);

  // Allow Escape key to close portrait lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  const handleOpenCurtain = () => {
    setIsRevealing(true);
    window.setTimeout(() => {
      setCurtainDismissed(true);
    }, 2650);
  };

  const handleReplayCurtain = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsRevealing(false);
    setCurtainKey((prev) => prev + 1);
    setCurtainDismissed(false);
  };

  return (
    <div className="min-h-screen paper-grain text-[#2A1518] relative">
      {/* Cinematic Royal Silk Curtain Entrance */}
      <CurtainIntro
        key={curtainKey}
        lang={lang}
        onChangeLang={handleChangeLang}
        isOpen={curtainDismissed}
        onOpen={handleOpenCurtain}
      />

      {/* Subtle Floating Petals after Curtain Opens */}
      <FloatingPetals active={curtainDismissed} />

      {/* Main Wedding Invitation Content */}
      <div
        className="transition-all duration-1000 ease-out"
        style={{
          transform: isRevealing || curtainDismissed ? 'scale(1)' : 'scale(0.975)',
          opacity: isRevealing || curtainDismissed ? 1 : 0.35,
        }}
      >
        <NavigationBar lang={lang} onChangeLang={handleChangeLang} />

        <main>
          <HeroSection lang={lang} onOpenLightbox={() => setLightboxOpen(true)} />
          <InvitationCardSection lang={lang} />
          <CeremonySection lang={lang} />
          <CountdownSection lang={lang} />
          <FamilyBlessingsSection lang={lang} onOpenLightbox={() => setLightboxOpen(true)} />
          <VenueDirectionsSection lang={lang} />
        </main>

        <FooterSection lang={lang} onReplayCurtain={handleReplayCurtain} />
      </div>

      {/* Full-Resolution Family Portrait Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F0409]/92 p-4 sm:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Full size family photograph"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#FAF5EB] p-3 sm:p-5 border border-[#DFC078]/60"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-size portrait"
              className="absolute -top-4 -right-4 sm:top-3 sm:right-3 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#4A0B16] text-[#F5E6C4] border border-[#DFC078]/60 hover:bg-[#6E1622] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={weddingData.assets.familyPhoto}
              alt="Kondanayakanahalli Matha family photograph"
              referrerPolicy="no-referrer"
              className="w-full max-h-[80vh] object-contain block mx-auto"
            />
            <p
              className={`text-center ${
                lang === 'kn' ? 'font-kannada-serif text-sm' : 'font-editorial-en text-base'
              } text-[#4A0B16] font-semibold mt-3`}
            >
              {lang === 'kn'
                ? `${weddingData.familyHeader.line1Kn} — ${weddingData.hosts.addressKn}`
                : `${weddingData.familyHeader.line1En} — ${weddingData.hosts.addressEn}`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
