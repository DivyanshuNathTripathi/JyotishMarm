/**
 * English and Hindi text for the Kundli report and matchmaking.
 * The API returns English names (e.g. "Jupiter", "Pushya"); `name(kind, value, lang)` translates them.
 */

const NAMES = {
  planet: {
    Sun: "सूर्य", Moon: "चंद्र", Mars: "मंगल", Mercury: "बुध", Jupiter: "गुरु", Venus: "शुक्र", Saturn: "शनि", Rahu: "राहु", Ketu: "केतु",
  },
  planetShort: {
    en: { Sun: "Su", Moon: "Mo", Mars: "Ma", Mercury: "Me", Jupiter: "Ju", Venus: "Ve", Saturn: "Sa", Rahu: "Ra", Ketu: "Ke" },
    hi: { Sun: "सू", Moon: "चं", Mars: "मं", Mercury: "बु", Jupiter: "गु", Venus: "शु", Saturn: "श", Rahu: "रा", Ketu: "के" },
  },
  sign: {
    Aries: "मेष", Taurus: "वृषभ", Gemini: "मिथुन", Cancer: "कर्क", Leo: "सिंह", Virgo: "कन्या",
    Libra: "तुला", Scorpio: "वृश्चिक", Sagittarius: "धनु", Capricorn: "मकर", Aquarius: "कुंभ", Pisces: "मीन",
  },
  nakshatra: {
    Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका", Rohini: "रोहिणी", Mrigashira: "मृगशिरा", Ardra: "आर्द्रा",
    Punarvasu: "पुनर्वसु", Pushya: "पुष्य", Ashlesha: "आश्लेषा", Magha: "मघा", "Purva Phalguni": "पूर्वा फाल्गुनी",
    "Uttara Phalguni": "उत्तरा फाल्गुनी", Hasta: "हस्त", Chitra: "चित्रा", Swati: "स्वाती", Vishakha: "विशाखा",
    Anuradha: "अनुराधा", Jyeshtha: "ज्येष्ठा", Mula: "मूल", "Purva Ashadha": "पूर्वाषाढ़ा", "Uttara Ashadha": "उत्तराषाढ़ा",
    Shravana: "श्रवण", Dhanishta: "धनिष्ठा", Shatabhisha: "शतभिषा", "Purva Bhadrapada": "पूर्वाभाद्रपद",
    "Uttara Bhadrapada": "उत्तराभाद्रपद", Revati: "रेवती",
  },
  tithi: {
    Pratipada: "प्रतिपदा", Dwitiya: "द्वितीया", Tritiya: "तृतीया", Chaturthi: "चतुर्थी", Panchami: "पंचमी", Shashthi: "षष्ठी",
    Saptami: "सप्तमी", Ashtami: "अष्टमी", Navami: "नवमी", Dashami: "दशमी", Ekadashi: "एकादशी", Dwadashi: "द्वादशी",
    Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी", Purnima: "पूर्णिमा", Amavasya: "अमावस्या",
  },
  paksha: { Shukla: "शुक्ल", Krishna: "कृष्ण" },
  vara: {
    Sunday: "रविवार", Monday: "सोमवार", Tuesday: "मंगलवार", Wednesday: "बुधवार", Thursday: "गुरुवार", Friday: "शुक्रवार", Saturday: "शनिवार",
  },
  yoga: {
    Vishkumbha: "विष्कुम्भ", Priti: "प्रीति", Ayushman: "आयुष्मान", Saubhagya: "सौभाग्य", Shobhana: "शोभन", Atiganda: "अतिगण्ड",
    Sukarma: "सुकर्मा", Dhriti: "धृति", Shula: "शूल", Ganda: "गण्ड", Vriddhi: "वृद्धि", Dhruva: "ध्रुव", Vyaghata: "व्याघात",
    Harshana: "हर्षण", Vajra: "वज्र", Siddhi: "सिद्धि", Vyatipata: "व्यतीपात", Variyana: "वरीयान", Parigha: "परिघ", Shiva: "शिव",
    Siddha: "सिद्ध", Sadhya: "साध्य", Shubha: "शुभ", Shukla: "शुक्ल", Brahma: "ब्रह्म", Indra: "इन्द्र", Vaidhriti: "वैधृति",
  },
  karana: {
    Bava: "बव", Balava: "बालव", Kaulava: "कौलव", Taitila: "तैतिल", Garaja: "गर", Vanija: "वणिज", Vishti: "विष्टि",
    Kimstughna: "किंस्तुघ्न", Shakuni: "शकुनि", Chatushpada: "चतुष्पद", Naga: "नाग",
  },
  dignity: {
    en: { exalted: "Exalted", debilitated: "Debilitated", own: "Own sign", friend: "Friendly", neutral: "Neutral", enemy: "Enemy sign" },
    hi: { exalted: "उच्च", debilitated: "नीच", own: "स्वराशि", friend: "मित्र राशि", neutral: "सम राशि", enemy: "शत्रु राशि" },
  },
  varga: {
    en: { D1: "Lagna (D1)", D2: "Hora (D2)", D3: "Drekkana (D3)", D7: "Saptamsa (D7)", D9: "Navamsa (D9)", D10: "Dasamsa (D10)", D12: "Dwadasamsa (D12)" },
    hi: { D1: "लग्न (D1)", D2: "होरा (D2)", D3: "द्रेष्काण (D3)", D7: "सप्तांश (D7)", D9: "नवांश (D9)", D10: "दशमांश (D10)", D12: "द्वादशांश (D12)" },
  },
  koota: {
    en: { varna: "Varna", vashya: "Vashya", tara: "Tara", yoni: "Yoni", graha_maitri: "Graha Maitri", gana: "Gana", bhakoot: "Bhakoot", nadi: "Nadi" },
    hi: { varna: "वर्ण", vashya: "वश्य", tara: "तारा", yoni: "योनि", graha_maitri: "ग्रह मैत्री", gana: "गण", bhakoot: "भकूट", nadi: "नाड़ी" },
  },
  attribute: {
    Deva: "देव", Manushya: "मनुष्य", Rakshasa: "राक्षस", Adi: "आदि", Madhya: "मध्य", Antya: "अन्त्य",
    Brahmin: "ब्राह्मण", Kshatriya: "क्षत्रिय", Vaishya: "वैश्य", Shudra: "शूद्र",
    Chatushpada: "चतुष्पद", Manava: "मानव", Jalachara: "जलचर", Vanachara: "वनचर", Keeta: "कीट",
    Horse: "अश्व", Elephant: "गज", Sheep: "मेष", Serpent: "सर्प", Dog: "श्वान", Cat: "मार्जार", Rat: "मूषक",
    Cow: "गौ", Buffalo: "महिष", Tiger: "व्याघ्र", Deer: "मृग", Monkey: "वानर", Mongoose: "नकुल", Lion: "सिंह",
  },
};

