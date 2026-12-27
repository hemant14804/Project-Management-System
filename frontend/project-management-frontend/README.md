# ProjectCamp Frontend

A modern React + Vite frontend for the uploaded Project Camp backend.

## Run

1. Copy `.env.example` to `.env` if needed.
2. Set `VITE_API_URL=http://localhost:3000/api/v1`.
3. Run `npm install`.
4. Run `npm run dev`.

## Included screens

- Login
- Registration
- Forgot password
- Dashboard
- Projects list + search
- Create project
- Project overview
- Project members / add / remove
- Tasks tab (wired to `/tasks/:projectId` when the backend route exists)
- Notes placeholder matching the PRD
- Responsive mobile layout

## Backend compatibility

The UI uses the response shape `{ statusCode, data, message, success }` from the uploaded API and sends Bearer access tokens plus credentials/cookies.
