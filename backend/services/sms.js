const axios = require('axios');
const { AppError } = require('../lib/errors');

const mask = (phone) => `${phone.slice(0, 3)}******${phone.slice(-4)}`;

/**
 * Create the SMS sender named by `sms.provider`.
 * - console: prints the code to the server log. Development only; refused in production.
 * - twilio:  sends through Twilio's Messages API.
 */
function createSmsSender(sms, { isProduction }) {
  if (sms.provider === 'console') {
    if (isProduction) throw new Error('SMS_PROVIDER=console is not allowed in production');
    return async (phone, text) => {
      console.log(`[DEV SMS to ${mask(phone)}] ${text}`);
    };
  }
  if (sms.provider === 'twilio') {
    const { twilioAccountSid: sid, twilioAuthToken: token, twilioFrom: from } = sms;
    if (!sid || !token || !from) throw new Error('Twilio needs TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_FROM');
    return async (phone, text) => {
      try {
        await axios.post(
          `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
          new URLSearchParams({ To: phone, From: from, Body: text }).toString(),
          { auth: { username: sid, password: token }, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 10000 },
        );
      } catch (error) {
        console.error('SMS send failed:', error.response?.status || error.message);
        throw new AppError(502, 'We could not send the code by SMS. Please try again.', 'sms_failed');
      }
    };
  }
  return async () => {
    throw new AppError(503, 'Sign-in by SMS is not configured.', 'sms_not_configured');
  };
}

module.exports = { createSmsSender, mask };
