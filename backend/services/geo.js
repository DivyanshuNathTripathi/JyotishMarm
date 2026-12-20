const axios = require('axios');
const { find: findTimezones } = require('geo-tz');
const { AppError } = require('../lib/errors');
const { config } = require('../config');

const CACHE_LIMIT = 500;
const placeCache = new Map();

function remember(key, value) {
  if (placeCache.size >= CACHE_LIMIT) placeCache.delete(placeCache.keys().next().value);
  placeCache.set(key, value);
}

/**
 * Search places by name using OpenStreetMap Nominatim.
 * Nominatim's public server allows about one request per second: the frontend debounces,
 * and results are cached. Use a paid or self-hosted geocoder at scale.
 */
async function searchPlaces(query, limit = 5) {
  const q = query.trim().toLowerCase();
  const key = `${q}|${limit}`;
  if (placeCache.has(key)) return placeCache.get(key);

  let data;
  try {
    const response = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: { q, format: 'json', limit, addressdetails: 0 },
      headers: { 'User-Agent': config.nominatimUserAgent },
      timeout: 8000,
    });
    data = response.data;
  } catch {
    throw new AppError(502, 'Place search is unavailable right now. Please try again shortly.', 'geocoder_unavailable');
  }

  const places = (Array.isArray(data) ? data : []).map((p) => ({
    name: p.display_name,
    lat: Number(p.lat),
    lng: Number(p.lon),
  }));
  remember(key, places);
  return places;
}

function timezoneFor(lat, lng) {
  const zones = findTimezones(lat, lng);
  if (!zones.length) throw new AppError(400, 'Could not determine the time zone for that birth place.', 'no_timezone');
  return zones[0];
}

/**
 * Turn birth input into coordinates and an IANA time zone.
 * Uses lat/lng when the client picked a place from search; otherwise geocodes `pob`.
 * Never falls back to a default city: a wrong place silently gives a wrong chart.
 */
async function resolveBirthPlace({ pob, lat, lng }) {
  if (lat !== undefined && lng !== undefined) {
    return { place: pob || `${lat.toFixed(4)}, ${lng.toFixed(4)}`, lat, lng, timezone: timezoneFor(lat, lng) };
  }
  const [match] = await searchPlaces(pob, 1);
  if (!match) {
    throw new AppError(400, `We couldn't find "${pob}". Please choose your birth place from the suggestions.`, 'place_not_found');
  }
  return { place: match.name, lat: match.lat, lng: match.lng, timezone: timezoneFor(match.lat, match.lng) };
}

/** Offset of `timeZone` from UTC, in minutes, at the instant `utcMs`. */
function offsetMinutesAt(timeZone, utcMs) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(utcMs));
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((asUtc - Math.floor(utcMs / 1000) * 1000) / 60000);
}

function formatOffset(minutes) {
  const sign = minutes < 0 ? '-' : '+';
  const abs = Math.abs(minutes);
  return `${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`;
}

/**
 * ISO 8601 local birth time with the UTC offset that applied in `timeZone` on that date,
 * including historical changes and daylight saving time.
 */
function localDatetime(dob, tob, timeZone) {
  const [y, m, d] = dob.split('-').map(Number);
  const [hh, mm] = tob.split(':').map(Number);
  const wallAsUtc = Date.UTC(y, m - 1, d, hh, mm);
  // Two passes settle on the right offset even near a DST change.
  let offset = offsetMinutesAt(timeZone, wallAsUtc);
  offset = offsetMinutesAt(timeZone, wallAsUtc - offset * 60000);
  return `${dob}T${tob}:00${formatOffset(offset)}`;
}

module.exports = { searchPlaces, resolveBirthPlace, localDatetime, timezoneFor };
