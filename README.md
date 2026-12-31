# AI Student Portal Dashboard

A responsive SaaS-style dashboard built with Next.js, TypeScript, Tailwind CSS and shadcn/ui. It has secure login, a student table, a course chart and an AI study assistant powered by Google Gemini.

## Live demo
https://ai-saas-dashboard-public.vercel.app/

## Features
- Login with a signed session cookie, and protected pages
- Stat cards, a bar chart and a student table
- Search, status filter, name sorting and pagination
- AI study assistant with streaming replies, loading state, error message and retry
- The chat API checks the login on the server
- Unit, component and end-to-end tests

## Tech stack
Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Recharts, Google Gemini API, Vitest, React Testing Library, Playwright.

## Setup
1. Clone the repository and run `npm install`.
2. Create a file named `.env.local` with these four values:
   - `GEMINI_API_KEY` : your Gemini API key
   - `ADMIN_EMAIL` : the demo login email
   - `ADMIN_PASSWORD` : the demo login password
   - `AUTH_SECRET` : any long random text
3. Run `npm run dev` and open http://localhost:3000.

## Scripts
- `npm run dev` starts the app
- `npm run build` makes a production build
- `npm test` runs Vitest tests
- `npx playwright test` runs end-to-end tests

## Architecture
- `app/` has the pages and the API routes: chat, login and logout
- `components/` has the dashboard parts and the `ui/` folder from shadcn
- `proxy.ts` blocks pages for anyone who is not logged in
- `tests/` has unit and component tests, `e2e/` has Playwright tests

## Security
Secrets live only in `.env.local`, which is ignored by Git. The session cookie is HttpOnly and signed, and the AI key never reaches the browser.

## Limitations
Student data is sample data, and login uses one demo account.