/** Translate an English name from the API. Unknown values are returned unchanged. */
export function name(kind, value, lang) {
  if (value === null || value === undefined) return "";
  const table = NAMES[kind];
  if (!table) return value;
  if (table.en && table.hi) return table[lang]?.[value] ?? value;
  return lang === "hi" ? table[value] ?? value : value;
}

// Attributes in matching can be planets, signs or nakshatras as well.
export function attribute(value, lang) {
  if (lang !== "hi") return value;
  return NAMES.attribute[value] ?? NAMES.planet[value] ?? NAMES.sign[value] ?? NAMES.nakshatra[value] ?? value;
}

export const planetShort = (planet, lang) => NAMES.planetShort[lang]?.[planet] ?? planet.slice(0, 2);

const TEXT = {
  en: {
    "kundli.title": "Kundli Report",
    "kundli.subtitle": "Your complete Vedic birth chart: planets, divisional charts, dasha periods, doshas, yogas and Ashtakavarga.",
    "kundli.generate": "Generate Kundli",
    "kundli.generating": "Calculating your Kundli…",
    "kundli.new": "New Kundli",
    "kundli.download": "Download PDF",
    "kundli.language": "Language",
    "form.name": "Full name", "form.dob": "Date of birth", "form.tob": "Time of birth", "form.pob": "Place of birth",
    "form.tobHint": "Leave empty if unknown. We will use 12:00 noon and house positions may be less accurate.",
    "section.basic": "Birth details", "section.panchang": "Panchang at birth", "section.charts": "Birth charts",
    "section.planets": "Planetary positions", "section.vargas": "Divisional charts", "section.dasha": "Vimshottari Dasha",
    "section.doshas": "Doshas", "section.yogas": "Yogas", "section.ashtakavarga": "Ashtakavarga", "section.ai": "AI reading",
    "basic.name": "Name", "basic.date": "Date of birth", "basic.time": "Time of birth", "basic.place": "Place of birth",
    "basic.timezone": "Time zone", "basic.coords": "Coordinates", "basic.ayanamsa": "Ayanamsa", "basic.lagna": "Ascendant (Lagna)",
    "basic.rashi": "Moon sign (Rashi)", "basic.sunSign": "Sun sign", "basic.timeUnknown": "Not known (12:00 used)",
    "panchang.vara": "Weekday", "panchang.tithi": "Tithi", "panchang.nakshatra": "Nakshatra", "panchang.yoga": "Yoga",
    "panchang.karana": "Karana", "panchang.paksha": "Paksha", "panchang.sunrise": "Sunrise",
    "table.planet": "Planet", "table.sign": "Sign", "table.degree": "Degree", "table.house": "House", "table.nakshatra": "Nakshatra",
    "table.pada": "Pada", "table.lord": "Nakshatra lord", "table.dignity": "Dignity", "table.retro": "R = retrograde",
    "dasha.current": "Running now", "dasha.balance": "Dasha balance at birth", "dasha.maha": "Mahadasha", "dasha.antar": "Antardasha",
    "dasha.pratyantar": "Pratyantar", "dasha.from": "From", "dasha.to": "To", "dasha.years": "years", "dasha.showAntar": "Show antardashas",
    "dasha.intro": "Vimshottari dasha divides a 120-year life cycle into planetary periods. The planet ruling the current period colours that phase of life.",
    "dosha.present": "Present", "dosha.absent": "Not present", "dosha.mild": "Mild", "dosha.high": "Present",
    "dosha.cancelled": "Present but cancelled", "dosha.periods": "Sade Sati periods in your life",
    "dosha.current": "now", "dosha.marsFrom": "Mars from Lagna / Moon / Venus: house",
    "yoga.none": "None of the common classical yogas we check for are formed in this chart.",
    "yoga.intro": "Yogas are planetary combinations that classical texts link to particular strengths in life.",
    "av.intro": "Sarvashtakavarga shows the strength of each sign out of 56 bindus. Signs with 28 or more are generally supportive; transits through them tend to go well.",
    "av.sarva": "Sarvashtakavarga (total)", "av.bhinna": "Bhinnashtakavarga (per planet)", "av.strong": "strong", "av.weak": "weak",
    "ai.intro": "Get a written interpretation of this chart, generated by AI from the positions above.",
    "ai.button": "Get AI reading", "ai.loading": "Writing your reading…", "ai.personality": "Personality", "ai.career": "Career",
    "ai.love": "Love & marriage", "ai.health": "Health", "ai.remedies": "Remedies",
    "disclaimer": "Astrology offers guidance for reflection, not certainty. It is not medical, legal or financial advice.",
    "match.boy": "Boy's details", "match.girl": "Girl's details", "match.title": "Guna Milan", "match.koota": "Koota",
    "match.points": "Points", "match.total": "Total", "match.manglik": "Manglik check", "match.manglikOk": "Manglik status is compatible.",
    "match.manglikBad": "Only one partner is Manglik. Many families consult an astrologer about this before deciding.",
    "match.nadiDosha": "Nadi dosha: both have the same Nadi. Traditionally this is taken seriously; there are recognised exceptions an astrologer can check.",
    "match.bhakootDosha": "Bhakoot dosha: the Moon signs are in a 2-12, 5-9 or 6-8 relationship.",
    "verdict.excellent": "Excellent match", "verdict.very_good": "Very good match", "verdict.good": "Acceptable match", "verdict.not_recommended": "Below the recommended 18 points",
  },
  hi: {
    "kundli.title": "कुंडली रिपोर्ट",
    "kundli.subtitle": "आपकी संपूर्ण वैदिक जन्म कुंडली: ग्रह, वर्ग कुंडलियाँ, दशा, दोष, योग और अष्टकवर्ग।",
    "kundli.generate": "कुंडली बनाएं",
    "kundli.generating": "आपकी कुंडली की गणना हो रही है…",
    "kundli.new": "नई कुंडली",
    "kundli.download": "PDF डाउनलोड करें",
    "kundli.language": "भाषा",
    "form.name": "पूरा नाम", "form.dob": "जन्म तिथि", "form.tob": "जन्म समय", "form.pob": "जन्म स्थान",
    "form.tobHint": "पता न हो तो खाली छोड़ें। हम दोपहर 12:00 मानेंगे, जिससे भावों की स्थिति कम सटीक हो सकती है।",
    "section.basic": "जन्म विवरण", "section.panchang": "जन्म के समय पंचांग", "section.charts": "जन्म कुंडली",
    "section.planets": "ग्रह स्थिति", "section.vargas": "वर्ग कुंडलियाँ", "section.dasha": "विंशोत्तरी दशा",
    "section.doshas": "दोष", "section.yogas": "योग", "section.ashtakavarga": "अष्टकवर्ग", "section.ai": "AI फलादेश",
    "basic.name": "नाम", "basic.date": "जन्म तिथि", "basic.time": "जन्म समय", "basic.place": "जन्म स्थान",
    "basic.timezone": "समय क्षेत्र", "basic.coords": "अक्षांश / देशांतर", "basic.ayanamsa": "अयनांश", "basic.lagna": "लग्न",
    "basic.rashi": "चंद्र राशि", "basic.sunSign": "सूर्य राशि", "basic.timeUnknown": "ज्ञात नहीं (12:00 माना गया)",
    "panchang.vara": "वार", "panchang.tithi": "तिथि", "panchang.nakshatra": "नक्षत्र", "panchang.yoga": "योग",
    "panchang.karana": "करण", "panchang.paksha": "पक्ष", "panchang.sunrise": "सूर्योदय",
    "table.planet": "ग्रह", "table.sign": "राशि", "table.degree": "अंश", "table.house": "भाव", "table.nakshatra": "नक्षत्र",
    "table.pada": "पद", "table.lord": "नक्षत्र स्वामी", "table.dignity": "स्थिति", "table.retro": "R = वक्री",
    "dasha.current": "वर्तमान", "dasha.balance": "जन्म के समय शेष दशा", "dasha.maha": "महादशा", "dasha.antar": "अंतर्दशा",
    "dasha.pratyantar": "प्रत्यंतर", "dasha.from": "से", "dasha.to": "तक", "dasha.years": "वर्ष", "dasha.showAntar": "अंतर्दशा देखें",
    "dasha.intro": "विंशोत्तरी दशा 120 वर्ष के जीवन चक्र को ग्रहों की अवधियों में बाँटती है। वर्तमान दशा का ग्रह जीवन के उस चरण को प्रभावित करता है।",
    "dosha.present": "उपस्थित", "dosha.absent": "उपस्थित नहीं", "dosha.mild": "हल्का", "dosha.high": "उपस्थित",
    "dosha.cancelled": "उपस्थित, पर भंग", "dosha.periods": "आपके जीवन में साढ़े साती की अवधियाँ",
    "dosha.current": "अभी", "dosha.marsFrom": "लग्न / चंद्र / शुक्र से मंगल: भाव",
    "yoga.none": "जिन प्रमुख शास्त्रीय योगों की हम जाँच करते हैं, उनमें से कोई इस कुंडली में नहीं बनता।",
    "yoga.intro": "योग ग्रहों के ऐसे संयोग हैं जिन्हें शास्त्र जीवन की विशेष क्षमताओं से जोड़ते हैं।",
    "av.intro": "सर्वाष्टकवर्ग 56 में से प्रत्येक राशि का बल दिखाता है। 28 या अधिक बिंदु वाली राशियाँ सामान्यतः शुभ होती हैं।",
    "av.sarva": "सर्वाष्टकवर्ग (कुल)", "av.bhinna": "भिन्नाष्टकवर्ग (प्रत्येक ग्रह)", "av.strong": "बलवान", "av.weak": "निर्बल",
    "ai.intro": "ऊपर दी गई ग्रह स्थिति के आधार पर AI द्वारा लिखा गया फलादेश पाएं।",
    "ai.button": "AI फलादेश पाएं", "ai.loading": "आपका फलादेश लिखा जा रहा है…", "ai.personality": "व्यक्तित्व", "ai.career": "करियर",
    "ai.love": "प्रेम और विवाह", "ai.health": "स्वास्थ्य", "ai.remedies": "उपाय",
    "disclaimer": "ज्योतिष चिंतन के लिए मार्गदर्शन देता है, निश्चितता नहीं। यह चिकित्सा, कानूनी या वित्तीय सलाह नहीं है।",
    "match.boy": "वर का विवरण", "match.girl": "वधू का विवरण", "match.title": "गुण मिलान", "match.koota": "कूट",
    "match.points": "अंक", "match.total": "कुल", "match.manglik": "मांगलिक मिलान", "match.manglikOk": "मांगलिक स्थिति अनुकूल है।",
    "match.manglikBad": "केवल एक पक्ष मांगलिक है। निर्णय से पहले कई परिवार इस पर ज्योतिषी से परामर्श लेते हैं।",
    "match.nadiDosha": "नाड़ी दोष: दोनों की नाड़ी एक है। परंपरा में इसे गंभीर माना जाता है; कुछ मान्य अपवाद हैं जिन्हें ज्योतिषी देख सकते हैं।",
    "match.bhakootDosha": "भकूट दोष: चंद्र राशियाँ 2-12, 5-9 या 6-8 के संबंध में हैं।",
    "verdict.excellent": "उत्तम मिलान", "verdict.very_good": "बहुत अच्छा मिलान", "verdict.good": "स्वीकार्य मिलान", "verdict.not_recommended": "अनुशंसित 18 अंकों से कम",
  },
};

