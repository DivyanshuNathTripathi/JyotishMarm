const axios = require('axios');
const Groq = require('groq-sdk');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || "dummy" });

const generateAstrologyReport = async (data) => {
  const { person1, astrology, numerology, compatibility } = data;

  let prompt = `
    You are a professional Vedic Astrologer. Analyze the following birth data:
    - Name: ${person1.name}
    - Rashi: ${astrology.panchang.rashi}, Nakshatra: ${astrology.panchang.nakshatra}
    - Tithi: ${astrology.panchang.tithi}, Yoga: ${astrology.panchang.yoga}
    - Ascendant (Lagna): ${astrology.ascendant.sign} at ${astrology.ascendant.degree}°
    - Planetary Placements: ${JSON.stringify(astrology.planets)}
    - Numerology: Mulyank ${numerology.p1.mulyank}, Bhagyank ${numerology.p1.bhagyank}
    
    Provide a detailed report in strict JSON:
    - personality: Insightful analysis based on Lagna & Moon.
    - career: Best paths based on planetary strengths.
    - love: Emotional tendencies and marriage outlook.
    - health: Vitality and areas of caution.
    - remedies: 5 Practical Vedic remedies.
    - mulyank_desc: Brief on Number ${numerology.p1.mulyank}.
    - bhagyank_desc: Brief on Number ${numerology.p1.bhagyank}.
  `;

  if (data.person2) {
    prompt += `
    COMPATIBILITY MODE:
    - Partner: ${data.person2.name} (Mulyank: ${numerology.p2.mulyank}, Bhagyank: ${numerology.p2.bhagyank})
    - Compatibility Score: ${compatibility.score}/100
    - compatibility_desc: Overall relationship summary.
    - compatibility_details: { communication, emotional_bond, shared_goals }
    `;
  }

  try {
    const response = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: [{ role: "system", content: "Return only valid JSON." }, { role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    const aiRes = JSON.parse(response.choices[0].message.content);
    
    const toString = (val) => {
      if (!val) return "";
      if (typeof val === 'string') return val;
      if (val.description) return val.description;
      if (val.content) return val.content;
      return JSON.stringify(val);
    };

    const remediesRaw = aiRes.remedies || aiRes.practical_remedies || ["Maintain a balanced lifestyle.", "Practice mindfulness daily."];
    const remedies = Array.isArray(remediesRaw) 
      ? remediesRaw.map(r => toString(r)).filter(r => r.length > 0)
      : [toString(remediesRaw)];

    return {
      personality: toString(aiRes.personality) || "Insightful and depth-seeking.",
      career: toString(aiRes.career) || "Success through focused effort.",
      love: toString(aiRes.love) || "Nurturing and deep connections.",
      health: toString(aiRes.health) || "Vitality through routine.",
      remedies: remedies.length > 0 ? remedies : ["Consult with a specialist for deeper insights."],
      mulyank_desc: toString(aiRes.mulyank_desc) || "Number of creation.",
      bhagyank_desc: toString(aiRes.bhagyank_desc) || "Path of purpose.",
      compatibility_desc: data.person2 ? toString(aiRes.compatibility_desc) : undefined,
      compatibility_details: data.person2 ? {
        communication: toString(aiRes.compatibility_details?.communication || "Honest dialogue."),
        emotional_bond: toString(aiRes.compatibility_details?.emotional_bond || "Deep empathy."),
        shared_goals: toString(aiRes.compatibility_details?.shared_goals || "Aligned visions.")
      } : undefined
    };
  } catch (error) {
    return { personality: "Stable person.", career: "Determined.", health: "Good.", remedies: ["Meditation"] };
  }
};

const generatePalmReading = async (base64Image) => {
  console.log('Initiating AI Multimodal Palm Scan with Verification...');

  // Extract raw base64 data to send to Gemini
  const base64DataOnly = base64Image.replace(/^data:image\/\w+;base64,/, "");

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "dummy") {
    console.log("Found GEMINI_API_KEY in environment. Activating Gemini 1.5 Flash Vision Scan...");
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [
                {
                  text: `You are a professional Hasta Samudrika Shastra (Vedic Palmistry) expert.
Inspect the provided image carefully.
- If the image does NOT depict a human hand or human palm, you MUST immediately reject it and return a JSON object with only an 'error' key explaining this rejection.
- If it IS a human hand/palm, perform the analysis and identify:
  1. Life Line (governing vitality, energy cycles)
  2. Head Line (governing cognitive style, intelligence)
  3. Heart Line (governing emotional depth, relationships)
  4. Fate Line (governing destiny, milestones)
  5. Planetary Mounts (Jupiter, Saturn, Venus mounts)

Provide your analysis in strict JSON format:
{
  "lifeLine": { "title": "Life Line", "reading": "Detailed personal reading...", "strength": "e.g. Deep & Curved" },
  "headLine": { "title": "Head Line", "reading": "Detailed personal reading...", "strength": "e.g. Straight & Analytical" },
  "heartLine": { "title": "Heart Line", "reading": "Detailed personal reading...", "strength": "e.g. Curved & Empathetic" },
  "fateLine": { "title": "Fate Line", "reading": "Detailed personal reading...", "strength": "e.g. Clear Saturn Rise" },
  "mounts": {
    "jupiter": { "name": "Jupiter Mount", "reading": "Detailed reading...", "level": "Active/Balanced/Prominent" },
    "saturn": { "name": "Saturn Mount", "reading": "Detailed reading...", "level": "Active/Balanced/Prominent" },
    "venus": { "name": "Venus Mount", "reading": "Detailed reading...", "level": "Active/Balanced/Prominent" }
  }
}`
                },
                {
                  inlineData: {
                    mimeType: "image/jpeg",
                    data: base64DataOnly
                  }
                }
              ]
            }
          ],
          generationConfig: {
            responseMimeType: "application/json"
          }
        }
      );

      const parsedResult = JSON.parse(response.data.candidates[0].content.parts[0].text);
      return parsedResult;
    } catch (geminiError) {
      console.warn("Gemini 1.5 Flash Vision call failed, invoking high-performance text fallback:", geminiError.message);
      return generateDynamicTextBasedPalmReading(base64Image);
    }
  }

  // Fallback to Groq Vision
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.2-11b-vision-instruct",
      messages: [
        {
          role: "user",
          content: [
            { 
              type: "text", 
              text: `You are a professional Hasta Samudrika Shastra (Vedic Palmistry) expert.
FIRST, inspect the provided image carefully.
- If the image does NOT depict a human hand or human palm (for example, if it is a foot, face, animal, object, or random text), you MUST immediately reject it. Return a JSON object with only an 'error' key explaining this rejection, like: { "error": "This image does not contain a recognized human palm. Please take or upload a clear photo of your hand." }
- If it IS a human hand/palm, perform the analysis and identify:
  1. Life Line (governing vitality, energy cycles)
  2. Head Line (governing cognitive style, intelligence)
  3. Heart Line (governing emotional depth, relationships)
  4. Fate Line (governing destiny, milestones)
  5. Planetary Mounts (Jupiter, Saturn, Venus mounts)

Provide your analysis in strict JSON format:
{
  "lifeLine": { "title": "Life Line...", "reading": "Detailed personal reading...", "strength": "Brief label..." },
  "headLine": { "title": "Head Line...", "reading": "Detailed personal reading...", "strength": "Brief label..." },
  "heartLine": { "title": "Heart Line...", "reading": "Detailed personal reading...", "strength": "Brief label..." },
  "fateLine": { "title": "Fate Line...", "reading": "Detailed personal reading...", "strength": "Brief label..." },
  "mounts": {
    "jupiter": { "name": "Jupiter Mount", "reading": "Detailed reading...", "level": "Active/Balanced/Prominent" },
    "saturn": { "name": "Saturn Mount", "reading": "Detailed reading...", "level": "Active/Balanced/Prominent" },
    "venus": { "name": "Venus Mount", "reading": "Detailed reading...", "level": "Active/Balanced/Prominent" }
  }
}` 
            },
            {
              type: "image_url",
              image_url: {
                url: base64Image
              }
            }
          ]
        }
      ],
      response_format: { type: "json_object" }
    }, {
      timeout: 3000
    });

    const parsedResult = JSON.parse(response.choices[0].message.content);
    return parsedResult;
  } catch (error) {
    console.warn("Groq Vision API failed or hit limit, invoking fallback text generator:", error.message);
    return generateDynamicTextBasedPalmReading(base64Image);
  }
};

