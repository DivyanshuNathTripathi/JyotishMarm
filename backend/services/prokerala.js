const axios = require('axios');
require('dotenv').config();

let cachedToken = null;
let tokenExpiry = null;

/**
 * Gets a fresh OAuth2 Access Token from Prokerala.
 */
const getAccessToken = async () => {
  const CLIENT_ID = (process.env.PROKERALA_CLIENT_ID || "").trim();
  const CLIENT_SECRET = (process.env.PROKERALA_CLIENT_SECRET || "").trim();

  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error('Prokerala API credentials are missing in .env');
  }

  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  try {
    const body = `grant_type=client_credentials&client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}`;

    const response = await axios.post('https://api.prokerala.com/token', body, {
      headers: { 
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Vedic-App)'
      }
    });

    cachedToken = response.data.access_token;
    tokenExpiry = Date.now() + (response.data.expires_in * 1000) - 60000;
    console.log('Prokerala Token Refreshed successfully');
    return cachedToken;
  } catch (error) {
    console.error('Prokerala Auth Critical Error:', JSON.stringify(error.response?.data || error.message, null, 2));
    throw new Error('Failed to authenticate with Prokerala API');
  }
};

/**
 * Fetches data from a specific Prokerala Astrology endpoint.
 */
const fetchProkeralaData = async (endpoint, params) => {
  const token = await getAccessToken();
  try {
    const response = await axios.get(`https://api.prokerala.com/v2/astrology/${endpoint}`, {
      params,
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.data.data;
  } catch (error) {
    console.error(`Prokerala API Error [${endpoint}]:`, JSON.stringify(error.response?.data || error.message, null, 2));
    throw error;
  }
};

module.exports = { fetchProkeralaData };
