import React from 'react';
import { FileText, RotateCcw } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { BrassWeddingLamp, OrnamentalDivider, TempleArchCrown } from './OrnamentalMotifs';

interface FooterSectionProps {
  lang: Language;
  onReplayCurtain: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ lang, onReplayCurtain }) => {
  const isKn = lang === 'kn';

  return (
    <footer
      className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-6 text-center text-[#FAF5EB]"
      style={{
        background:
          'linear-gradient(180deg, #4A0B16 0%, #37060F 65%, #27040A 100%)',
      }}
    >
      <div className="silk-brocade-overlay absolute inset-0 pointer-events-none opacity-65" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <TempleArchCrown className="w-44 h-9 mx-auto mb-3" light />
        <div className="flex justify-center mb-4">
          <BrassWeddingLamp className="w-12 h-18" />
        </div>

        <p
          className={`${
            isKn ? 'font-kannada-serif text-xs sm:text-sm' : 'font-editorial-en italic text-sm sm:text-base'
          } text-[#E5C77B] leading-relaxed max-w-xl mx-auto`}
        >
          {isKn ? weddingData.invocations.shlokaKn : weddingData.invocations.shlokaMeaningEn}
        </p>

        {/* Royal Monogram Emblem */}
        <div className="my-7 inline-flex items-center justify-center w-20 h-20 border border-[#DFC078]/60 rotate-45">
          <span className="-rotate-45 font-display-en text-xl font-semibold gold-shimmer-text tracking-widest">
            {weddingData.monogram.initials}
          </span>
        </div>

        {isKn ? (
          <>
            <h2 className="font-kannada-serif text-2xl sm:text-3xl font-bold text-[#FAF5EB] leading-snug">
              {weddingData.couple.bride.nameKn} &amp; {weddingData.couple.groom.nameKn}
            </h2>
            <p className="font-display-en text-xs sm:text-sm tracking-[0.24em] text-[#E5C77B] mt-1.5">
              {weddingData.couple.bride.nameEn} &amp; {weddingData.couple.groom.nameEn}
            </p>
          </>
        ) : (
          <>
            <h2 className="font-display-en text-xl sm:text-3xl tracking-[0.1em] font-bold text-[#FAF5EB] leading-snug">
              {weddingData.couple.bride.nameEn} &amp; {weddingData.couple.groom.nameEn}
            </h2>
            <p className="font-kannada-serif text-sm text-[#E5C77B] mt-1.5">
              {weddingData.couple.bride.nameKn} &amp; {weddingData.couple.groom.nameKn}
            </p>
          </>
        )}

        <OrnamentalDivider className="w-60 mx-auto my-7" light />

        <p
          className={`${
            isKn ? 'font-kannada-serif text-sm sm:text-base' : 'font-editorial-en italic text-base sm:text-lg'
          } text-[#F5E6C4]/95 max-w-xl mx-auto leading-relaxed`}
        >
          {isKn
            ? 'ತಾವುಗಳು ಸಹ-ಕುಟುಂಬ ಸಹ-ಪರಿವಾರ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ನೂತನ ವಧು-ವರರಿಗೆ ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ವಿನಂತಿ.'
            : 'We warmly look forward to celebrating with you and your family. Your presence and heartfelt blessings are the greatest gift we could wish for.'}
        </p>

        {/* Interactive Closing Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplayCurtain}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[46px] text-xs font-display-en tracking-[0.16em] uppercase font-semibold bg-[#DFC078] text-[#350710] hover:bg-[#F3DA99] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>{isKn ? 'ಮತ್ತೆ ತೆರೆಯಿರಿ · Replay Curtain' : 'Replay Curtain Opening'}</span>
          </button>

          <a
            href={weddingData.assets.invitationPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-xs font-display-en tracking-[0.16em] uppercase font-semibold border border-[#DFC078]/50 text-[#F5E6C4] hover:bg-[#DFC078]/15 transition-colors whitespace-nowrap"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>{isKn ? 'ಮೂಲ ಕನ್ನಡ ಪತ್ರಿಕೆ (PDF)' : 'Original Kannada Card (PDF)'}</span>
          </a>
        </div>

        {/* Quiet Closing Credits */}
        <div className="mt-12 pt-6 border-t border-[#DFC078]/20 text-xs text-[#E5C77B]/75 space-y-1">
          <p className={isKn ? 'font-kannada-serif' : 'font-editorial-en text-sm'}>
            {isKn
              ? `${weddingData.familyHeader.line1Kn} · ${weddingData.hosts.addressKn}`
              : `${weddingData.familyHeader.line1En} · ${weddingData.hosts.addressEn}`}
          </p>
          <p className="font-kannada-sans tabular-nums">
            {isKn ? weddingData.hosts.phonesDisplayKn : weddingData.hosts.phonesDisplayEn}
          </p>
        </div>
      </div>
    </footer>
  );
};
