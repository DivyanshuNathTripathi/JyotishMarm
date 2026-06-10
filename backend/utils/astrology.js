const axios = require('axios');
const { fetchProkeralaData } = require('../services/prokerala');

/**
 * Geocode a place name into latitude and longitude using OpenStreetMap Nominatim.
 */
const geocode = async (pob) => {
  try {
    const response = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: { q: pob, format: 'json', limit: 1 },
      headers: { 'User-Agent': 'JyotishMarm-App' }
    });
    if (response.data && response.data.length > 0) {
      return { lat: response.data[0].lat, lng: response.data[0].lon };
    }
    return { lat: "28.6139", lng: "77.2090" }; 
  } catch (error) {
    return { lat: "28.6139", lng: "77.2090" };
  }
};

/**
 * Aggregates data from multiple Prokerala endpoints for a complete Vedic profile.
 */
const getFullKundliData = async (dob, tob, pob) => {
  const { lat, lng } = await geocode(pob);
  // Defaulting to IST (+05:30)
  const datetime = `${dob}T${tob}:00+05:30`;
  const coordinates = `${lat},${lng}`;
  const commonParams = { datetime, coordinates, ayanamsa: 1, la: 'en' };

  console.log('Initiating Prokerala Pipeline with:', JSON.stringify(commonParams, null, 2));

  try {
    // Call available endpoints in parallel
    const [birthDetails, planetPositions] = await Promise.all([
      fetchProkeralaData('birth-details', commonParams),
      fetchProkeralaData('planet-position', commonParams)
    ]);

    // 1. Process Birth Details (Panchang Basics)
    const panchang = {
      nakshatra: birthDetails.nakshatra.name,
      tithi: birthDetails.tithi.name,
      yoga: birthDetails.yoga.name,
      karana: birthDetails.karana.name,
      rashi: birthDetails.moon_sign.name
    };

    // 2. Process Planet Positions
    const desiredPlanets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
    const planets = planetPositions
      .filter(p => desiredPlanets.includes(p.name))
      .map(p => ({
        name: p.name,
        sign: p.details.sign,
        degree: parseFloat(p.details.degree).toFixed(2),
        house: p.details.house,
        is_retrograde: p.details.is_retrograde
      }));

    // 3. Process Ascendant
    const asc = planetPositions.find(p => p.name === 'Ascendant');
    const ascendant = {
      name: 'Ascendant',
      sign: asc?.details.sign || 'Aries',
      degree: parseFloat(asc?.details.degree || 0).toFixed(2)
    };

    // 4. Build Whole Sign House System (Vedic standard)
    const zodiacSigns = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    const idx = zodiacSigns.indexOf(ascendant.sign);
    
    const houses = Array.from({ length: 12 }, (_, i) => {
      const hNum = i + 1;
      const hSign = zodiacSigns[(idx + i) % 12];
      const occupants = planets.filter(p => p.house === hNum).map(p => p.name);
      return { house: hNum, sign: hSign, occupants };
    });

    return { panchang, ascendant, planets, houses };

  } catch (error) {
    console.error('Prokerala Pipeline Error:', error.message);
    return getMockKundliData(dob, tob, pob);
  }
};

const getMockKundliData = (dob, tob, pob) => {
  // Keeping original mock structure but with new panchang key
  return {
    panchang: { nakshatra: "Rohini", tithi: "Purnima", yoga: "Siddha", karana: "Bava", rashi: "Taurus" },
    ascendant: { name: "Ascendant", sign: "Leo", degree: "12.50" },
    planets: [{ name: "Sun", sign: "Leo", degree: "10.00", house: 1 }],
    houses: Array.from({length:12}, (_,i) => ({ house: i+1, sign: "Leo", occupants: [] }))
  };
};

module.exports = { getFullKundliData };
