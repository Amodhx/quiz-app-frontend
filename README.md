# AI Revision Assistant - Frontend

React (Vite) frontend. Talks to the backend API (quiz-app-backend).

## Run
1. Start the backend (see the backend README).
2. Copy .env.example to .env and check VITE_API_URL.
3. Run:
   npm install
   npm run dev

## Demo accounts
After running `npm run seed` in the backend:
- student@test.com / 1234
- lecturer@test.com / 1234 (class code CF-2026)

## Structure
- src/pages: screens
- src/components: shared UI
- src/context: auth and attempts state
- src/services/http.js: fetch helper (token, errors)
- src/services/api.js: all backend calls
- src/utils/stats.js: scoring helpers and constants
