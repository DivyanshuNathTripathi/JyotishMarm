const axios = require('axios');
const { config } = require('../config');
const { AppError } = require('../lib/errors');

let cachedToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  const { clientId, clientSecret } = config.prokerala;
  if (!clientId || !clientSecret) {
    throw new AppError(503, 'The chart service is not configured.', 'prokerala_not_configured');
  }
  if (cachedToken && Date.now() < tokenExpiry) return cachedToken;

  try {
    const body = new URLSearchParams({ grant_type: 'client_credentials', client_id: clientId, client_secret: clientSecret });
    const response = await axios.post('https://api.prokerala.com/token', body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 10000,
    });
    cachedToken = response.data.access_token;
    tokenExpiry = Date.now() + response.data.expires_in * 1000 - 60000;
    return cachedToken;
  } catch (error) {
    console.error('Prokerala auth failed:', error.response?.status || error.message);
    throw new AppError(502, 'The chart service is unavailable right now. Please try again shortly.', 'prokerala_unavailable');
  }
}

async function fetchProkeralaData(endpoint, params) {
  const token = await getAccessToken();
  try {
    const response = await axios.get(`https://api.prokerala.com/v2/astrology/${endpoint}`, {
      params,
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15000,
    });
    return response.data.data;
  } catch (error) {
    console.error(`Prokerala ${endpoint} failed:`, error.response?.status || error.message);
    throw new AppError(502, 'The chart service is unavailable right now. Please try again shortly.', 'prokerala_unavailable');
  }
}

module.exports = { fetchProkeralaData };
