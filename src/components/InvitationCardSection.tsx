import React from 'react';
import { motion } from 'motion/react';
import { Language, weddingData } from '../data/weddingData';
import {
  BrassWeddingLamp,
  FiligreeCorner,
  OrnamentalDivider,
  TempleArchCrown,
} from './OrnamentalMotifs';

interface InvitationCardSectionProps {
  lang: Language;
}

export const InvitationCardSection: React.FC<InvitationCardSectionProps> = ({ lang }) => {
  const isKn = lang === 'kn';
  const panchanga = isKn
    ? weddingData.invitationText.panchangaLinesKn
    : weddingData.invitationText.panchangaLinesEn;
  const closingLines = isKn
    ? weddingData.invitationText.closingRequestLinesKn
    : weddingData.invitationText.closingRequestLinesEn;
  const hostLines = isKn ? weddingData.hosts.linesKn : weddingData.hosts.linesEn;

  return (
    <section
      id="invitation"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-[#F3EAD9]/75 border-y border-[#B8872B]/25"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <p className="font-display-en text-xs tracking-[0.26em] uppercase text-[#8A611C] font-semibold">
            {isKn ? 'ಶುಭ ಆಹ್ವಾನ ಪತ್ರಿಕೆ' : 'Sacred Wedding Scroll'}
          </p>
          <h2
            className={`${
              isKn
                ? 'font-kannada-serif text-2xl sm:text-3xl'
                : 'font-display-en text-2xl sm:text-3xl tracking-[0.08em]'
            } font-bold text-[#4A0B16] mt-1.5`}
          >
            {isKn ? weddingData.familyHeader.line2Kn : weddingData.familyHeader.line2En}
          </h2>
        </div>

        {/* Physical Royal Wedding Card Recreation */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="royal-card-frame bg-[#FAF5EB] px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 text-center"
        >
          <FiligreeCorner position="tl" />
          <FiligreeCorner position="tr" />
          <FiligreeCorner position="bl" />
          <FiligreeCorner position="br" />

          <TempleArchCrown className="w-44 sm:w-52 h-10 mx-auto mb-3" />

          {/* Traditional Sanskrit Shloka */}
          <div className="max-w-2xl mx-auto mb-7">
            <p className="font-kannada-serif text-sm sm:text-base font-semibold text-[#6E1622] leading-relaxed">
              {weddingData.invocations.shlokaKn}
            </p>
            <p className="font-editorial-en italic text-sm sm:text-base text-[#6B5154] mt-1.5">
              {weddingData.invocations.shlokaMeaningEn}
            </p>
          </div>

          <OrnamentalDivider className="w-64 sm:w-80 mx-auto my-6" />

          {/* Auspicious Panchanga Opening */}
          <div
            className={`max-w-2xl mx-auto space-y-3 ${
              isKn
                ? 'font-kannada-serif text-sm sm:text-base leading-[1.9]'
                : 'font-editorial-en text-base sm:text-lg leading-relaxed'
            } text-[#2A1518]`}
          >
            <p>{panchanga[0]}</p>
            <p className="font-semibold text-[#4A0B16]">{panchanga[1]}</p>
          </div>

          {/* Pre-wedding Ritual Highlight (Sri Gurudevata Karya) */}
          <div className="mt-6 mb-8 py-3.5 px-5 max-w-xl mx-auto border-y border-[#B8872B]/30 bg-[#F3EAD9]/65">
            {isKn ? (
              <>
                <p className="font-kannada-serif text-xs sm:text-sm text-[#6E1622] font-semibold">
                  {weddingData.invitationText.preWeddingRitual.titleKn}
                  <span className="mx-2 text-[#B8872B]" aria-hidden="true">·</span>
                  {weddingData.invitationText.preWeddingRitual.dateKn} (
                  {weddingData.invitationText.preWeddingRitual.panchangaKn})
                </p>
              </>
            ) : (
              <>
                <p className="font-display-en text-xs sm:text-sm tracking-[0.1em] text-[#6E1622] font-semibold">
                  {weddingData.invitationText.preWeddingRitual.titleEn}
                  <span className="mx-2 text-[#B8872B]" aria-hidden="true">·</span>
                  {weddingData.invitationText.preWeddingRitual.dateEn}
                </p>
                <p className="font-editorial-en italic text-xs sm:text-sm text-[#5F4649] mt-0.5">
                  {weddingData.invitationText.preWeddingRitual.panchangaEn}
                </p>
              </>
            )}
          </div>

          {/* Formal Bride Introduction */}
          <div className="max-w-xl mx-auto space-y-1.5 my-8">
            <p
              className={`${
                isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
              } text-[#5F4649]`}
            >
              {isKn ? weddingData.couple.bride.residenceKn : weddingData.couple.bride.residenceEn}
            </p>
            <p
              className={`${
                isKn ? 'font-kannada-serif text-base sm:text-lg' : 'font-editorial-en text-lg sm:text-xl'
              } font-bold text-[#2A1518]`}
            >
              {isKn ? weddingData.couple.bride.parentsKn : weddingData.couple.bride.parentsEn}
            </p>
            <p
              className={`${
                isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
              } text-[#5F4649]`}
            >
              {isKn ? weddingData.couple.bride.relationKn : weddingData.couple.bride.relationEn}
            </p>
            {isKn ? (
              <>
                <p className="font-kannada-serif text-2xl sm:text-3xl font-bold text-[#6E1622] pt-2">
                  {weddingData.couple.bride.fullKn}
                </p>
                <p className="font-display-en text-xs sm:text-sm tracking-[0.2em] text-[#8A611C] font-semibold">
                  {weddingData.couple.bride.nameEn}
                </p>
                <p className="font-kannada-serif text-xs sm:text-sm text-[#5F4649] pt-1">
                  {weddingData.couple.bride.kanyamaniKn}
                </p>
              </>
            ) : (
              <>
                <p className="font-display-en text-xl sm:text-2xl tracking-[0.12em] font-bold text-[#6E1622] pt-2">
                  {weddingData.couple.bride.prefixEn} {weddingData.couple.bride.nameEn}
                </p>
                <p className="font-kannada-serif text-sm text-[#8A611C] font-medium">
                  {weddingData.couple.bride.fullKn}
                </p>
              </>
            )}
          </div>

          {/* Central Brass Lamp & Connector */}
          <div className="flex flex-col items-center justify-center my-5">
            <BrassWeddingLamp className="w-11 h-16 mb-1" />
            <span
              className={`${
                isKn
                  ? 'font-kannada-serif text-lg font-bold'
                  : 'font-editorial-en italic text-2xl font-semibold'
              } text-[#6E1622]`}
            >
              {isKn ? weddingData.couple.connectorKn : weddingData.couple.connectorEn}
            </span>
          </div>

          {/* Formal Groom Introduction */}
          <div className="max-w-xl mx-auto space-y-1.5 my-8">
            {isKn ? (
              <>
                <p className="font-kannada-serif text-2xl sm:text-3xl font-bold text-[#6E1622]">
                  {weddingData.couple.groom.fullKn}
                </p>
                <p className="font-display-en text-xs sm:text-sm tracking-[0.2em] text-[#8A611C] font-semibold">
                  {weddingData.couple.groom.nameEn}
                </p>
                <p className="font-kannada-serif text-xs sm:text-sm text-[#5F4649] pt-1">
                  {weddingData.couple.groom.varashreshtaKn}
                </p>
              </>
            ) : (
              <>
                <p className="font-display-en text-xl sm:text-2xl tracking-[0.12em] font-bold text-[#6E1622]">
                  {weddingData.couple.groom.prefixEn} {weddingData.couple.groom.nameEn}
                </p>
                <p className="font-kannada-serif text-sm text-[#8A611C] font-medium">
                  {weddingData.couple.groom.fullKn}
                </p>
              </>
            )}
            <p
              className={`${
                isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
              } text-[#5F4649] pt-2`}
            >
              {isKn ? weddingData.couple.groom.residenceKn : weddingData.couple.groom.residenceEn}
            </p>
            <p
              className={`${
                isKn ? 'font-kannada-serif text-base sm:text-lg' : 'font-editorial-en text-lg sm:text-xl'
              } font-bold text-[#2A1518]`}
            >
              {isKn ? weddingData.couple.groom.parentsKn : weddingData.couple.groom.parentsEn}
            </p>
            <p
              className={`${
                isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
              } text-[#5F4649]`}
            >
              {isKn ? weddingData.couple.groom.relationKn : weddingData.couple.groom.relationEn}
            </p>
          </div>

          <OrnamentalDivider className="w-64 sm:w-80 mx-auto my-7" />

          {/* Formal Family Invitation Request Paragraph */}
          <div
            className={`max-w-2xl mx-auto space-y-2 ${
              isKn
                ? 'font-kannada-serif text-sm sm:text-base leading-[1.95]'
                : 'font-editorial-en text-base sm:text-lg leading-relaxed'
            } text-[#2A1518]`}
          >
            <p>{closingLines[0]}</p>
            <p className="font-semibold text-[#4A0B16]">{closingLines[1]}</p>
            <p className="text-base sm:text-lg font-bold text-[#6E1622]">{closingLines[2]}</p>
            <p className="pt-1">{closingLines[3]}</p>
          </div>

          {/* Signature / Hosts */}
          <div className="mt-10 pt-7 border-t border-[#B8872B]/30 max-w-xl mx-auto">
            <p
              className={`${
                isKn ? 'font-kannada-serif text-sm' : 'font-display-en text-xs tracking-[0.18em] uppercase'
              } font-bold text-[#1E4E34] mb-3`}
            >
              {isKn ? weddingData.hosts.sectionTitleKn : weddingData.hosts.sectionTitleEn}
            </p>
            <div
              className={`space-y-1.5 ${
                isKn ? 'font-kannada-serif text-sm sm:text-base' : 'font-editorial-en text-base sm:text-lg'
              } font-bold text-[#4A0B16]`}
            >
              {hostLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p
              className={`${
                isKn ? 'font-kannada-serif text-sm' : 'font-editorial-en text-base'
              } text-[#5F4649] mt-2.5`}
            >
              {isKn ? weddingData.hosts.addressKn : weddingData.hosts.addressEn}
            </p>
            <p className="font-kannada-sans text-sm font-semibold text-[#4A0B16] mt-1 tabular-nums">
              {isKn ? weddingData.hosts.phonesDisplayKn : weddingData.hosts.phonesDisplayEn}
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
