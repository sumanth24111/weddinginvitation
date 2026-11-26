import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import {
  getGoogleDirectionsUrl,
  getGoogleMapsUrl,
  Language,
  weddingData,
} from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalMotifs';

interface VenueDirectionsSectionProps {
  lang: Language;
}

export const VenueDirectionsSection: React.FC<VenueDirectionsSectionProps> = ({ lang }) => {
  const isKn = lang === 'kn';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const venues = [
    {
      ...weddingData.ceremonies.wedding,
      badgeText: isKn ? 'ವಿವಾಹ ಸ್ಥಳ · Wedding Venue' : 'Wedding Venue',
      accentColor: 'text-[#6E1622]',
      primaryBtn: 'bg-[#4A0B16] text-[#F5E6C4] hover:bg-[#6E1622]',
    },
    {
      ...weddingData.ceremonies.reception,
      badgeText: isKn ? 'ಆರತಕ್ಷತೆ ಸ್ಥಳ · Reception Venue' : 'Reception Venue',
      accentColor: 'text-[#1E4E34]',
      primaryBtn: 'bg-[#1E4E34] text-[#FAF5EB] hover:bg-[#163B27]',
    },
  ];

  const handleCopyAddress = async (id: string, fullAddress: string) => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="venues" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display-en text-xs tracking-[0.26em] uppercase text-[#8A611C] font-semibold">
            {isKn ? 'ಸ್ಥಳ ಮತ್ತು ಮಾರ್ಗಸೂಚಿ' : 'Venues & Travel Directions'}
          </p>
          <h2
            className={`${
              isKn
                ? 'font-kannada-serif text-2xl sm:text-4xl'
                : 'font-display-en text-2xl sm:text-4xl tracking-[0.06em]'
            } font-bold text-[#4A0B16] mt-1.5`}
          >
            {isKn ? 'ಸ್ಥಳ ಮತ್ತು ದಾರಿ ವಿವರಗಳು' : 'Venues & Directions'}
          </h2>
          <OrnamentalDivider className="w-60 mx-auto my-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {venues.map((venue) => {
            const fullAddressForCopy = `${venue.venueNameEn}, ${venue.venueAddressEn}`;
            const isCopied = copiedId === venue.id;

            return (
              <div
                key={venue.id}
                className="royal-card-frame bg-[#FAF5EB] p-7 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-display-en tracking-[0.18em] uppercase font-semibold">
                    <MapPin className={`w-4 h-4 shrink-0 ${venue.accentColor}`} aria-hidden="true" />
                    <span className={venue.accentColor}>{venue.badgeText}</span>
                  </div>

                  <p
                    className={`${
                      isKn ? 'font-kannada-sans text-xs sm:text-sm' : 'font-editorial-en text-base'
                    } text-[#5F4649] mt-2 tabular-nums`}
                  >
                    {isKn ? (
                      <>
                        {venue.dateKn}, {venue.dayKn}
                        <span className="mx-1.5 text-[#B8872B]" aria-hidden="true">·</span>
                        {venue.timeKn}
                      </>
                    ) : (
                      <>
                        {venue.dayEn}, {venue.dateEn}
                        <span className="mx-1.5 text-[#B8872B]" aria-hidden="true">·</span>
                        {venue.timeEn}
                      </>
                    )}
                  </p>

                  {isKn ? (
                    <>
                      <h3 className="font-kannada-serif text-xl sm:text-2xl font-bold text-[#2A1518] mt-4 leading-snug">
                        {venue.venueNameKn}
                      </h3>
                      <p className="font-kannada-serif text-base text-[#4A0B16] font-medium mt-1">
                        {venue.venueAddressKn}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#B8872B]/25">
                        <p className="font-editorial-en text-base sm:text-lg font-semibold text-[#2A1518] leading-snug">
                          {venue.venueNameEn}
                        </p>
                        <p className="font-editorial-en text-sm sm:text-base text-[#5F4649] mt-0.5">
                          {venue.venueAddressEn}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="font-editorial-en text-2xl font-bold text-[#2A1518] mt-4 leading-snug">
                        {venue.venueNameEn}
                      </h3>
                      <p className="font-editorial-en text-base sm:text-lg text-[#4A0B16] font-medium mt-1">
                        {venue.venueAddressEn}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#B8872B]/25">
                        <p className="font-kannada-serif text-sm text-[#5F4649] leading-snug">
                          {venue.venueNameKn}, {venue.venueAddressKn}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-[#B8872B]/20 flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={getGoogleMapsUrl(venue.mapsSearchQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-display-en tracking-[0.14em] uppercase font-semibold transition-colors whitespace-nowrap ${venue.primaryBtn}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>{isKn ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್' : 'Open in Google Maps'}</span>
                  </a>

                  <a
                    href={getGoogleDirectionsUrl(venue.mapsSearchQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-display-en tracking-[0.14em] uppercase font-semibold border border-[#B8872B]/60 text-[#4A0B16] hover:bg-[#4A0B16]/5 transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5 shrink-0" />
                    <span>{isKn ? 'ದಾರಿ ತೋರಿಸಿ' : 'Get Directions'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyAddress(venue.id, fullAddressForCopy)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-editorial-en tracking-wider uppercase text-[#5F4649] hover:text-[#4A0B16] border border-[#B8872B]/30 hover:border-[#B8872B]/60 transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1E4E34]" />
                        <span className="text-[#1E4E34] font-semibold">
                          {isKn ? 'ವಿಳಾಸ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ' : 'Address Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isKn ? 'ವಿಳಾಸ ಕಾಪಿ ಮಾಡಿ' : 'Copy Venue Address'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
