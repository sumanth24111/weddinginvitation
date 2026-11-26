import React from 'react';
import { Language, weddingData } from '../data/weddingData';

interface NavigationBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  lang,
  onChangeLang,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF5EB]/95 backdrop-blur-md border-b border-[#B8872B]/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#welcome"
          className={`${
            lang === 'kn'
              ? 'font-kannada-serif text-lg sm:text-xl'
              : 'font-display-en text-base sm:text-lg tracking-[0.12em]'
          } font-bold text-[#4A0B16] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B8872B]`}
        >
          {lang === 'kn' ? weddingData.monogram.titleKn : weddingData.monogram.titleEn}
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav
          aria-label="Invitation sections"
          className={`hidden md:flex items-center gap-7 text-sm ${
            lang === 'kn' ? 'font-kannada-sans' : 'font-editorial-en text-base tracking-wide'
          } font-medium text-[#5F4649]`}
        >
          <a
            href="#invitation"
            className="hover:text-[#4A0B16] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B8872B]"
          >
            {weddingData.nav.invitation[lang]}
          </a>
          <a
            href="#ceremonies"
            className="hover:text-[#4A0B16] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B8872B]"
          >
            {weddingData.nav.ceremonies[lang]}
          </a>
          <a
            href="#family"
            className="hover:text-[#4A0B16] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B8872B]"
          >
            {weddingData.nav.family[lang]}
          </a>
          <a
            href="#venues"
            className="hover:text-[#4A0B16] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B8872B]"
          >
            {weddingData.nav.venues[lang]}
          </a>
        </nav>

        {/* Zone 3: Kannada / English Language Switcher */}
        <div
          className="inline-flex items-center border border-[#B8872B]/50 bg-[#F3EAD9]/80 p-0.5 shrink-0"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => onChangeLang('kn')}
            aria-pressed={lang === 'kn'}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-kannada-sans font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              lang === 'kn'
                ? 'bg-[#4A0B16] text-[#F5E6C4]'
                : 'text-[#4A0B16] hover:bg-[#4A0B16]/8'
            }`}
          >
            ಕನ್ನಡ
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            aria-pressed={lang === 'en'}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-display-en tracking-wider font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              lang === 'en'
                ? 'bg-[#4A0B16] text-[#F5E6C4]'
                : 'text-[#4A0B16] hover:bg-[#4A0B16]/8'
            }`}
          >
            English
          </button>
        </div>
      </div>
    </header>
  );
};
