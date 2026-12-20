# JyotishMarm - Senior Full-Stack MVP

JyotishMarm is a production-quality Vedic Astrology MVP that provides personalized Kundli calculations and AI-driven life reports.

## Project Structure

```
JyotishMarm/
├── backend/            # Express.js Server
│   ├── routes/         # HTTP endpoints (astrology, auth, profiles)
│   ├── services/       # Prokerala, AI, places/time zones, database, SMS, auth
│   ├── utils/          # Chart shaping, numerology, interpretation text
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
- API keys: Prokerala (charts), Groq (AI reports), and Gemini or Groq (palm reading)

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
- **Kundli**: planets, ascendant, whole-sign houses and panchang from Prokerala, with the birth time zone and historical offset worked out from the birth place. Results are cached.
- **AI predictions and matchmaking** via Groq.
- **Palm reading** from a photo via Gemini or Groq vision. If no model can read the photo, the user gets an error, never an invented reading.
- **Numerology**: Mulyank and Bhagyank.
- **Accounts**: sign-in with a one-time SMS code and saved birth profiles for the family.
- **Safety**: input validation, rate limits on costly endpoints, security headers, and logs that never record birth details, names or photos.
