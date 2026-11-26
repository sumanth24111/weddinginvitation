import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, weddingData } from '../data/weddingData';
import {
  FiligreeCorner,
  MangalaKalasha,
  OrnamentalDivider,
  TempleArchCrown,
} from './OrnamentalMotifs';

interface HeroSectionProps {
  lang: Language;
  onOpenLightbox: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenLightbox }) => {
  const [imgError, setImgError] = useState(false);

  const deities = lang === 'kn' ? weddingData.invocations.deitiesKn : weddingData.invocations.deitiesEn;

  return (
    <section
      id="welcome"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6"
    >
      {/* Subtle Top Invocation Bar */}
      <div className="max-w-5xl mx-auto text-center mb-8 sm:mb-10">
        <div
          className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 ${
            lang === 'kn' ? 'font-kannada-serif text-xs sm:text-sm' : 'font-display-en text-[11px] sm:text-xs tracking-[0.14em]'
          } text-[#6E1622] font-medium`}
        >
          {deities.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>

      {/* Main Hero Editorial Composition */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Royal Invitation Names & Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-center flex flex-col items-center"
          >
            <MangalaKalasha className="w-14 h-16 sm:w-16 sm:h-18 mb-4" />

            {lang === 'kn' ? (
              <>
                <p className="font-kannada-serif text-sm sm:text-base text-[#6E1622] font-semibold tracking-wide">
                  {weddingData.familyHeader.line1Kn}
                </p>
                <p className="font-kannada-serif text-base sm:text-lg text-[#4A0B16] font-bold mt-0.5">
                  {weddingData.familyHeader.line2Kn}
                </p>
                <p className="font-editorial-en italic text-sm sm:text-base text-[#6B5154] mt-1">
                  {weddingData.familyHeader.line1En} {weddingData.familyHeader.line2En}
                </p>
              </>
            ) : (
              <>
                <p className="font-display-en text-xs sm:text-sm tracking-[0.2em] uppercase text-[#6E1622] font-semibold">
                  {weddingData.familyHeader.line1En}
                </p>
                <p className="font-display-en text-lg sm:text-xl tracking-[0.16em] uppercase text-[#4A0B16] font-bold mt-1">
                  {weddingData.familyHeader.line2En}
                </p>
                <p className="font-kannada-serif text-xs sm:text-sm text-[#6B5154] mt-1">
                  {weddingData.familyHeader.line1Kn} {weddingData.familyHeader.line2Kn}
                </p>
              </>
            )}

            <OrnamentalDivider className="w-64 sm:w-72 my-6" />

            {/* Bride Name */}
            <div className="space-y-1">
              <p
                className={`${
                  lang === 'kn' ? 'font-kannada-serif text-sm' : 'font-editorial-en italic text-base'
                } text-[#8B621F] font-medium`}
              >
                {lang === 'kn' ? weddingData.couple.bride.prefixKn : weddingData.couple.bride.prefixEn}
              </p>
              {lang === 'kn' ? (
                <>
                  <h1 className="font-kannada-serif text-3xl sm:text-4xl xl:text-[2.65rem] font-bold text-[#4A0B16] leading-tight text-balance">
                    {weddingData.couple.bride.nameKn}
                  </h1>
                  <p className="font-display-en text-sm sm:text-base tracking-[0.22em] text-[#7A5418] font-semibold pt-0.5">
                    {weddingData.couple.bride.nameEn}
                  </p>
                </>
              ) : (
                <>
                  <h1 className="font-display-en text-2xl sm:text-3xl xl:text-[2.35rem] tracking-[0.1em] font-bold text-[#4A0B16] leading-tight text-balance">
                    {weddingData.couple.bride.nameEn}
                  </h1>
                  <p className="font-kannada-serif text-sm sm:text-base text-[#7A5418] font-semibold pt-0.5">
                    {weddingData.couple.bride.fullKn}
                  </p>
                </>
              )}
            </div>

            {/* Traditional Connector */}
            <div className="my-4 sm:my-5 flex items-center justify-center gap-4 w-44">
              <span className="h-[1px] flex-1 bg-[#B8872B]/50" />
              <span
                className={`${
                  lang === 'kn'
                    ? 'font-kannada-serif text-base sm:text-lg font-semibold'
                    : 'font-editorial-en italic text-xl font-semibold'
                } text-[#6E1622]`}
              >
                {lang === 'kn' ? weddingData.couple.connectorKn : weddingData.couple.connectorEn}
              </span>
              <span className="h-[1px] flex-1 bg-[#B8872B]/50" />
            </div>

            {/* Groom Name */}
            <div className="space-y-1">
              <p
                className={`${
                  lang === 'kn' ? 'font-kannada-serif text-sm' : 'font-editorial-en italic text-base'
                } text-[#8B621F] font-medium`}
              >
                {lang === 'kn' ? weddingData.couple.groom.prefixKn : weddingData.couple.groom.prefixEn}
              </p>
              {lang === 'kn' ? (
                <>
                  <h2 className="font-kannada-serif text-3xl sm:text-4xl xl:text-[2.65rem] font-bold text-[#4A0B16] leading-tight text-balance">
                    {weddingData.couple.groom.nameKn}
                  </h2>
                  <p className="font-display-en text-sm sm:text-base tracking-[0.22em] text-[#7A5418] font-semibold pt-0.5">
                    {weddingData.couple.groom.nameEn}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display-en text-2xl sm:text-3xl xl:text-[2.35rem] tracking-[0.1em] font-bold text-[#4A0B16] leading-tight text-balance">
                    {weddingData.couple.groom.nameEn}
                  </h2>
                  <p className="font-kannada-serif text-sm sm:text-base text-[#7A5418] font-semibold pt-0.5">
                    {weddingData.couple.groom.fullKn}
                  </p>
                </>
              )}
            </div>

            <OrnamentalDivider className="w-64 sm:w-72 my-6" />

            {/* Clean Unboxed Key Dates Summary */}
            <div className="space-y-1.5 text-center">
              {lang === 'kn' ? (
                <>
                  <p className="font-kannada-serif text-sm sm:text-base font-semibold text-[#4A0B16]">
                    ವಿವಾಹ ದಿನಾಂಕ : {weddingData.ceremonies.wedding.dateKn}{' '}
                    {weddingData.ceremonies.wedding.dayKn}
                  </p>
                  <p className="font-kannada-sans text-xs sm:text-sm text-[#5F4649]">
                    {weddingData.ceremonies.wedding.timeKn} · ಕುರುಗೋಡು, ಬಳ್ಳಾರಿ ಜಿ||
                  </p>
                  <p className="font-kannada-sans text-xs sm:text-sm text-[#1E4E34] font-medium">
                    ಆರತಕ್ಷತೆ : {weddingData.ceremonies.reception.dateKn},{' '}
                    {weddingData.ceremonies.reception.dayKn} · {weddingData.ceremonies.reception.timeKn} · ಕಂಪ್ಲಿ
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display-en text-sm sm:text-base tracking-[0.12em] font-semibold text-[#4A0B16]">
                    Wedding: {weddingData.ceremonies.wedding.dayEn}, {weddingData.ceremonies.wedding.dateEn}
                  </p>
                  <p className="font-editorial-en text-base sm:text-lg text-[#5F4649]">
                    {weddingData.ceremonies.wedding.timeEn} (IST)
                    <span className="mx-2 text-[#B8872B]" aria-hidden="true">·</span>
                    Kurugodu, Ballari District
                  </p>
                  <p className="font-editorial-en text-sm sm:text-base text-[#1E4E34] font-semibold">
                    Reception: {weddingData.ceremonies.reception.dayEn}, {weddingData.ceremonies.reception.dateEn} ·{' '}
                    {weddingData.ceremonies.reception.timeEn} · Kampli
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Column: Actual Family Photograph in Royal Heirloom Gold Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="royal-card-frame bg-[#F3EAD9] p-4 sm:p-6">
              <FiligreeCorner position="tl" />
              <FiligreeCorner position="tr" />
              <FiligreeCorner position="bl" />
              <FiligreeCorner position="br" />

              <TempleArchCrown className="w-36 h-8 mx-auto mb-3" />

              <div className="relative bg-[#EAE0CE] p-2 sm:p-2.5 border border-[#B8872B]/55">
                {!imgError ? (
                  <button
                    type="button"
                    onClick={onOpenLightbox}
                    className="group relative block w-full overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#6E1622]"
                    aria-label="View full-size family portrait"
                  >
                    <img
                      src={weddingData.assets.familyPhoto}
                      alt="Kondanayakanahalli Matha family portrait in traditional South Indian attire"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-auto block object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-editorial-en tracking-wider uppercase bg-[#2A0910]/80 text-[#F5E6C4] border border-[#DFC078]/40 opacity-90 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3 h-3" />
                      <span>{lang === 'kn' ? 'ದೊಡ್ಡದಾಗಿ ನೋಡಿ' : 'View Portrait'}</span>
                    </span>
                  </button>
                ) : (
                  <div className="aspect-[3/2] flex flex-col items-center justify-center bg-[#E9DEC9] p-6 text-center">
                    <MangalaKalasha className="w-12 h-14 mb-2" />
                    <p className="font-kannada-serif text-sm text-[#4A0B16]">
                      {lang === 'kn' ? weddingData.familyHeader.line1Kn : weddingData.familyHeader.line1En}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 text-center px-2">
                <p
                  className={`${
                    lang === 'kn' ? 'font-kannada-serif text-sm' : 'font-display-en text-xs tracking-[0.16em] uppercase'
                  } font-semibold text-[#4A0B16]`}
                >
                  {lang === 'kn'
                    ? weddingData.familyHeader.line1Kn
                    : weddingData.familyHeader.line1En}
                </p>
                <p
                  className={`${
                    lang === 'kn' ? 'font-kannada-sans text-xs' : 'font-editorial-en italic text-sm'
                  } text-[#5F4649] mt-1`}
                >
                  {lang === 'kn'
                    ? weddingData.familyHeader.portraitCaptionKn
                    : weddingData.familyHeader.portraitCaptionEn}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
