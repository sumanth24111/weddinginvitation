/**
 * Single Source of Truth for the Bilingual (Kannada & English) Wedding Invitation Website.
 * Every Kannada character, name, title, date, time, venue, and blessing below
 * has been transcribed verbatim from the official two-page Kannada wedding invitation PDF,
 * paired with accurate, faithful English transliterations and translations.
 */

export type Language = 'kn' | 'en';

export interface ReligiousLeader {
  nameKn: string;
  seatOrPlaceKn: string;
  nameEn: string;
  seatOrPlaceEn: string;
}

export interface CeremonyDetail {
  id: string;
  titleKn: string;
  titleEn: string;
  subtitleKn: string;
  subtitleEn: string;
  dateKn: string;
  dateEn: string;
  dayKn: string;
  dayEn: string;
  timeKn: string;
  timeEn: string;
  muhurthaNoteKn?: string;
  muhurthaNoteEn?: string;
  venueNameKn: string;
  venueNameEn: string;
  venueAddressKn: string;
  venueAddressEn: string;
  mapsSearchQuery: string;
  calendarStartIso: string; // YYYYMMDDTHHMMSS in Asia/Kolkata
  calendarEndIso: string;
  calendarDescription: string;
}

export const weddingData = {
  assets: {
    familyPhoto: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_12.34.21_dbeab7cf.jpeg',
    invitationPdf: '/assets/aistudio/final_for_verification_acc84d0f.pdf',
  },

  monogram: {
    initials: 'G & N',
    titleKn: 'ಶುಭ ವಿವಾಹ',
    titleEn: 'Shubha Vivaha',
  },

  nav: {
    invitation: { kn: 'ಆಹ್ವಾನ ಪತ್ರಿಕೆ', en: 'Invitation' },
    ceremonies: { kn: 'ವಿವಾಹ ಮತ್ತು ಆರತಕ್ಷತೆ', en: 'Ceremonies' },
    family: { kn: 'ಕುಟುಂಬ ಮತ್ತು ಆಶೀರ್ವಾದ', en: 'Family & Blessings' },
    venues: { kn: 'ಸ್ಥಳ ಮತ್ತು ದಾರಿ', en: 'Venues' },
  },

  curtain: {
    titleKn: 'ಶುಭ ವಿವಾಹ',
    titleEn: 'Shubha Vivaha',
    familyHeadingKn: 'ಕೊಂಡನಾಯಕನಹಳ್ಳಿ ಮಠದ ಕುಟುಂಬದವರ ವಿವಾಹ ಆಹ್ವಾನ ಪತ್ರಿಕೆ',
    familyHeadingEn: 'Kondanayakanahalli Matha Family Wedding Invitation',
    couplePreviewKn: 'ಚಿ||ಕುಂ||ಸೌ|| ಗೌತಮಿ (ಪೂರ್ವಿಕಾ)  •  ಚಿ|| ನಂದೀಶ್ ಕುಮಾರ್ ಹೆಚ್.ಎಂ',
    couplePreviewEn: 'Gowthami (Poorvika)  •  Nandeesh Kumar H.M.',
    openButtonKn: 'ತೆರೆಯಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ',
    openButtonEn: 'OPEN INVITATION',
    hintKn: 'ಆಹ್ವಾನವನ್ನು ತೆರೆಯಲು ಪರದೆಯ ಮೇಲೆ ಎಲ್ಲಿಯಾದರೂ ಕ್ಲಿಕ್ ಮಾಡಿ',
    hintEn: 'Click anywhere on the curtains to part them',
  },

  invocations: {
    deitiesKn: [
      '||ಶ್ರೀ ನಯನಸ್ವಾಮಿ ಪ್ರಸನ್ನಃ||',
      '||ಶ್ರೀ ಸಿದ್ದೇಶ್ವರ ಪ್ರಸನ್ನಃ||',
      '||ಶ್ರೀ ಜಡೆತಾತ ಪ್ರಸನ್ನಃ||',
    ],
    deitiesEn: [
      '|| Sri Nayanaswamy Prasanna ||',
      '|| Sri Siddeshwara Prasanna ||',
      '|| Sri Jadetata Prasanna ||',
    ],
    shlokaKn: 'ಕಲ್ಯಾಣ ಮಂಟಪ ರೂಢೌ| ಪಾರ್ವತಿ ಪರಮೇಶ್ವರೌ| ದಿವ್ಯಾಲಂಕರಣೋಪೇತೌ| ರಕ್ಷಿತಾಂಚ ವಧು-ವರೌ ||',
    shlokaMeaningEn:
      'May Lord Parameshwara and Goddess Parvati, seated in divine splendour within the sacred Kalyana Mantapa, protect and bless the Bride and Groom.',
  },

  familyHeader: {
    line1Kn: 'ಕೊಂಡನಾಯಕನಹಳ್ಳಿ ಮಠದ ಕುಟುಂಬದವರ',
    line2Kn: 'ವಿವಾಹ ಆಹ್ವಾನ ಪತ್ರಿಕೆ',
    line1En: 'Kondanayakanahalli Matha Family',
    line2En: 'Wedding Invitation',
    blessingIntroKn: 'ಇವರುಗಳ ದಿವ್ಯ ಕೃಪಾಶೀರ್ವಾದಗಳೊಂದಿಗೆ',
    blessingIntroEn: 'With the Divine Grace and Blessings of',
    eldersPermissionKn: 'ಗುರು-ಹಿರಿಯರ ಅನುಗ್ರಹದಿಂದ ನಮ್ಮ ಮನೆಯಲ್ಲಿ ಲಗ್ನ ನೇಮಿಸಿದ ವಿವರ',
    eldersPermissionEn: 'By the grace of our Gurus and elders, the auspicious wedding arranged in our family',
    portraitCaptionKn: 'ಪ್ರೀತಿ, ವಾತ್ಸಲ್ಯ ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ ನಮ್ಮ ಕುಟುಂಬ',
    portraitCaptionEn: 'With love, warmth & blessings of our cherished family',
  },

  couple: {
    bride: {
      prefixKn: 'ಚಿ||ಕುಂ||ಸೌ||',
      prefixEn: 'Chi. Kum. Sow.',
      nameKn: 'ಗೌತಮಿ (ಪೂರ್ವಿಕಾ)',
      fullKn: 'ಚಿ||ಕುಂ||ಸೌ|| ಗೌತಮಿ (ಪೂರ್ವಿಕಾ)',
      nameEn: 'GOWTHAMI (POORVIKA)',
      kanyamaniKn: 'ಎಂಬ ಕನ್ಯಾಮಣಿಯನ್ನು',
      kanyamaniEn: 'Bride',
      residenceKn: 'ಬಳ್ಳಾರಿ ಜಿ|| ಕಂಪ್ಲಿ ಪಟ್ಟಣದ ನಿವಾಸಿಗಳಾದ',
      residenceEn: 'Residents of Kampli Town, Ballari District',
      parentsKn: 'ಶ್ರೀಮತಿ ಕೆ.ಎಂ.ದ್ರಾಕ್ಷಯಣಿ ಶ್ರೀ ಕೆ.ಎಂ. ಸತ್ಯಶಂಕರಯ್ಯ',
      parentsEn: 'Smt. K.M. Drakshayani & Sri K.M. Satyashankarayya',
      relationKn: 'ಇವರ ಏಕೈಕ ಸುಪುತ್ರಿ',
      relationEn: 'Their Only Beloved Daughter',
    },
    connectorKn: 'ಜೊತೆ',
    connectorEn: 'weds',
    groom: {
      prefixKn: 'ಚಿ||',
      prefixEn: 'Chi.',
      nameKn: 'ನಂದೀಶ್ ಕುಮಾರ್ ಹೆಚ್.ಎಂ',
      fullKn: 'ಚಿ|| ನಂದೀಶ್ ಕುಮಾರ್ ಹೆಚ್.ಎಂ',
      nameEn: 'NANDEESH KUMAR H.M.',
      varashreshtaKn: 'ಎಂಬ ವರಶ್ರೇಷ್ಠನಿಗೆ',
      varashreshtaEn: 'Groom',
      residenceKn: 'ಬಳ್ಳಾರಿ ಜಿ|| ಕುರುಗೋಡು ಪಟ್ಟಣದ ನಿವಾಸಿಗಳಾದ',
      residenceEn: 'Residents of Kurugodu Town, Ballari District',
      parentsKn: 'ಶ್ರೀಮತಿ ದಿ|| ಹೆಚ್.ಎಂ. ಅನ್ನಪೂರ್ಣ ಶ್ರೀ ಹೆಚ್.ಎಂ. ಷಣ್ಮುಖಯ್ಯಸ್ವಾಮಿ',
      parentsEn: 'Smt. (Late) H.M. Annapurna & Sri H.M. Shanmukhayyaswamy',
      relationKn: 'ಇವರ ತೃತೀಯ ಸುಪುತ್ರ',
      relationEn: 'Their Third Beloved Son',
    },
  },

  invitationText: {
    panchangaLinesKn: [
      'ಸ್ವಸ್ತಿ ಶ್ರೀ ವಿಜಯಾಭ್ಯುದಯ ಶ್ರೀ ಮನೃಪ ಶಾಲಿವಾಹನ ಶಕೆ 1948ನೇ ಶ್ರೀ ಪರಾಭವ ನಾಮ ಸಂವತ್ಸರದ ಮಾರ್ಗಶಿರ ಬ||5 ದಿನಾಂಕ : 28-12-2026, ಸೋಮವಾರ ದಂದು ಶ್ರೀಗುರುದೇವತಕಾರ್ಯ ಹಾಗೂ ಇದೇ ಮಾರ್ಗಶಿರ ಬ||7',
      'ದಿನಾಂಕ: 30-12-2026, ಬುಧವಾರ ಉದಯ ಪೂರ್ವ ಬೆಳಗ್ಗೆ: 4-30 ರಿಂದ 5-25 ರವರೆಗೆ ಸಲ್ಲುವ ಬ್ರಾಹ್ಮಿ ಶುಭ ಮೂಹೂರ್ತದಲ್ಲಿ ಮಾಂಗಲ್ಯಧಾರಣೆ ವ.ಅಕ್ಷತಾರೋಪಣ.',
    ],
    panchangaLinesEn: [
      'Swasti Sri Vijayabhyudaya Sri Manrupa Shalivahana Shaka 1948, Sri Parabhava Nama Samvatsara, Margashira Bahula Panchami — on Monday, 28 December 2026: Sri Gurudevata Karya; and on Margashira Bahula Saptami,',
      'Wednesday, 30 December 2026, during the auspicious pre-dawn Brahmi Muhurtha from 4:30 AM to 5:25 AM: Mangalyadharane and Akshataropana.',
    ],
    preWeddingRitual: {
      titleKn: 'ಶ್ರೀಗುರುದೇವತಕಾರ್ಯ',
      titleEn: 'Sri Gurudevata Karya',
      dateKn: '28-12-2026, ಸೋಮವಾರ',
      dateEn: 'Monday, 28 December 2026',
      panchangaKn: 'ಮಾರ್ಗಶಿರ ಬ||5',
      panchangaEn: 'Margashira Bahula Panchami',
    },
    closingRequestLinesKn: [
      'ಇವರ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವವನ್ನು',
      'ಬಳ್ಳಾರಿ ಜಿಲ್ಲೆ ಕುರುಗೋಡು ಪಟ್ಟಣದ',
      'ಶ್ರೀ ರಾಘವಾಂಕ ಪಂಡಿತಾರಾಧ್ಯ ಶಿವಾಚಾರ್ಯ ಮಹಾಸ್ವಾಮಿಗಳ ಕಲ್ಯಾಣ ಮಂಟಪದಲ್ಲಿ',
      'ನೇರವೇರಿಸಲು ಗುರು-ಹಿರಿಯರು ನಿಶ್ಚಯಿಸಿರುತ್ತಾರೆ. ಕಾರಣ ತಾವುಗಳು ಈ ಶುಭ ಮಂಗಳ ಕಾರ್ಯಕ್ಕೆ ಸಹ-ಕುಟುಂಬ ಸಹ-ಪರಿವಾರ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ನೂತನ ವಧು- ವರರಿಗೆ ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ವಿನಂತಿ.',
    ],
    closingRequestLinesEn: [
      'Our Gurus and elders have joyously arranged their auspicious Wedding Ceremony',
      'at Kurugodu Town, Ballari District,',
      'Sri Raghavanka Panditaradhya Shivacharya Mahaswamigala Kalyana Mantapa.',
      'We cordially request the honour of your gracious presence along with your family and loved ones to shower your heartfelt blessings upon the newlyweds.',
    ],
  },

  countdown: {
    muhurthaStartIso: '2026-12-30T04:30:00+05:30',
    muhurthaEndIso: '2026-12-30T05:25:00+05:30',
    receptionStartIso: '2027-01-02T12:00:00+05:30',
    titleKn: 'ಶುಭ ಮುಹೂರ್ತಕ್ಕೆ ಉಳಿದ ಸಮಯ',
    titleEn: 'Countdown to the Auspicious Muhurtha',
    dateCaptionKn: '30-12-2026 ಬುಧವಾರ · ಬೆಳಿಗ್ಗೆ 4:30 ರಿಂದ 5:25 ರ ವರೆಗೆ (ಭಾರತೀಯ ಕಾಲಮಾನ)',
    dateCaptionEn: 'Wednesday, 30 December 2026 · 4:30 AM – 5:25 AM IST (Asia/Kolkata)',
    duringMuhurthaKn: 'ಶುಭ ಬ್ರಾಹ್ಮಿ ಮುಹೂರ್ತ ಪ್ರಾರಂಭವಾಗಿದೆ — ವಧು-ವರರಿಗೆ ಶುಭವಾಗಲಿ!',
    duringMuhurthaEn: 'The auspicious Brahmi Muhurtha is underway. May the couple be eternally blessed.',
    afterWeddingKn: 'ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವವು ಮಂಗಳಕರವಾಗಿ ಸಂಪನ್ನಗೊಂಡಿದೆ',
    afterWeddingEn: 'The wedding ceremony has joyously commenced. We look forward to welcoming you at the Reception on 2 January 2027.',
    afterAllKn: 'ನೂತನ ದಂಪತಿಗಳಿಗೆ ಹೃತ್ಪೂರ್ವಕ ಶುಭಾಶಯಗಳು',
    afterAllEn: 'With gratitude for your blessings and gracious presence.',
  },

  ceremonies: {
    sectionTitleKn: 'ವಿವಾಹ ಮತ್ತು ಆರತಕ್ಷತೆ ವಿವರಗಳು',
    sectionTitleEn: 'Wedding & Reception Details',
    sectionSubtitleKn: 'ತಮ್ಮ ಕುಟುಂಬ ಸಮೇತ ಈ ಎರಡೂ ಶುಭ ಸಮಾರಂಭಗಳಿಗೆ ಆಗಮಿಸಿ ವಧು-ವರರನ್ನು ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ವಿನಂತಿ',
    sectionSubtitleEn: 'We warmly invite you and your family to bless the couple on both auspicious occasions',
    wedding: {
      id: 'wedding',
      titleKn: 'ವಿವಾಹ ಮಹೋತ್ಸವ',
      titleEn: 'Wedding Ceremony',
      subtitleKn: '-: ವಿವಾಹ ಮುಹೂರ್ತ :-',
      subtitleEn: 'Auspicious Muhurtha',
      dateKn: '30-12-2026',
      dateEn: '30 December 2026',
      dayKn: 'ಬುಧವಾರ',
      dayEn: 'Wednesday',
      timeKn: 'ಬೆಳಿಗ್ಗೆ: 4-30 ರಿಂದ 5-25 ರ ವರೆಗೆ',
      timeEn: '4:30 AM – 5:25 AM',
      muhurthaNoteKn: 'ಉದಯ ಪೂರ್ವ ಬ್ರಾಹ್ಮಿ ಶುಭ ಮೂಹೂರ್ತದಲ್ಲಿ ಮಾಂಗಲ್ಯಧಾರಣೆ ವ.ಅಕ್ಷತಾರೋಪಣ',
      muhurthaNoteEn: 'Pre-dawn Brahmi Muhurtha — Mangalyadharane & Akshataropana',
      venueNameKn: 'ಶ್ರೀ ರಾಘವಾಂಕ ಪಂಡಿತಾರಾಧ್ಯ ಶಿವಾಚಾರ್ಯ ಮಹಾಸ್ವಾಮಿಗಳ ಕಲ್ಯಾಣ ಮಂಟಪ',
      venueNameEn: 'Sri Raghavanka Panditaradhya Shivacharya Mahaswamigala Kalyana Mantapa',
      venueAddressKn: 'ಕುರುಗೋಡು, ಬಳ್ಳಾರಿ ಜಿ||',
      venueAddressEn: 'Kurugodu, Ballari District, Karnataka',
      mapsSearchQuery:
        'Sri Raghavanka Panditaradhya Shivacharya Mahaswamigala Kalyana Mantapa, Kurugodu, Ballari District, Karnataka',
      calendarStartIso: '20261230T043000',
      calendarEndIso: '20261230T060000',
      calendarDescription:
        'Wedding of Gowthami (Poorvika) & Nandeesh Kumar H.M. — Auspicious Brahmi Muhurtha: 4:30 AM to 5:25 AM IST.',
    } satisfies CeremonyDetail,

    reception: {
      id: 'reception',
      titleKn: 'ಆರತಕ್ಷತೆ',
      titleEn: 'Wedding Reception',
      subtitleKn: '-: ಆರತಕ್ಷತೆ :-',
      subtitleEn: 'Aratakshate Reception',
      dateKn: '02-01-2027',
      dateEn: '2 January 2027',
      dayKn: 'ಶನಿವಾರ',
      dayEn: 'Saturday',
      timeKn: 'ಮಧ್ಯಾಹ್ನ: 12-00',
      timeEn: '12:00 PM (Noon)',
      venueNameKn: 'ಶ್ರೀ ರಾಘವೇಂದ್ರಸ್ವಾಮಿ ಕಲ್ಯಾಣ ಮಂಟಪ',
      venueNameEn: 'Sri Raghavendraswami Kalyana Mantapa',
      venueAddressKn: 'ಕಂಪ್ಲಿ, ಬಳ್ಳಾರಿ ಜಿ||',
      venueAddressEn: 'Kampli, Ballari District, Karnataka',
      mapsSearchQuery: 'Sri Raghavendraswami Kalyana Mantapa, Kampli, Ballari District, Karnataka',
      calendarStartIso: '20270102T120000',
      calendarEndIso: '20270102T153000',
      calendarDescription:
        'Wedding Reception (Aratakshate) of Gowthami (Poorvika) & Nandeesh Kumar H.M. — 12:00 PM Noon IST at Sri Raghavendraswami Kalyana Mantapa, Kampli.',
    } satisfies CeremonyDetail,
  },

  religiousLeaders: [
    {
      nameKn: 'ಶ್ರೀ ಶ್ರೀ ಶ್ರೀ 1008 ಜಗದ್ಗುರು ಡಾ|| ಚನ್ನಸಿದ್ದರಾಮ ಪಂಡಿತಾರಾಧ್ಯ ಶಿವಾಚಾರ್ಯ ಮಹಾಸ್ವಾಮಿಗಳು',
      seatOrPlaceKn: 'ಶ್ರೀಶೈಲ ಪೀಠ',
      nameEn: 'Sri Sri Sri 1008 Jagadguru Dr. Channasiddarama Panditaradhya Shivacharya Mahaswamigalu',
      seatOrPlaceEn: 'Srisaila Peetha',
    },
    {
      nameKn: 'ಶ್ರೀ ಷ|| ಬ್ರ|| ಅಭಿನವ ಸಿದ್ಧಲಿಂಗ ಶಿವಾಚಾರ್ಯ ಮಹಾಸ್ವಾಮಿಗಳು',
      seatOrPlaceKn: 'ಪಂಚವಣಗಿಮಠ ಹರಗಿನಡೋಣಿ',
      nameEn: 'Sri Sha. Bra. Abhinava Siddhalinga Shivacharya Mahaswamigalu',
      seatOrPlaceEn: 'Panchavanagi Matha, Haraginadoni',
    },
    {
      nameKn: 'ಶ್ರೀ ಪರಮಪೂಜ್ಯ ಶ್ರೀ ನೀಲಕಂಠಾರ್ಯ ತಾತನವರು',
      seatOrPlaceKn: 'ಸುಕ್ಷೇತ್ರ ಗುಡದೂರು',
      nameEn: 'Sri Paramapoojya Sri Neelakantharya Tatanavaru',
      seatOrPlaceEn: 'Sukshetra Gudaduru',
    },
    {
      nameKn: 'ಶ್ರೀ ಪರಮಪೂಜ್ಯ ಶ್ರೀ ದೊಡ್ಡಬಸವಾರ್ಯ ತಾತನವರು',
      seatOrPlaceKn: 'ಸುಕ್ಷೇತ್ರ ಸಜ್ಜಲಗುಡ್ಡ, ಕಂಬಳಿಹಾಳ',
      nameEn: 'Sri Paramapoojya Sri Doddabasavarya Tatanavaru',
      seatOrPlaceEn: 'Sukshetra Sajjalagudda, Kambalihala',
    },
  ] satisfies ReligiousLeader[],

  hosts: {
    sectionTitleKn: 'ತಮ್ಮ ಆಗಮನಾಭಿಲಾಷಿಗಳು',
    sectionTitleEn: 'With Warm Regards & Cordial Invitation From',
    coverFromLabelKn: 'ಇವರಿಂದ',
    linesKn: [
      'ಶ್ರೀಮತಿ ಲಿಂ|| ಲಲಿತಮ್ಮ ಶ್ರೀಮತಿ ದ್ರಾಕ್ಷಯಣಿ ಶ್ರೀ ಕೆ.ಎಂ. ಸತ್ಯಶಂಕ್ರಯ್ಯ',
      'ಶ್ರೀಮತಿ ಪೂಜಾ ಶ್ರೀ ಕೆ.ಎಂ. ವಾಗೀಶ',
      'ಚಿ|| ಕೆ.ಎಂ. ತೇಜಮೂರ್ತಿ',
    ],
    linesEn: [
      'Smt. (Late) Lalithamma, Smt. Drakshayani & Sri K.M. Satyashankrayya',
      'Smt. Pooja & Sri K.M. Vageesha',
      'Chi. K.M. Tejamurthy',
    ],
    addressKn: 'ಕಂಪ್ಲಿ, ಕಂಪ್ಲಿ ತಾ|| ಬಳ್ಳಾರಿ ಜಿ||',
    addressEn: 'Kampli, Kampli Taluk, Ballari District',
    phones: ['8792071215', '9880788481'],
    phonesDisplayKn: 'ಮೊ: 8792071215, 9880788481',
    phonesDisplayEn: 'Mob: 8792071215, 9880788481',
  },

  welcomingFamily: {
    sectionTitleKn: 'ತಮ್ಮ ಸುಖಾಗಮನ ಬಯಸುವವರು',
    sectionTitleEn: 'Awaiting Your Gracious Presence',
    membersKn: [
      'ಶ್ರೀ ಕೆ.ಎಂ.ಪರಮೇಶ್ವರಯ್ಯ ಕಂಪ್ಲಿ',
      'ಶ್ರೀಮತಿ ಕೆ.ಎಂ.ತಿಪ್ಪಮ್ಮ ವಿರುಪಾಕ್ಷಯ್ಯ ಕಂಪ್ಲಿ',
      'ಶ್ರೀ ಕೆ.ಎಂ. ಯರ್ರಿಸ್ವಾಮಿ ಕಂಪ್ಲಿ',
      'ಶ್ರೀಮತಿ ಕೆ.ಎಂ. ಶಂಕ್ರಮ್ಮ ಪಂಪಯ್ಯಸ್ವಾಮಿ ಕಂಪ್ಲಿ',
      'ಶ್ರೀಮತಿ ಜಿ.ಎಂ.ಗೌರಮ್ಮ ಮರಿಸ್ವಾಮಿ ಗೆಣಿಕಿಹಾಳ್',
      'ಶ್ರೀ ಕೆ.ಎಂ.ದೊಡ್ಡಶಿವಪ್ಪ ಕಂಪ್ಲಿ',
      'ಶ್ರೀ ಕೆ.ಎಂ.ಸಣ್ಣಶಿವಪ್ಪ ಕಂಪ್ಲಿ',
      'ಶ್ರೀ ಟಿ.ಎಂ.ನಾಗಯ್ಯಸ್ವಾಮಿ, ಕಂಪ್ಲಿ',
      'ಶ್ರೀಮತಿ ಸುಮಂಗಲಮ್ಮ ರುದ್ರಯ್ಯಸ್ವಾಮಿ ಕನಕಗಿರಿ',
      'ಶ್ರೀ ಹೆಚ್.ಎಂ. ಮಲ್ಲೇಶಯ್ಯಸ್ವಾಮಿ, ದೇವಸಮುದ್ರ',
      'ಶ್ರೀಮತಿ ಟಿ.ಎಂ.ಅಕ್ಕಮಹಾದೇವಿ ದೇವಸಮುದ್ರ',
      'ಶ್ರೀ ವಿ.ಎಂ. ಶಿವಪ್ರಕಾಶ ಬಳ್ಳಾರಿ',
      'ಶ್ರೀ ಎನ್.ಎಂ.ಚಂದ್ರಮೌಳಿ ಕುಡತಿನಿ',
      'ಶ್ರೀ ಎನ್.ಎಂ. ಗಂಗಾಧರ ಕುಡತಿನಿ',
      'ಶ್ರೀ ಎನ್.ಎಂ. ಸುರೇಶ ಕುಡತಿನಿ',
    ],
    membersEn: [
      'Sri K.M. Parameshwarayya, Kampli',
      'Smt. K.M. Thippamma Virupakshayya, Kampli',
      'Sri K.M. Yerriswamy, Kampli',
      'Smt. K.M. Shankramma Pampayyaswamy, Kampli',
      'Smt. G.M. Gowramma Mariswamy, Genikihal',
      'Sri K.M. Doddashivappa, Kampli',
      'Sri K.M. Sannashivappa, Kampli',
      'Sri T.M. Nagayyaswamy, Kampli',
      'Smt. Sumangalamma Rudrayyaswamy, Kanakagiri',
      'Sri H.M. Malleshayyaswamy, Devasamudra',
      'Smt. T.M. Akkamahadevi, Devasamudra',
      'Sri V.M. Shivaprakasha, Ballari',
      'Sri N.M. Chandramouli, Kudatini',
      'Sri N.M. Gangadhara, Kudatini',
      'Sri N.M. Suresha, Kudatini',
    ],
    communityLineKn: 'ವೀರಶೈವ ಸಮಾಜದವರು, ಬಂಧು ಬಳಗದವರು',
    communityLineEn: 'Veerashaiva Samaja Members, Relatives & Friends',
  },
};

export function getGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getGoogleDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function downloadIcsFile(ceremony: CeremonyDetail): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shubha Vivaha//Kondanayakanahalli Matha Family//KN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `SUMMARY:${ceremony.titleEn} — Gowthami (Poorvika) & Nandeesh Kumar H.M.`,
    `DTSTART;TZID=Asia/Kolkata:${ceremony.calendarStartIso}`,
    `DTEND;TZID=Asia/Kolkata:${ceremony.calendarEndIso}`,
    `LOCATION:${ceremony.venueNameEn}, ${ceremony.venueAddressEn}`,
    `DESCRIPTION:${ceremony.calendarDescription}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ceremony.id}-gowthami-nandeesh.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
