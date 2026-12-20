import axios from "axios";

/**
 * API client. Requests go to /api on this site; Next.js forwards them to the backend
 * (see next.config.mjs), so the browser never needs the backend's address and the
 * session cookie stays first-party.
 */
export const api = axios.create({ withCredentials: true });

/** A message to show the user for a failed request. */
export function errorMessage(error, fallback = "Something went wrong. Please try again.") {
  const fromServer = error?.response?.data?.error;
  if (typeof fromServer === "string" && fromServer) return fromServer;
  if (error?.response?.status >= 500 || error?.code === "ERR_NETWORK") {
    return "We couldn't reach the JyotishMarm server. Please try again in a moment.";
  }
  return fallback;
}
