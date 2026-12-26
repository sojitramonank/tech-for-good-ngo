# Tech for Good
A private-access, read-only volunteer research dashboard built with React, Vite, TypeScript, Tailwind, shadcn-compatible source components and Supabase Auth.

## Development
Copy .env.example to .env.local and configure the public Supabase URL and publishable key. Never use a service-role or secret key. Run npm ci, npm run dev, npm test, and npm run build.

## Architecture
- src/components/ui: reusable shadcn-style primitives with Tailwind tokens, CVA and Radix Slot.
- src/features: dashboard views and presentation.
- src/lib: typed data contracts, read-only API adapter and scoring-display helpers.
- src/App.tsx: auth, app layout and navigation.
- components.json: shadcn CLI aliases for future components.

Deploy the Vite dist directory to a Render static site with the two VITE_ environment variables set at build time. Authentication uses a verified, authorized Supabase user; actual data authorization is enforced by existing RLS-protected views. Sessions remain in memory; reload requires sign-in again. There is no signup, database write, Gmail send or application submit action. All data stays in Supabase. Public source links are HTTPS only.

The separate daily ChatGPT workflow remains the research and draft-creation engine. No database migration is required by this frontend.
