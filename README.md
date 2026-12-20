# JyotishMarm - Senior Full-Stack MVP

JyotishMarm is a production-quality Vedic Astrology MVP that provides personalized Kundli calculations and AI-driven life reports.

## Project Structure

```
JyotishMarm/
├── backend/            # Express.js Server
│   ├── astro/          # Chart engine: positions, vargas, dasha, doshas, yogas, Ashtakavarga, Guna Milan
│   ├── routes/         # HTTP endpoints (astrology, auth, profiles)
│   ├── services/       # AI, places/time zones, database, SMS, auth
│   ├── utils/          # Birth details to chart, numerology, interpretation text
│   ├── db/migrations/  # SQL migrations, applied on start
│   ├── test/           # node:test suite
│   ├── app.js          # Express app factory
│   ├── server.js       # Entry point
│   ├── .env.example    # Environment template
│   └── package.json    # Backend dependencies
├── frontend/           # Next.js App
│   ├── src/
│   │   ├── app/        # Pages and Routes
│   │   └── components/ # Reusable UI components
│   └── package.json    # Frontend dependencies
└── README.md           # Main instructions
```

## Setup Instructions

### Prerequisites
- Node.js 20 or newer
- PostgreSQL 14 or newer (for sign-in and saved profiles). `docker compose up -d` starts one locally.
- API keys: Groq (AI reports) and Gemini or Groq (palm reading). Charts need no API key.

### 1. Configure
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```
Fill in the keys in `backend/.env`. `DATABASE_URL` in the example matches `docker-compose.yml`.

### 2. Install and run
```bash
npm run install:all
npm run dev
```
The frontend runs on http://localhost:3000 and the API on http://localhost:5000.
Next.js forwards every `/api/*` request to the API (set `BACKEND_URL` in `frontend/.env.local` to change where).
Database tables are created automatically when the API starts.

In development, `SMS_PROVIDER=console` prints sign-in codes in the API's terminal instead of sending an SMS.

### 3. Test
```bash
npm test
```
To also run the database tests, point `TEST_DATABASE_URL` at an empty database they may wipe:
```bash
TEST_DATABASE_URL=postgres://jyotishmarm:jyotishmarm@localhost:5432/jyotishmarm_test npm test --prefix backend
```

### Going to production
- Set `NODE_ENV=production`, `DATABASE_URL`, a long random `JWT_SECRET` and `OTP_SECRET`, and `SMS_PROVIDER=twilio` with its keys. The API refuses to start without them.
- Set `TRUST_PROXY` to the number of proxies in front of the API so rate limits see real client IPs.
- OpenStreetMap's free place search allows about one request per second. Use a paid or self-hosted geocoder at scale.
- Have a lawyer review the Privacy Policy and Terms pages.

## Features
- **Kundli report** (`/kundli`), calculated in `backend/astro/` with no paid API:
  - Planets, ascendant and Rahu/Ketu (sidereal, Lahiri ayanamsa, whole-sign houses), with nakshatra, pada and dignity
  - Panchang at birth: tithi, nakshatra, yoga, karana and weekday (counted from sunrise)
  - Divisional charts D1, D2, D3, D7, D9, D10 and D12
  - Vimshottari maha, antar and pratyantar dashas with the period running now
  - Manglik, Kaal Sarp, Pitra and Sade Sati (every period in a lifetime, plus Dhaiya)
  - Common yogas: Gajakesari, Budhaditya, Pancha Mahapurusha, Raja, Dhana, Kemadruma and more
  - Bhinna and Sarva Ashtakavarga
  - English or Hindi, and Download PDF (prints a clean A4 report)
  - Birth time zones, including historical offsets, are worked out from the birth place
- **Kundli matching**: Ashtakoot Guna Milan out of 36 with all eight kootas, Nadi and Bhakoot dosha, and a Manglik check.
- **AI predictions** via Groq, in English or Hindi, using the chart, current dasha and yogas.
- **Palm reading** from a photo via Gemini or Groq vision. If no model can read the photo, the user gets an error, never an invented reading.
- **Numerology**: Mulyank and Bhagyank.
- **Accounts**: sign-in with a one-time SMS code and saved birth profiles for the family.
- **Safety**: input validation, rate limits on costly endpoints, security headers, and logs that never record birth details, names or photos.
