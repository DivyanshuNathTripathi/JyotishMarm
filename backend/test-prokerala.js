const axios = require('axios');
require('dotenv').config({ path: './.env' });

const CLIENT_ID = (process.env.PROKERALA_CLIENT_ID || "").trim();
const CLIENT_SECRET = (process.env.PROKERALA_CLIENT_SECRET || "").trim();

async function test() {
  console.log(`Testing with ID: [${CLIENT_ID}]`);
  
  try {
    const body = `grant_type=client_credentials&client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}`;
    
    const authRes = await axios.post('https://api.prokerala.com/token', body, {
      headers: { 
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Vedic-App'
      }
    });

    const token = authRes.data.access_token;
    console.log('SUCCESS: Token obtained');

    const params = {
      datetime: '1995-05-15T10:30:00+05:30',
      coordinates: '28.6139,77.2090',
      ayanamsa: 1,
      la: 'en'
    };

    const endpoints = [
      'astrology/birth-details',
      'astrology/planet-position',
      'astrology/houses'
    ];

    for (const ep of endpoints) {
      try {
        const res = await axios.get(`https://api.prokerala.com/v2/${ep}`, {
          params,
          headers: { 'Authorization': `Bearer ${token}` }
        });
        console.log(`SUCCESS [${ep}]:`, res.data.status);
      } catch (e) {
        console.log(`FAILED [${ep}]:`, e.response?.status, JSON.stringify(e.response?.data));
      }
    }
  } catch (error) {
    console.error('Auth Failed:', error.response?.data || error.message);
  }
}

test();
