import React from 'react';
import { Calendar, CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import {
  downloadIcsFile,
  getGoogleDirectionsUrl,
  Language,
  weddingData,
} from '../data/weddingData';
import {
  BrassWeddingLamp,
  FiligreeCorner,
  MangalaKalasha,
  OrnamentalDivider,
} from './OrnamentalMotifs';

interface CeremonySectionProps {
  lang: Language;
}

export const CeremonySection: React.FC<CeremonySectionProps> = ({ lang }) => {
  const isKn = lang === 'kn';
  const { wedding, reception } = weddingData.ceremonies;

  return (
    <section id="ceremonies" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display-en text-xs tracking-[0.26em] uppercase text-[#8A611C] font-semibold">
            {isKn ? 'ಮಂಗಳ ಕಾರ್ಯಕ್ರಮಗಳು' : 'Auspicious Celebrations'}
          </p>
          <h2
            className={`${
              isKn
                ? 'font-kannada-serif text-2xl sm:text-4xl'
                : 'font-display-en text-2xl sm:text-4xl tracking-[0.06em]'
            } font-bold text-[#4A0B16] mt-1.5 text-balance`}
          >
            {isKn ? weddingData.ceremonies.sectionTitleKn : weddingData.ceremonies.sectionTitleEn}
          </h2>
          <p
            className={`${
              isKn ? 'font-kannada-sans text-sm sm:text-base' : 'font-editorial-en italic text-base sm:text-lg'
            } text-[#5F4649] mt-2`}
          >
            {isKn
              ? weddingData.ceremonies.sectionSubtitleKn
              : weddingData.ceremonies.sectionSubtitleEn}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* SECTION 3: WEDDING CEREMONY */}
          <motion.article
            id="wedding-details"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between p-7 sm:p-10 text-[#FAF5EB] border border-[#DFC078]/50"
            style={{
              background:
                'linear-gradient(160deg, #5A101E 0%, #440914 60%, #32060E 100%)',
              boxShadow: '0 20px 50px -20px rgba(74, 11, 22, 0.45)',
            }}
          >
            <div className="silk-brocade-overlay absolute inset-0 pointer-events-none opacity-65" />
            <FiligreeCorner position="tl" light />
            <FiligreeCorner position="tr" light />
            <FiligreeCorner position="bl" light />
            <FiligreeCorner position="br" light />

            <div className="relative z-10">
              <div className="flex flex-col items-center text-center">
                <BrassWeddingLamp className="w-11 h-16 mb-3" />
                <p
                  className={`${
                    isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-display-en text-[11px] tracking-[0.22em] uppercase'
                  } text-[#E5C77B] font-medium`}
                >
                  {isKn ? wedding.subtitleKn : wedding.subtitleEn}
                </p>
                <h3
                  className={`${
                    isKn
                      ? 'font-kannada-serif text-2xl sm:text-3xl'
                      : 'font-display-en text-2xl sm:text-3xl tracking-[0.08em]'
                  } font-bold text-[#FAF5EB] mt-1`}
                >
                  {isKn ? wedding.titleKn : wedding.titleEn}
                </h3>
                <p className="font-kannada-serif text-xs text-[#E5C77B]/85 mt-1">
                  {isKn ? wedding.titleEn : wedding.titleKn}
                </p>
              </div>

              <OrnamentalDivider className="w-56 mx-auto my-6" light />

              <dl className="space-y-5 text-left max-w-md mx-auto">
                <div className="flex items-start gap-4">
                  <Calendar className="w-5 h-5 text-[#E5C77B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-display-en text-[11px] tracking-[0.2em] uppercase text-[#E5C77B]/85">
                      {isKn ? 'ದಿನಾಂಕ · Date' : 'Date'}
                    </dt>
                    {isKn ? (
                      <>
                        <dd className="font-kannada-serif text-lg sm:text-xl font-bold text-[#FAF5EB] tabular-nums mt-0.5">
                          {wedding.dateKn}, {wedding.dayKn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#F5E6C4]/90">
                          {wedding.dayEn}, {wedding.dateEn}
                        </dd>
                      </>
                    ) : (
                      <>
                        <dd className="font-display-en text-lg sm:text-xl font-semibold text-[#FAF5EB] tabular-nums mt-0.5">
                          {wedding.dateEn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#F5E6C4]/90">
                          {wedding.dayEn}
                        </dd>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-[#DFC078]/20">
                  <Clock className="w-5 h-5 text-[#E5C77B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-display-en text-[11px] tracking-[0.2em] uppercase text-[#E5C77B]/85">
                      {isKn ? 'ಶುಭ ಮುಹೂರ್ತ · Muhurtha' : 'Auspicious Muhurtha'}
                    </dt>
                    {isKn ? (
                      <>
                        <dd className="font-kannada-serif text-lg font-bold text-[#FAF5EB] tabular-nums mt-0.5">
                          {wedding.timeKn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#F5E6C4]/90 tabular-nums">
                          {wedding.timeEn} (IST)
                        </dd>
                        {wedding.muhurthaNoteKn && (
                          <dd className="font-kannada-sans text-xs text-[#E5C77B]/90 mt-1">
                            {wedding.muhurthaNoteKn}
                          </dd>
                        )}
                      </>
                    ) : (
                      <>
                        <dd className="font-display-en text-lg font-semibold text-[#FAF5EB] tabular-nums mt-0.5">
                          {wedding.timeEn} (IST)
                        </dd>
                        {wedding.muhurthaNoteEn && (
                          <dd className="font-editorial-en italic text-sm text-[#E5C77B]/90 mt-1">
                            {wedding.muhurthaNoteEn}
                          </dd>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-[#DFC078]/20">
                  <MapPin className="w-5 h-5 text-[#E5C77B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-display-en text-[11px] tracking-[0.2em] uppercase text-[#E5C77B]/85">
                      {isKn ? 'ವಿವಾಹ ಸ್ಥಳ · Venue' : 'Wedding Venue'}
                    </dt>
                    {isKn ? (
                      <>
                        <dd className="font-kannada-serif text-base sm:text-lg font-bold text-[#FAF5EB] mt-0.5 leading-snug">
                          {wedding.venueNameKn}
                        </dd>
                        <dd className="font-kannada-serif text-sm text-[#F5E6C4] mt-0.5">
                          {wedding.venueAddressKn}
                        </dd>
                        <dd className="font-editorial-en text-sm text-[#E5C77B]/90 mt-1.5 leading-snug">
                          {wedding.venueNameEn}, {wedding.venueAddressEn}
                        </dd>
                      </>
                    ) : (
                      <>
                        <dd className="font-editorial-en text-lg font-semibold text-[#FAF5EB] mt-0.5 leading-snug">
                          {wedding.venueNameEn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#F5E6C4]/90 mt-0.5">
                          {wedding.venueAddressEn}
                        </dd>
                      </>
                    )}
                  </div>
                </div>
              </dl>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-[#DFC078]/25 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => downloadIcsFile(wedding)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-display-en tracking-[0.14em] uppercase font-semibold bg-[#DFC078] text-[#350710] hover:bg-[#F1D896] transition-colors cursor-pointer whitespace-nowrap"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" />
                <span>{isKn ? 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ' : 'Add to Calendar'}</span>
              </button>
              <a
                href={getGoogleDirectionsUrl(wedding.mapsSearchQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-display-en tracking-[0.14em] uppercase font-semibold border border-[#DFC078]/60 text-[#F5E6C4] hover:bg-[#DFC078]/15 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>{isKn ? 'ದಾರಿ ತೋರಿಸಿ' : 'Directions'}</span>
              </a>
            </div>
          </motion.article>

          {/* SECTION 4: RECEPTION CEREMONY */}
          <motion.article
            id="reception-details"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="royal-card-frame flex flex-col justify-between p-7 sm:p-10 bg-[#FAF5EB] text-[#2A1518]"
          >
            <FiligreeCorner position="tl" />
            <FiligreeCorner position="tr" />
            <FiligreeCorner position="bl" />
            <FiligreeCorner position="br" />

            <div className="relative z-10">
              <div className="flex flex-col items-center text-center">
                <MangalaKalasha className="w-12 h-15 mb-3" />
                <p
                  className={`${
                    isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-display-en text-[11px] tracking-[0.22em] uppercase'
                  } text-[#1E4E34] font-semibold`}
                >
                  {isKn ? reception.subtitleKn : reception.subtitleEn}
                </p>
                <h3
                  className={`${
                    isKn
                      ? 'font-kannada-serif text-2xl sm:text-3xl'
                      : 'font-display-en text-2xl sm:text-3xl tracking-[0.08em]'
                  } font-bold text-[#1E4E34] mt-1`}
                >
                  {isKn ? reception.titleKn : reception.titleEn}
                </h3>
                <p className="font-kannada-serif text-xs text-[#8A611C] font-semibold mt-1">
                  {isKn ? reception.titleEn : reception.titleKn}
                </p>
              </div>

              <OrnamentalDivider className="w-56 mx-auto my-6" />

              <dl className="space-y-5 text-left max-w-md mx-auto">
                <div className="flex items-start gap-4">
                  <Calendar className="w-5 h-5 text-[#1E4E34] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-display-en text-[11px] tracking-[0.2em] uppercase text-[#8A611C] font-semibold">
                      {isKn ? 'ದಿನಾಂಕ · Date' : 'Date'}
                    </dt>
                    {isKn ? (
                      <>
                        <dd className="font-kannada-serif text-lg sm:text-xl font-bold text-[#2A1518] tabular-nums mt-0.5">
                          {reception.dateKn}, {reception.dayKn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#5F4649]">
                          {reception.dayEn}, {reception.dateEn}
                        </dd>
                      </>
                    ) : (
                      <>
                        <dd className="font-display-en text-lg sm:text-xl font-semibold text-[#2A1518] tabular-nums mt-0.5">
                          {reception.dateEn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#5F4649]">
                          {reception.dayEn}
                        </dd>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-[#B8872B]/25">
                  <Clock className="w-5 h-5 text-[#1E4E34] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-display-en text-[11px] tracking-[0.2em] uppercase text-[#8A611C] font-semibold">
                      {isKn ? 'ಸಮಯ · Time' : 'Time'}
                    </dt>
                    {isKn ? (
                      <>
                        <dd className="font-kannada-serif text-lg font-bold text-[#2A1518] tabular-nums mt-0.5">
                          {reception.timeKn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#5F4649] tabular-nums">
                          {reception.timeEn} (IST)
                        </dd>
                      </>
                    ) : (
                      <dd className="font-display-en text-lg font-semibold text-[#2A1518] tabular-nums mt-0.5">
                        {reception.timeEn} (IST)
                      </dd>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-[#B8872B]/25">
                  <MapPin className="w-5 h-5 text-[#1E4E34] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-display-en text-[11px] tracking-[0.2em] uppercase text-[#8A611C] font-semibold">
                      {isKn ? 'ಆರತಕ್ಷತೆ ಸ್ಥಳ · Venue' : 'Reception Venue'}
                    </dt>
                    {isKn ? (
                      <>
                        <dd className="font-kannada-serif text-base sm:text-lg font-bold text-[#2A1518] mt-0.5 leading-snug">
                          {reception.venueNameKn}
                        </dd>
                        <dd className="font-kannada-serif text-sm text-[#4A0B16] mt-0.5">
                          {reception.venueAddressKn}
                        </dd>
                        <dd className="font-editorial-en text-sm text-[#5F4649] mt-1.5 leading-snug">
                          {reception.venueNameEn}, {reception.venueAddressEn}
                        </dd>
                      </>
                    ) : (
                      <>
                        <dd className="font-editorial-en text-lg font-semibold text-[#2A1518] mt-0.5 leading-snug">
                          {reception.venueNameEn}
                        </dd>
                        <dd className="font-editorial-en text-base text-[#5F4649] mt-0.5">
                          {reception.venueAddressEn}
                        </dd>
                      </>
                    )}
                  </div>
                </div>
              </dl>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-[#B8872B]/25 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => downloadIcsFile(reception)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-display-en tracking-[0.14em] uppercase font-semibold bg-[#1E4E34] text-[#FAF5EB] hover:bg-[#163B27] transition-colors cursor-pointer whitespace-nowrap"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" />
                <span>{isKn ? 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ' : 'Add to Calendar'}</span>
              </button>
              <a
                href={getGoogleDirectionsUrl(reception.mapsSearchQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-display-en tracking-[0.14em] uppercase font-semibold border border-[#1E4E34]/55 text-[#1E4E34] hover:bg-[#1E4E34]/8 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>{isKn ? 'ದಾರಿ ತೋರಿಸಿ' : 'Directions'}</span>
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
