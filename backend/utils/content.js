/** Static interpretation text used by the numerology, insights and remedies endpoints. */

function getMulyankMeaning(num) {
  const meanings = {
    1: "Governed by the Sun. Strongly independent, pioneer spirit, natural-born leader, but prone to stubbornness.",
    2: "Governed by the Moon. High intuition, artistic sensibilities, diplomatic communicator, values partnerships.",
    3: "Governed by Jupiter. Expressive, spiritual seeker, outstanding teaching capabilities, friendly and optimistic.",
    4: "Governed by Rahu. Practical, methodical organizer, rebels against traditional norms, determined and unconventional.",
    5: "Governed by Mercury. Quick-witted, extremely adaptable, excellent communicator, thrives on sensory variety.",
    6: "Governed by Venus. Harmonizer, aesthetic designer, strongly loyal in love, family-centric, values comfort.",
    7: "Governed by Ketu. Introspective mystic, analytical thinker, enjoys solitude, deep interest in occult or research.",
    8: "Governed by Saturn. High authority, material executioner, handles profound responsibilities, karmic life path.",
    9: "Governed by Mars. Energetic, humanitarian warrior, courageous, passionate protector, needs action."
  };
  return meanings[num] || "A highly mystical number denoting spiritual guidance and infinite universal patterns.";
}

function getBhagyankMeaning(num) {
  const meanings = {
    1: "Your destiny path is to establish individual authority, lead ventures, and explore raw pioneer avenues.",
    2: "Your destiny path leads through harmony, conflict-resolution, balance, and forming meaningful group alliances.",
    3: "Your destiny lies in creative self-expression, writing, teaching, and spreading positive spiritual philosophies.",
    4: "Your destiny path demands solid groundworks, building enduring foundations, and maintaining integrity through challenges.",
    5: "Your destiny is characterized by constant change, absolute freedom, learning from extensive travel, and versatility.",
    6: "Your destiny revolves around healing others, developing supportive communities, raising families, and cultivating fine arts.",
    7: "Your destiny urges you toward deep scientific research, analyzing metaphysical secrets, and self-realization.",
    8: "Your destiny guides you to control large-scale businesses, balance power structures, and execute financial wisdom.",
    9: "Your destiny is to champion humanitarian causes, practice ultimate selflessness, and inspire global change."
  };
  return meanings[num] || "An illuminated path guiding you towards cosmic evolution and global unity.";
}

function getTailoredRemedies(mulyank, issue) {
  const items = {
    gemstone: mulyank === 1 ? "Ruby (Manik)" : mulyank === 2 ? "Pearl (Moti)" : mulyank === 3 ? "Yellow Sapphire (Pukhraj)" : mulyank === 4 ? "Gomed (Hessonite)" : mulyank === 5 ? "Emerald (Panna)" : mulyank === 6 ? "Diamond / White Sapphire" : mulyank === 7 ? "Cat's Eye (Lehsuniya)" : mulyank === 8 ? "Blue Sapphire (Neelam)" : "Red Coral (Moonga)",
    mantra: mulyank === 1 ? "Om Suryaya Namah" : mulyank === 2 ? "Om Somaya Namah" : mulyank === 3 ? "Om Gram Greem Groum Sah Gurave Namah" : mulyank === 4 ? "Om Rahave Namah" : mulyank === 5 ? "Om Bum Budhaya Namah" : mulyank === 6 ? "Om Shukraya Namah" : mulyank === 7 ? "Om Ketave Namah" : mulyank === 8 ? "Om Sham Shanaishcharaya Namah" : "Om Angarkaya Namah",
    rituals: [
      "Pour water mixed with gold-colored flowers to the rising Sun daily.",
      "Offer food / charity on Saturday evenings.",
      "Chant your planetary seed mantra 108 times during early morning hours.",
      "Keep a copper vessel with water near your bedside overnight and consume it at dawn."
    ]
  };

  return {
    gemstone: items.gemstone,
    mantra: items.mantra,
    recommendedRituals: items.rituals,
    dietaryAdvice: "Incorporate organic honey, light warm grains, and dry fruits in your diet. Minimize stale/processed items."
  };
}

const PLANET_THEMES = {
  Sun: 'This governs your self-expression, career authority, and core vitality. Expect clear vision and ambition.',
  Moon: "This rules your emotional landscape, intuition, and mind's stability. Focus on inner harmony.",
  Mars: 'This influences courage, physical energy, and determination. Channel passion constructively.',
  Mercury: 'This dictates intellect, speech style, business strategy, and computational logic. Great for learning.',
  Jupiter: 'This represents ultimate wisdom, luck, expansions, and spiritual philosophy. Promises abundance.',
  Venus: 'This rules beauty, relationships, finances, and creative arts. Prompts harmonious connections.',
  Saturn: 'This guides discipline, patience, delays, and karmic learning paths. Demands structured focus.',
};

function getPlanetInsight(p) {
  const theme = PLANET_THEMES[p.name] || 'This represents subtle nodes driving developmental shifts and life-path transformations.';
  return `The planet ${p.name} is placed in the zodiac sign ${p.sign} within House ${p.house}. ${theme}`;
}

module.exports = { getMulyankMeaning, getBhagyankMeaning, getTailoredRemedies, getPlanetInsight };
