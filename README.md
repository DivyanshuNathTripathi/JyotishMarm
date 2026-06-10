# JyotishMarm - Senior Full-Stack MVP

JyotishMarm is a production-quality Vedic Astrology MVP that provides personalized Kundli calculations and AI-driven life reports.

## Project Structure

```
JyotishMarm/
├── backend/            # Express.js Server
│   ├── services/       # External services (OpenAI)
│   ├── utils/          # Core logic (Astrology calculations)
│   ├── server.js       # Main API entry point
│   ├── .env.example    # Environment template
│   └── package.json    # Backend dependencies
├── frontend/           # Next.js App
│   ├── src/
│   │   ├── app/        # Pages and Routes
│   │   └── components/ # Reusable UI components
│   ├── package.json    # Frontend dependencies
│   └── tailwind.config.js
└── README.md           # Main instructions
```

## Setup Instructions

### Pre-requisites
- Node.js installed on your system.
- A **Groq API Key** for generating reports.

### 1. Unified Setup (Recommended)
You can now start both the frontend and backend with a single command from the root directory:
1.  **Configure Backend**:
    - Go to `backend/` and copy `.env.example` to `.env`.
    - Add your `GROQ_API_KEY`.
2.  **Install & Start**:
    ```bash
    npm install
    npm run dev
    ```
   *This will launch the Frontend on `http://localhost:3000` and the Backend on `http://localhost:5000`.*

### Features (Phase 1)
- **Kundli Generation**: Generates 12-house chart mapping.
- **Numerology**: Calculates Mulyank (Birth#) and Bhagyank (Life Path#).
- **Compatibility**: Numerology-based relationship scoring and AI analysis.
- **AI Astrology**: Deep insights into Personality, Career, and Health via Groq.
- **Modern UI**: Dark-themed, responsive dashboard using Next.js & Tailwind.
