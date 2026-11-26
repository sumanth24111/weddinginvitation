import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Language, weddingData } from '../data/weddingData';
import { BrassWeddingLamp, OrnamentalDivider, TempleArchCrown } from './OrnamentalMotifs';

interface CurtainIntroProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isOpen: boolean;
  onOpen: () => void;
}

export const CurtainIntro: React.FC<CurtainIntroProps> = ({
  lang,
  onChangeLang,
  isOpen,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${32 + ((i * 19) % 36)}%`,
        top: `${16 + ((i * 23) % 68)}%`,
        size: 3 + (i % 4) * 1.5,
        delay: `${(i % 10) * 0.14}s`,
        dur: `${1.9 + (i % 5) * 0.35}s`,
        dx: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 6) * 10)}px`,
      })),
    []
  );

  if (isOpen) return null;

  const handleTriggerOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
  };

  return (
    <div
      onClick={handleTriggerOpen}
      className={`fixed inset-0 z-50 overflow-hidden select-none ${
        isOpening ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Curtain Entrance — Click anywhere to open"
    >
      {/* Top Royal Silk Valance / Pelmet */}
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={isOpening ? { y: '-110%', opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.9, ease: [0.65, 0, 0.2, 1] }}
        className="pointer-events-none absolute top-0 inset-x-0 z-30 h-12 sm:h-16"
        style={{
          background:
            'linear-gradient(180deg, #160104 0%, #4A0710 62%, #2B0308 100%)',
          borderBottom: '2px solid #D9B056',
          boxShadow: '0 16px 34px rgba(0, 0, 0, 0.7)',
        }}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-2.5 opacity-85"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #E5C77B 0px, #E5C77B 2px, transparent 2px, transparent 10px)',
          }}
        />
      </motion.div>

      {/* LEFT FULL-HEIGHT SILK CURTAIN PANEL */}
      <motion.div
        initial={{ x: '0%', skewX: 0, scaleX: 1 }}
        animate={
          isOpening
            ? {
                x: ['0%', '-10%', '-112%'],
                skewX: [0, -17, -10],
                scaleX: [1, 0.94, 0.78],
              }
            : { x: '0%', skewX: 0, scaleX: 1 }
        }
        transition={{
          duration: 2.6,
          times: [0, 0.42, 1],
          ease: [0.55, 0.04, 0.2, 1],
        }}
        style={{
          position: 'absolute',
          top: '-4%',
          bottom: '-4%',
          left: '-22vw',
          width: '72.5vw',
          transformOrigin: '100% 0%',
          boxShadow: '20px 0 55px rgba(0, 0, 0, 0.72), inset -22px 0 42px rgba(0, 0, 0, 0.45)',
        }}
        className="silk-curtain-left z-10 overflow-hidden"
      >
        <div className="silk-brocade-overlay absolute inset-0" />
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-24 sm:w-36"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(232, 42, 36, 0.28) 65%, rgba(255, 196, 120, 0.16) 100%)',
          }}
        />
        <div className="zari-hem-vertical absolute top-0 right-0 h-full w-2 sm:w-3" />
        <div className="absolute top-0 right-3.5 sm:right-5 h-full w-[1px] bg-[#E5C77B]/50" />
        <div className="absolute top-0 right-5 sm:right-7 h-full w-[1px] bg-[#E5C77B]/20" />
      </motion.div>

      {/* RIGHT FULL-HEIGHT SILK CURTAIN PANEL */}
      <motion.div
        initial={{ x: '0%', skewX: 0, scaleX: 1 }}
        animate={
          isOpening
            ? {
                x: ['0%', '10%', '112%'],
                skewX: [0, 17, 10],
                scaleX: [1, 0.94, 0.78],
              }
            : { x: '0%', skewX: 0, scaleX: 1 }
        }
        transition={{
          duration: 2.6,
          times: [0, 0.42, 1],
          ease: [0.55, 0.04, 0.2, 1],
        }}
        style={{
          position: 'absolute',
          top: '-4%',
          bottom: '-4%',
          right: '-22vw',
          width: '72.5vw',
          transformOrigin: '0% 0%',
          boxShadow: '-20px 0 55px rgba(0, 0, 0, 0.72), inset 22px 0 42px rgba(0, 0, 0, 0.45)',
        }}
        className="silk-curtain-right z-10 overflow-hidden"
      >
        <div className="silk-brocade-overlay absolute inset-0" />
        <div
          className="pointer-events-none absolute top-0 left-0 bottom-0 w-24 sm:w-36"
          style={{
            background:
              'linear-gradient(270deg, transparent 0%, rgba(232, 42, 36, 0.28) 65%, rgba(255, 196, 120, 0.16) 100%)',
          }}
        />
        <div className="zari-hem-vertical absolute top-0 left-0 h-full w-2 sm:w-3" />
        <div className="absolute top-0 left-3.5 sm:left-5 h-full w-[1px] bg-[#E5C77B]/50" />
        <div className="absolute top-0 left-5 sm:left-7 h-full w-[1px] bg-[#E5C77B]/20" />
      </motion.div>

      {/* Perimeter Gold Decorative Border Frame */}
      <div
        className={`pointer-events-none absolute inset-4 sm:inset-7 z-20 border border-[#DFC078]/35 transition-opacity duration-500 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-1.5 border border-[#DFC078]/20" />
      </div>

      {/* Top Control: Language Switch */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute top-5 left-5 sm:top-8 sm:left-9 z-40 inline-flex items-center bg-[#210207]/85 border border-[#DFC078]/45 p-0.5 transition-opacity duration-300 ${
          isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        role="group"
        aria-label="Choose invitation language"
      >
        <button
          type="button"
          onClick={() => onChangeLang('kn')}
          aria-pressed={lang === 'kn'}
          className={`px-3 py-1.5 text-xs font-kannada-sans font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            lang === 'kn'
              ? 'bg-[#DFC078] text-[#350710]'
              : 'text-[#F4E4BC] hover:text-white'
          }`}
        >
          ಕನ್ನಡ
        </button>
        <button
          type="button"
          onClick={() => onChangeLang('en')}
          aria-pressed={lang === 'en'}
          className={`px-3 py-1.5 text-xs font-display-en tracking-wider font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            lang === 'en'
              ? 'bg-[#DFC078] text-[#350710]'
              : 'text-[#F4E4BC] hover:text-white'
          }`}
        >
          English
        </button>
      </div>

      {/* Golden Particle Shimmer Burst during Curtain Opening */}
      {isOpening && (
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
          {particles.map((p) => (
            <span
              key={p.id}
              className="animate-gold-particle absolute rounded-full"
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  '--dur': p.dur,
                  '--dx': p.dx,
                  background:
                    'radial-gradient(circle, #FFF8DC 0%, #E5C068 55%, rgba(229,192,104,0) 100%)',
                  boxShadow: '0 0 10px rgba(245, 224, 160, 0.85)',
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Central Royal Mandap Medallion & Open Button */}
      <div
        className={`relative z-30 flex flex-col items-center justify-center min-h-full px-5 py-16 text-center transition-all duration-500 ease-out ${
          isOpening
            ? 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
            : 'opacity-100 scale-100 translate-y-0'
        }`}
      >
        <div
          className="relative max-w-xl w-full px-6 py-8 sm:px-10 sm:py-11 border border-[#DFC078]/50"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(72, 7, 16, 0.92) 0%, rgba(30, 3, 8, 0.95) 100%)',
            boxShadow:
              '0 28px 70px rgba(0, 0, 0, 0.72), inset 0 0 0 5px rgba(30, 3, 8, 0.8), inset 0 0 0 6px rgba(223, 192, 120, 0.3)',
          }}
        >
          <TempleArchCrown className="w-40 sm:w-48 h-9 mx-auto mb-2" light />

          <div className="flex justify-center mb-3">
            <BrassWeddingLamp className="w-12 h-18 sm:w-14 sm:h-20" />
          </div>

          <p
            className={`${
              lang === 'kn' ? 'font-kannada-serif text-[11px] sm:text-xs' : 'font-display-en text-[11px] sm:text-xs tracking-[0.18em] uppercase'
            } text-[#E5C77B]/95 mb-2`}
          >
            {lang === 'kn'
              ? weddingData.curtain.familyHeadingKn
              : weddingData.curtain.familyHeadingEn}
          </p>

          <h1
            className={`${
              lang === 'kn'
                ? 'font-kannada-serif text-4xl sm:text-5xl'
                : 'font-display-en text-3xl sm:text-5xl tracking-[0.1em]'
            } font-bold gold-shimmer-text py-1`}
          >
            {lang === 'kn' ? weddingData.curtain.titleKn : weddingData.curtain.titleEn}
          </h1>

          <p className="font-display-en text-xs sm:text-sm tracking-[0.26em] text-[#E5C77B] uppercase mt-1">
            {weddingData.monogram.initials} ·{' '}
            {lang === 'kn'
              ? weddingData.ceremonies.wedding.dateKn
              : weddingData.ceremonies.wedding.dateEn}
          </p>

          <OrnamentalDivider className="w-56 sm:w-72 mx-auto my-5" light />

          <p
            className={`${
              lang === 'kn'
                ? 'font-kannada-serif text-sm sm:text-base'
                : 'font-display-en text-sm sm:text-base tracking-[0.12em]'
            } text-[#FAF5EB]/95 mb-7 leading-relaxed`}
          >
            {lang === 'kn'
              ? weddingData.curtain.couplePreviewKn
              : weddingData.curtain.couplePreviewEn}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTriggerOpen();
            }}
            className="group relative inline-flex flex-col items-center justify-center px-8 py-4 sm:px-10 sm:py-4.5 min-h-[56px] cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E4BC]"
            style={{
              background:
                'linear-gradient(135deg, #B58126 0%, #E7C878 48%, #C69335 100%)',
              boxShadow:
                '0 12px 30px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 250, 230, 0.75)',
            }}
          >
            {lang === 'kn' ? (
              <>
                <span className="font-kannada-serif text-base sm:text-lg font-bold text-[#350710] leading-snug">
                  {weddingData.curtain.openButtonKn}
                </span>
                <span className="font-display-en text-[11px] sm:text-xs font-semibold tracking-[0.24em] text-[#4A0B16] mt-0.5">
                  {weddingData.curtain.openButtonEn}
                </span>
              </>
            ) : (
              <>
                <span className="font-display-en text-sm sm:text-base font-bold tracking-[0.22em] text-[#350710] leading-snug">
                  {weddingData.curtain.openButtonEn}
                </span>
                <span className="font-kannada-serif text-xs font-semibold text-[#4A0B16] mt-0.5">
                  {weddingData.curtain.openButtonKn}
                </span>
              </>
            )}
          </button>

          <p
            className={`${
              lang === 'kn' ? 'font-kannada-sans text-xs' : 'font-editorial-en italic text-xs sm:text-sm'
            } text-[#E5C77B]/80 mt-4`}
          >
            {lang === 'kn' ? weddingData.curtain.hintKn : weddingData.curtain.hintEn}
          </p>
        </div>
      </div>
    </div>
  );
};