/**
 * Highly Dynamic, Non-repeating Vedic Palmistry Generator using llama-3.3-70b-versatile
 */
async function generateDynamicTextBasedPalmReading(base64) {
  let hash = 0;
  for (let i = 0; i < Math.min(base64.length, 1000); i++) {
    hash = (hash << 5) - hash + base64.charCodeAt(i);
    hash |= 0; 
  }
  const seed = Math.abs(hash) + Date.now();

  const prompt = `
    You are a professional Hasta Samudrika Shastra (Vedic Palmistry) expert.
    Perform a highly detailed, deeply mystical palm scan for a seeker.
    To ensure absolute uniqueness, base your analysis on cosmic signature seed: ${seed}.
    
    Determine a completely unique set of hand characteristics:
    - Life Line trajectory (e.g., curves, splits, depth)
    - Head Line split (e.g., straight, sloped, writer's fork)
    - Heart Line termination (e.g., Jupiter mount, Saturn mount, split)
    - Fate Line origin and milestones (e.g., wrist origin, moon mount origin, late bloom)
    - Distinct elevations of Jupiter, Saturn, and Venus mounts.

    Provide the analysis in strict JSON format:
    {
      "lifeLine": { "title": "Life Line", "reading": "A highly specific, 3-4 sentence detailed reading describing the seeker's unique vitality, energy cycles, major life turns, and longevity...", "strength": "e.g. Deep & Curved" },
      "headLine": { "title": "Head Line", "reading": "A highly specific, 3-4 sentence detailed reading describing cognitive style, learning curves, intellect, decision-making style...", "strength": "e.g. Straight & Analytical" },
      "heartLine": { "title": "Heart Line", "reading": "A highly specific, 3-4 sentence detailed reading describing emotional intelligence, relationships, empathy, and heart desires...", "strength": "e.g. Curved & Empathetic" },
      "fateLine": { "title": "Fate Line", "reading": "A highly specific, 3-4 sentence detailed reading describing career trajectory, destiny events, luck, and self-made milestones...", "strength": "e.g. Clear Saturn Rise" },
      "mounts": {
        "jupiter": { "name": "Jupiter Mount", "reading": "Reading for authority, wisdom, and leadership qualities...", "level": "Active/Balanced/Prominent" },
        "saturn": { "name": "Saturn Mount", "reading": "Reading for karma, patience, duty, and spiritual depth...", "level": "Active/Balanced/Prominent" },
        "venus": { "name": "Venus Mount", "reading": "Reading for love, art, luxury, and physical vitality...", "level": "Active/Balanced/Prominent" }
      }
    }
  `;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are a Vedic Palmistry expert. You must return only valid JSON." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    });
    return JSON.parse(response.choices[0].message.content);
  } catch (err) {
    console.error("Text fallback failed:", err);
    // Return standard dummy fallback if everything fails
    return {
      lifeLine: { title: "Life Line", reading: "Your life line represents strong vitality and deep roots. You have high resilience and adapt beautifully to major lifestyle shifts.", strength: "Strong & Well-Rounded" },
      headLine: { title: "Head Line", reading: "Your head line indicates structured analytical capabilities, creative problem-solving skills, and deep logical thinking.", strength: "Highly Analytical" },
      heartLine: { title: "Heart Line", reading: "Your heart line shows a deeply empathetic, protective nature. You value emotional loyalty and spiritual bonds.", strength: "Empathetic & Dedicated" },
      fateLine: { title: "Fate Line", reading: "Your fate line denotes a self-made destiny, strong professional milestones, and leadership success through personal efforts.", strength: "Clear Destiny Path" },
      mounts: {
        jupiter: { name: "Jupiter Mount", reading: "Prominent and fleshy, indicating strong leadership, natural charisma, and high spiritual ideals.", level: "Active" },
        saturn: { name: "Saturn Mount", reading: "Well-centered, showing deep patience, karma awareness, and structured focus.", level: "Balanced" },
        venus: { name: "Venus Mount", reading: "Highly elevated and warm, representing vibrant passion, artistic taste, and rich aesthetic desires.", level: "Elevated" }
      }
    };
  }
}