export function t(key, lang) {
  return TEXT[lang]?.[key] ?? TEXT.en[key] ?? key;
}

/** Descriptions of doshas and yogas, by id. */
export const EXPLAIN = {
  en: {
    manglik: { title: "Manglik (Mangal) Dosha", text: "Formed when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house. Traditionally checked before marriage, as it is said to bring intensity and friction to partnerships. It is considered cancelled when Mars is in its own or exalted sign, and its effect is usually balanced when both partners are Manglik.", remedy: "Common remedies: Hanuman Chalisa on Tuesdays, fasting on Tuesdays, and Mangal shanti puja." },
    kaal_sarp: { title: "Kaal Sarp Dosha", text: "Formed when all seven planets lie on one side of the Rahu–Ketu axis. It is associated with sudden ups and downs and delays that ease with persistent effort.", remedy: "Common remedies: Kaal Sarp shanti puja, worship of Lord Shiva, and chanting the Maha Mrityunjaya mantra." },
    sade_sati: { title: "Shani Sade Sati", text: "The 7½ years when Saturn transits the sign before, the sign of, and the sign after your Moon sign. A period of responsibility, hard work and lasting lessons. Dhaiya (Saturn in the 4th or 8th from the Moon) is a shorter 2½-year phase with a similar tone.", remedy: "Common remedies: Shani mantra on Saturdays, offering mustard oil, helping the needy, and Hanuman worship." },
    pitra: { title: "Pitra Dosha", text: "Commonly read from the Sun joined with Rahu or Ketu, or a node in the 9th house of fortune and ancestors. It is linked with obstacles that are eased by honouring one's ancestors.", remedy: "Common remedies: Shraddha and tarpan during Pitru Paksha, and feeding the needy in ancestors' names." },
    phases: { rising: "Rising phase (Saturn in the 12th from Moon)", peak: "Peak phase (Saturn over the Moon sign)", setting: "Setting phase (Saturn in the 2nd from Moon)" },
    dhaiya: { kantaka: "Kantaka Shani (Saturn in the 4th from Moon) is running now.", ashtama: "Ashtama Shani (Saturn in the 8th from Moon) is running now." },
    reasons: { sun_with_rahu: "Sun with Rahu", sun_with_ketu: "Sun with Ketu", rahu_in_9th: "Rahu in the 9th house", ketu_in_9th: "Ketu in the 9th house", mars_own_sign: "Mars in its own sign", mars_exalted: "Mars exalted" },
    yogas: {
      gajakesari: { title: "Gajakesari Yoga", text: "Jupiter in a kendra from the Moon. Brings wisdom, reputation and the ability to overcome difficulties." },
      budhaditya: { title: "Budhaditya Yoga", text: "Sun and Mercury together. Sharp intellect, good communication and success in learning." },
      chandra_mangala: { title: "Chandra-Mangala Yoga", text: "Moon and Mars together. Drive and enterprise, especially in earning money." },
      mahapurusha_ruchaka: { title: "Ruchaka Yoga", text: "Mars strong in a kendra. Courage, leadership and physical strength." },
      mahapurusha_bhadra: { title: "Bhadra Yoga", text: "Mercury strong in a kendra. Intelligence, eloquence and business sense." },
      mahapurusha_hamsa: { title: "Hamsa Yoga", text: "Jupiter strong in a kendra. Righteousness, wisdom and respect from others." },
      mahapurusha_malavya: { title: "Malavya Yoga", text: "Venus strong in a kendra. Comfort, beauty, art and a pleasant married life." },
      mahapurusha_sasa: { title: "Sasa Yoga", text: "Saturn strong in a kendra. Authority, discipline and success through persistence." },
      yogakaraka: { title: "Yogakaraka planet", text: "One planet rules both a kendra and a trikona for your ascendant, making it especially beneficial in its periods." },
      raja: { title: "Raja Yoga", text: "Lords of a kendra and a trikona together. Rise in status, authority and recognition, especially in their dashas." },
      dhana: { title: "Dhana Yoga", text: "Lords of wealth houses joined with lords of fortune. Potential for prosperity and accumulation of wealth." },
      kemadruma: { title: "Kemadruma Yoga", text: "No planet next to the Moon. Can bring periods of loneliness or financial ups and downs; often cancelled by planets in kendras." },
    },
    kemadrumaCancelled: "Cancelled here, as planets occupy kendras.",
  },
  hi: {
    manglik: { title: "मांगलिक दोष", text: "जब मंगल 1, 2, 4, 7, 8 या 12वें भाव में हो तब बनता है। विवाह से पहले परंपरागत रूप से देखा जाता है। मंगल स्वराशि या उच्च का हो तो दोष भंग माना जाता है, और दोनों पक्ष मांगलिक हों तो प्रभाव संतुलित हो जाता है।", remedy: "सामान्य उपाय: मंगलवार को हनुमान चालीसा, मंगलवार का व्रत और मंगल शांति पूजा।" },
    kaal_sarp: { title: "काल सर्प दोष", text: "जब सातों ग्रह राहु-केतु अक्ष के एक ओर हों तब बनता है। इसे अचानक उतार-चढ़ाव और देरी से जोड़ा जाता है, जो निरंतर प्रयास से कम होते हैं।", remedy: "सामान्य उपाय: काल सर्प शांति पूजा, भगवान शिव की आराधना और महामृत्युंजय मंत्र का जाप।" },
    sade_sati: { title: "शनि की साढ़े साती", text: "वह साढ़े सात वर्ष जब शनि आपकी चंद्र राशि से पहले, उसी और उसके बाद की राशि में गोचर करता है। जिम्मेदारी, परिश्रम और स्थायी सीख का समय। ढैय्या (चंद्र से 4थे या 8वें शनि) ढाई वर्ष का ऐसा ही छोटा चरण है।", remedy: "सामान्य उपाय: शनिवार को शनि मंत्र, सरसों का तेल अर्पण, जरूरतमंदों की सहायता और हनुमान उपासना।" },
    pitra: { title: "पितृ दोष", text: "सामान्यतः सूर्य के साथ राहु या केतु, या भाग्य और पूर्वजों के 9वें भाव में राहु/केतु से देखा जाता है। पूर्वजों का सम्मान करने से इसकी बाधाएँ कम मानी जाती हैं।", remedy: "सामान्य उपाय: पितृ पक्ष में श्राद्ध और तर्पण, तथा पूर्वजों के नाम पर अन्नदान।" },
    phases: { rising: "पहला चरण (चंद्र से 12वें शनि)", peak: "दूसरा चरण (चंद्र राशि पर शनि)", setting: "तीसरा चरण (चंद्र से 2रे शनि)" },
    dhaiya: { kantaka: "कंटक शनि (चंद्र से 4थे शनि) अभी चल रहा है।", ashtama: "अष्टम शनि (चंद्र से 8वें शनि) अभी चल रहा है।" },
    reasons: { sun_with_rahu: "सूर्य के साथ राहु", sun_with_ketu: "सूर्य के साथ केतु", rahu_in_9th: "9वें भाव में राहु", ketu_in_9th: "9वें भाव में केतु", mars_own_sign: "मंगल स्वराशि में", mars_exalted: "मंगल उच्च का" },
    yogas: {
      gajakesari: { title: "गजकेसरी योग", text: "चंद्र से केंद्र में गुरु। बुद्धि, प्रतिष्ठा और कठिनाइयों पर विजय की क्षमता।" },
      budhaditya: { title: "बुधादित्य योग", text: "सूर्य और बुध साथ। तीक्ष्ण बुद्धि, अच्छी वाणी और शिक्षा में सफलता।" },
      chandra_mangala: { title: "चंद्र-मंगल योग", text: "चंद्र और मंगल साथ। उद्यम और विशेषकर धन अर्जन में सक्रियता।" },
      mahapurusha_ruchaka: { title: "रुचक योग", text: "केंद्र में बलवान मंगल। साहस, नेतृत्व और शारीरिक बल।" },
      mahapurusha_bhadra: { title: "भद्र योग", text: "केंद्र में बलवान बुध। बुद्धिमत्ता, वाक्पटुता और व्यापार कुशलता।" },
      mahapurusha_hamsa: { title: "हंस योग", text: "केंद्र में बलवान गुरु। धर्मनिष्ठा, ज्ञान और सम्मान।" },
      mahapurusha_malavya: { title: "मालव्य योग", text: "केंद्र में बलवान शुक्र। सुख-सुविधा, सौंदर्य, कला और सुखद वैवाहिक जीवन।" },
      mahapurusha_sasa: { title: "शश योग", text: "केंद्र में बलवान शनि। अधिकार, अनुशासन और धैर्य से सफलता।" },
      yogakaraka: { title: "योगकारक ग्रह", text: "एक ही ग्रह आपके लग्न के लिए केंद्र और त्रिकोण दोनों का स्वामी है, जिससे उसकी दशा विशेष शुभ होती है।" },
      raja: { title: "राज योग", text: "केंद्र और त्रिकोण के स्वामी साथ। पद, अधिकार और मान-सम्मान में वृद्धि, विशेषकर उनकी दशा में।" },
      dhana: { title: "धन योग", text: "धन भावों के स्वामी भाग्य भावों के स्वामियों के साथ। समृद्धि और धन संचय की संभावना।" },
      kemadruma: { title: "केमद्रुम योग", text: "चंद्र के आसपास कोई ग्रह नहीं। अकेलेपन या आर्थिक उतार-चढ़ाव का समय ला सकता है; केंद्र में ग्रह हों तो प्रायः भंग।" },
    },
    kemadrumaCancelled: "यहाँ भंग है, क्योंकि केंद्र में ग्रह हैं।",
  },
};

export function formatDate(iso, lang) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });
}
