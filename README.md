# AI Revision Assistant - Frontend

React (Vite) frontend for the AI Revision Assistant. Currently runs on dummy data.

## Run
    npm install
    npm run dev

## Demo accounts
- student@test.com / 1234
- lecturer@test.com / 1234

## Structure
- src/pages: screens
- src/components: shared UI
- src/context: auth and data state
- src/services/api.js: all "server" calls (dummy now, backend later)
- src/data/dummyData.js: dummy data

## Next
Connect to the backend by replacing the functions in src/services/api.js.
