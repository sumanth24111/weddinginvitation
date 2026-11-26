import React, { useEffect, useState } from 'react';
import { Language, weddingData } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalMotifs';

interface CountdownSectionProps {
  lang: Language;
}

interface TimeLeft {
  phase: 'before' | 'during' | 'after_wedding' | 'after_all';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(): TimeLeft {
  const nowMs = Date.now();
  const muhurthaStart = new Date(weddingData.countdown.muhurthaStartIso).getTime();
  const muhurthaEnd = new Date(weddingData.countdown.muhurthaEndIso).getTime();
  const receptionEnd =
    new Date(weddingData.countdown.receptionStartIso).getTime() + 4 * 60 * 60 * 1000;

  if (nowMs < muhurthaStart) {
    const diff = muhurthaStart - nowMs;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { phase: 'before', days, hours, minutes, seconds };
  }

  if (nowMs >= muhurthaStart && nowMs <= muhurthaEnd) {
    return { phase: 'during', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs < receptionEnd) {
    return { phase: 'after_wedding', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return { phase: 'after_all', days: 0, hours: 0, minutes: 0, seconds: 0 };
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ lang }) => {
  const isKn = lang === 'kn';
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (val: number) => String(val).padStart(2, '0');

  const units = [
    { value: pad(timeLeft.days), labelKn: 'ದಿನಗಳು', labelEn: 'Days' },
    { value: pad(timeLeft.hours), labelKn: 'ಗಂಟೆಗಳು', labelEn: 'Hours' },
    { value: pad(timeLeft.minutes), labelKn: 'ನಿಮಿಷಗಳು', labelEn: 'Minutes' },
    { value: pad(timeLeft.seconds), labelKn: 'ಸೆಕೆಂಡುಗಳು', labelEn: 'Seconds' },
  ];

  return (
    <section
      id="countdown"
      className="relative py-16 sm:py-20 px-4 sm:px-6 text-[#FAF5EB]"
      style={{
        background:
          'linear-gradient(180deg, #4A0B16 0%, #5B101D 50%, #410913 100%)',
      }}
    >
      <div className="silk-brocade-overlay absolute inset-0 pointer-events-none opacity-65" />

      <div className="relative max-w-4xl mx-auto text-center">
        <p className="font-display-en text-xs tracking-[0.26em] uppercase text-[#E5C77B]">
          {isKn ? weddingData.countdown.titleEn : 'Auspicious Wedding Muhurtha'}
        </p>
        <h2
          className={`${
            isKn
              ? 'font-kannada-serif text-2xl sm:text-3xl'
              : 'font-display-en text-2xl sm:text-3xl tracking-[0.06em]'
          } font-bold text-[#FAF5EB] mt-1.5`}
        >
          {isKn ? weddingData.countdown.titleKn : weddingData.countdown.titleEn}
        </h2>
        <p
          className={`${
            isKn ? 'font-kannada-sans text-xs sm:text-sm' : 'font-editorial-en text-sm sm:text-base'
          } text-[#E5C77B]/90 mt-1.5`}
        >
          {isKn ? weddingData.countdown.dateCaptionKn : weddingData.countdown.dateCaptionEn}
        </p>

        <OrnamentalDivider className="w-60 mx-auto my-6" light />

        {timeLeft.phase === 'before' ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
            {units.map((unit) => (
              <div
                key={unit.labelEn}
                className="py-5 px-3 border border-[#DFC078]/35 bg-[#35060E]/65"
              >
                <div className="font-display-en text-4xl sm:text-5xl font-semibold text-[#F5E6C4] tabular-nums leading-none">
                  {unit.value}
                </div>
                {isKn ? (
                  <>
                    <div className="font-kannada-serif text-xs sm:text-sm text-[#E5C77B] mt-2.5">
                      {unit.labelKn}
                    </div>
                    <div className="font-display-en text-[10px] tracking-[0.2em] uppercase text-[#FAF5EB]/70 mt-0.5">
                      {unit.labelEn}
                    </div>
                  </>
                ) : (
                  <div className="font-display-en text-xs tracking-[0.22em] uppercase text-[#E5C77B] mt-2.5">
                    {unit.labelEn}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-xl mx-auto py-7 px-6 border border-[#DFC078]/45 bg-[#35060E]/70">
            <p
              className={`${
                isKn
                  ? 'font-kannada-serif text-xl sm:text-2xl'
                  : 'font-display-en text-xl sm:text-2xl'
              } font-bold text-[#F5E6C4]`}
            >
              {isKn
                ? timeLeft.phase === 'during'
                  ? weddingData.countdown.duringMuhurthaKn
                  : timeLeft.phase === 'after_wedding'
                  ? weddingData.countdown.afterWeddingKn
                  : weddingData.countdown.afterAllKn
                : timeLeft.phase === 'during'
                ? weddingData.countdown.duringMuhurthaEn
                : timeLeft.phase === 'after_wedding'
                ? weddingData.countdown.afterWeddingEn
                : weddingData.countdown.afterAllEn}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