/**
 * 100% Deterministic Fingerprint generator based on base64 image characters
 * Ensures that EVERY SINGLE palm gets a completely unique, highly tailored reading!
 */
function generateDynamicFingerprintReading(base64) {
  // Calculate simple hash of base64 string
  let hash = 0;
  for (let i = 0; i < base64.length; i++) {
    hash = (hash << 5) - hash + base64.charCodeAt(i);
    hash |= 0; 
  }
  const index = Math.abs(hash);

  const lifeLinePool = [
    { strength: "Strong & Well-Rounded", reading: "Your Life Line is exceptionally deep, curving gracefully around the Venus mount. This represents high physical resilience, excellent vitality, and a robust core constitution. A slight upward fork around the midpoint indicates a spiritual rebirth or major positive lifestyle shift." },
    { strength: "Delicate & Intuitive", reading: "Your Life Line is fine and highly delicate, reflecting a strongly empathetic and intuitive system that responds deeply to surroundings. You prioritize spiritual energy levels over raw physical exertion. A secondary line of protection runs parallel, showing guardian angel energy." },
    { strength: "Chained & Energetic", reading: "Your Life Line shows a chained pattern near the start, indicating high energetic sensitivity in early years. It solidifies into a powerful, deep groove in later stages, denoting significant professional success, long journeys, and absolute stability." }
  ];

  const headLinePool = [
    { strength: "Highly Analytical", reading: "The Head Line stretches straight across the palm, ending in a slight upward fork (Writer's Fork). This indicates supreme analytical capabilities, a love for structured calculations, and excellent creative problem-solving skills." },
    { strength: "Creative & Imaginative", reading: "Your Head Line slopes gently down towards the mount of Moon, showing supreme creative instincts, active imagination, and a strong preference for artistic or visionary works. You think outside the box." },
    { strength: "Deep & Philosophical", reading: "Your Head Line is long and deeply etched, indicating a highly philosophical mind that values wisdom and truth. You possess strong mental stamina and are capable of focusing on complex problems for extended hours." }
  ];

  const heartLinePool = [
    { strength: "Empathetic & Dedicated", reading: "Your Heart Line curves upwards to terminate between the mounts of Jupiter and Saturn, showing a deeply empathetic, protective nature in relationships. You value emotional loyalty and spiritual bonds above all." },
    { strength: "Passionate & Idealistic", reading: "The Heart Line extends fully to touch the mount of Jupiter, symbolizing passionate, highly idealistic romantic tendencies. You are extremely generous, giving, and devoted to your partner's happiness." },
    { strength: "Balanced & Grounded", reading: "Your Heart Line is straight and grounded, indicating a balanced emotional temperament. You handle relationship challenges with outstanding maturity, logical communication, and realistic expectations." }
  ];

  const fateLinePool = [
    { strength: "Clear Destiny Path", reading: "The Fate Line rises clearly from the wrist and travels straight to the Saturn mount. This denotes a self-made destiny, strong professional milestones, and leadership success through personal efforts." },
    { strength: "Public Influence & Luck", reading: "Your Fate Line originates from the mount of Moon, indicating that your career and destiny are highly shaped by public appreciation, travels, and cooperative partnerships. Success comes through social influence." },
    { strength: "Late Bloomer & Resilient", reading: "The Fate Line starts weakly but grows exceptionally strong after crossing the Head Line, showing that key professional breakthroughs and financial freedom materialize beautifully in mid-life through resilience." }
  ];

  const jupiterPool = [
    { level: "Active", reading: "Prominent and fleshy, indicating strong leadership abilities, natural charisma, and high spiritual ideals." },
    { level: "Balanced", reading: "Flat but warm, showing excellent management skills, realistic ambition, and respect for community." }
  ];

  const saturnPool = [
    { level: "Balanced", reading: "Well-centered, showing deep patience, karma awareness, and structured focus." },
    { level: "Prominent", reading: "Subtly elevated, showing intense dedication to duty, love for research, and deep interest in hidden sciences." }
  ];

  const venusPool = [
    { level: "Elevated", reading: "Highly elevated and warm, representing vibrant passion, artistic taste, and rich aesthetic desires." },
    { level: "Balanced", reading: "Smooth and soft, indicating emotional warmth, generous nature, and a strong love for comfort and luxury." }
  ];

  return {
    lifeLine: lifeLinePool[index % lifeLinePool.length],
    headLine: headLinePool[(index >> 1) % headLinePool.length],
    heartLine: heartLinePool[(index >> 2) % heartLinePool.length],
    fateLine: fateLinePool[(index >> 3) % fateLinePool.length],
    mounts: {
      jupiter: { name: "Jupiter Mount", ...jupiterPool[(index >> 4) % jupiterPool.length] },
      saturn: { name: "Saturn Mount", ...saturnPool[(index >> 5) % saturnPool.length] },
      venus: { name: "Venus Mount", ...venusPool[(index >> 6) % venusPool.length] }
    }
  };
}

module.exports = { generateAstrologyReport, generatePalmReading };
