import React, { useState } from 'react';
import { Expand, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, weddingData } from '../data/weddingData';
import {
  FiligreeCorner,
  MangalaKalasha,
  OrnamentalDivider,
  TempleArchCrown,
} from './OrnamentalMotifs';

interface FamilyBlessingsSectionProps {
  lang: Language;
  onOpenLightbox: () => void;
}

export const FamilyBlessingsSection: React.FC<FamilyBlessingsSectionProps> = ({
  lang,
  onOpenLightbox,
}) => {
  const isKn = lang === 'kn';
  const [imgError, setImgError] = useState(false);

  const welcomingMembers = isKn
    ? weddingData.welcomingFamily.membersKn
    : weddingData.welcomingFamily.membersEn;
  const hostLines = isKn ? weddingData.hosts.linesKn : weddingData.hosts.linesEn;

  return (
    <section
      id="family"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F3EAD9]/80 border-y border-[#B8872B]/25"
    >
      <div className="max-w-5xl mx-auto space-y-16 sm:space-y-20">
        {/* Part 1: Divine Blessings of Revered Swamijis */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <TempleArchCrown className="w-44 h-9 mx-auto mb-2" />
          <p className="font-display-en text-xs tracking-[0.26em] uppercase text-[#8A611C] font-semibold">
            {isKn ? 'ದಿವ್ಯ ಆಶೀರ್ವಾದಗಳು' : 'Divine Grace & Spiritual Blessings'}
          </p>
          <h2
            className={`${
              isKn
                ? 'font-kannada-serif text-2xl sm:text-3xl'
                : 'font-display-en text-2xl sm:text-3xl tracking-[0.06em]'
            } font-bold text-[#4A0B16] mt-1.5`}
          >
            {isKn
              ? weddingData.familyHeader.blessingIntroKn
              : weddingData.familyHeader.blessingIntroEn}
          </h2>
          <p
            className={`${
              isKn ? 'font-kannada-serif text-sm sm:text-base' : 'font-editorial-en italic text-base sm:text-lg'
            } text-[#5F4649] mt-1`}
          >
            {isKn
              ? weddingData.familyHeader.eldersPermissionKn
              : weddingData.familyHeader.eldersPermissionEn}
          </p>

          <div className="mt-8 royal-card-frame bg-[#FAF5EB] p-6 sm:p-10">
            <FiligreeCorner position="tl" />
            <FiligreeCorner position="tr" />
            <FiligreeCorner position="bl" />
            <FiligreeCorner position="br" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-center">
              {weddingData.religiousLeaders.map((leader, idx) => (
                <div
                  key={leader.nameKn}
                  className={`py-4 px-3 ${
                    idx >= 2 ? 'md:border-t md:border-[#B8872B]/25 md:pt-7' : ''
                  } ${idx > 0 ? 'border-t border-[#B8872B]/20 md:border-t-0' : ''}`}
                >
                  <p
                    className={`${
                      isKn
                        ? 'font-kannada-serif text-base sm:text-lg'
                        : 'font-editorial-en text-lg sm:text-xl'
                    } font-bold text-[#4A0B16] leading-relaxed`}
                  >
                    {isKn ? leader.nameKn : leader.nameEn}
                  </p>
                  <p
                    className={`${
                      isKn ? 'font-kannada-serif text-sm' : 'font-display-en text-xs tracking-[0.16em] uppercase'
                    } text-[#8A611C] font-semibold mt-1`}
                  >
                    {isKn ? leader.seatOrPlaceKn : leader.seatOrPlaceEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Part 2: Family Portrait & Parents Section */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-display-en text-xs tracking-[0.26em] uppercase text-[#8A611C] font-semibold">
            {isKn ? 'ನಮ್ಮ ಕುಟುಂಬ' : 'Our Cherished Family'}
          </p>
          <h2
            className={`${
              isKn
                ? 'font-kannada-serif text-2xl sm:text-3xl'
                : 'font-display-en text-2xl sm:text-3xl tracking-[0.06em]'
            } font-bold text-[#4A0B16] mt-1.5`}
          >
            {isKn ? weddingData.familyHeader.line1Kn : weddingData.familyHeader.line1En}
          </h2>

          <OrnamentalDivider className="w-60 mx-auto my-6" />

          {/* Framed Full Family Portrait Showcase */}
          <div className="max-w-3xl mx-auto mb-10">
            <div className="royal-card-frame bg-[#FAF5EB] p-3.5 sm:p-5">
              <div className="bg-[#EAE0CE] p-2 border border-[#B8872B]/45">
                {!imgError ? (
                  <button
                    type="button"
                    onClick={onOpenLightbox}
                    className="group relative block w-full overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#6E1622]"
                    aria-label="Enlarge family portrait"
                  >
                    <img
                      src={weddingData.assets.familyPhoto}
                      alt="Kondanayakanahalli Matha family members gathered together"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-editorial-en tracking-wider uppercase bg-[#2A0910]/80 text-[#F5E6C4] border border-[#DFC078]/40">
                      <Expand className="w-3 h-3" />
                      <span>{isKn ? 'ಪೂರ್ಣ ಚಿತ್ರ' : 'Full View'}</span>
                    </span>
                  </button>
                ) : (
                  <div className="aspect-[3/2] flex flex-col items-center justify-center bg-[#E9DEC9] p-6">
                    <MangalaKalasha className="w-12 h-14 mb-2" />
                    <p className="font-kannada-serif text-sm text-[#4A0B16]">
                      {isKn ? weddingData.familyHeader.line1Kn : weddingData.familyHeader.line1En}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bride's Parents & Groom's Parents Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-center">
            <div className="bg-[#FAF5EB] border border-[#B8872B]/35 p-6 sm:p-8">
              <p className="font-display-en text-[11px] tracking-[0.22em] uppercase text-[#8A611C] font-semibold">
                {isKn ? 'ವಧುವಿನ ಕುಟುಂಬ · Bride’s Family' : 'Bride’s Family'}
              </p>
              <p
                className={`${
                  isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
                } text-[#5F4649] mt-3`}
              >
                {isKn ? weddingData.couple.bride.residenceKn : weddingData.couple.bride.residenceEn}
              </p>
              <h3
                className={`${
                  isKn ? 'font-kannada-serif text-lg sm:text-xl' : 'font-editorial-en text-xl sm:text-2xl'
                } font-bold text-[#4A0B16] mt-1`}
              >
                {isKn ? weddingData.couple.bride.parentsKn : weddingData.couple.bride.parentsEn}
              </h3>
              <p
                className={`${
                  isKn ? 'font-kannada-serif text-sm' : 'font-editorial-en text-base'
                } text-[#6E1622] mt-1.5`}
              >
                {isKn
                  ? `${weddingData.couple.bride.relationKn} — ${weddingData.couple.bride.fullKn}`
                  : `${weddingData.couple.bride.relationEn} — ${weddingData.couple.bride.nameEn}`}
              </p>
            </div>

            <div className="bg-[#FAF5EB] border border-[#B8872B]/35 p-6 sm:p-8">
              <p className="font-display-en text-[11px] tracking-[0.22em] uppercase text-[#8A611C] font-semibold">
                {isKn ? 'ವರನ ಕುಟುಂಬ · Groom’s Family' : 'Groom’s Family'}
              </p>
              <p
                className={`${
                  isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
                } text-[#5F4649] mt-3`}
              >
                {isKn ? weddingData.couple.groom.residenceKn : weddingData.couple.groom.residenceEn}
              </p>
              <h3
                className={`${
                  isKn ? 'font-kannada-serif text-lg sm:text-xl' : 'font-editorial-en text-xl sm:text-2xl'
                } font-bold text-[#4A0B16] mt-1`}
              >
                {isKn ? weddingData.couple.groom.parentsKn : weddingData.couple.groom.parentsEn}
              </h3>
              <p
                className={`${
                  isKn ? 'font-kannada-serif text-sm' : 'font-editorial-en text-base'
                } text-[#6E1622] mt-1.5`}
              >
                {isKn
                  ? `${weddingData.couple.groom.relationKn} — ${weddingData.couple.groom.fullKn}`
                  : `${weddingData.couple.groom.relationEn} — ${weddingData.couple.groom.nameEn}`}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Part 3: Hosts & Welcoming Family */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="royal-card-frame bg-[#FAF5EB] p-6 sm:p-10 md:p-12 text-center"
        >
          <FiligreeCorner position="tl" />
          <FiligreeCorner position="tr" />
          <FiligreeCorner position="bl" />
          <FiligreeCorner position="br" />

          {/* Welcoming Relatives List */}
          <div className="mb-10">
            <p className="font-display-en text-xs tracking-[0.24em] uppercase text-[#8A611C] font-semibold">
              {isKn ? weddingData.welcomingFamily.sectionTitleEn : 'With Love & Warmth From'}
            </p>
            <h3
              className={`${
                isKn
                  ? 'font-kannada-serif text-xl sm:text-2xl'
                  : 'font-display-en text-xl sm:text-2xl tracking-[0.06em]'
              } font-bold text-[#6E1622] mt-1`}
            >
              {isKn
                ? weddingData.welcomingFamily.sectionTitleKn
                : weddingData.welcomingFamily.sectionTitleEn}
            </h3>

            <div
              className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 max-w-3xl mx-auto ${
                isKn ? 'font-kannada-serif text-sm sm:text-base' : 'font-editorial-en text-base sm:text-lg'
              } text-[#2A1518]`}
            >
              {welcomingMembers.map((member) => (
                <p key={member} className="py-1.5 border-b border-[#B8872B]/15 text-center">
                  {member}
                </p>
              ))}
            </div>

            <p
              className={`${
                isKn ? 'font-kannada-serif text-sm sm:text-base' : 'font-editorial-en italic text-base sm:text-lg'
              } font-semibold text-[#1E4E34] mt-6`}
            >
              {isKn
                ? weddingData.welcomingFamily.communityLineKn
                : weddingData.welcomingFamily.communityLineEn}
            </p>
          </div>

          <OrnamentalDivider className="w-64 mx-auto my-8" />

          {/* Hosts & Contact Information */}
          <div className="max-w-2xl mx-auto">
            <p className="font-display-en text-xs tracking-[0.24em] uppercase text-[#8A611C] font-semibold">
              {isKn ? weddingData.hosts.sectionTitleEn : 'Cordially Invited By'}
            </p>
            <h3
              className={`${
                isKn
                  ? 'font-kannada-serif text-xl sm:text-2xl'
                  : 'font-display-en text-xl sm:text-2xl tracking-[0.05em]'
              } font-bold text-[#4A0B16] mt-1 mb-4`}
            >
              {isKn ? weddingData.hosts.sectionTitleKn : weddingData.hosts.sectionTitleEn}
            </h3>

            <div
              className={`space-y-2 ${
                isKn ? 'font-kannada-serif text-base sm:text-lg' : 'font-editorial-en text-lg sm:text-xl'
              } font-bold text-[#4A0B16]`}
            >
              {hostLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <p
              className={`${
                isKn ? 'font-kannada-serif text-sm sm:text-base' : 'font-editorial-en text-base sm:text-lg'
              } text-[#5F4649] mt-3`}
            >
              {isKn ? weddingData.hosts.addressKn : weddingData.hosts.addressEn}
            </p>

            {/* Click-to-call Family Contact Numbers */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              {weddingData.hosts.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:+91${phone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border border-[#B8872B]/45 text-sm font-kannada-sans font-semibold text-[#4A0B16] hover:bg-[#4A0B16] hover:text-[#FAF5EB] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
