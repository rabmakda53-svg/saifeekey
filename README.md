# SAIFEE KEY

A local business website for SAIFEE KEY, a car and bike key specialist in Mahuva, Gujarat.

## Develop locally

```bash
cp .env.example .env
corepack enable
pnpm install
```

`.env.example` sets `AUTH_DISABLED=true` as a commented-out option; uncomment it
to skip sign-in while developing.

To run the frontend and backend separately, start each service in its own
terminal from the repository root:

```bash
npm --prefix backend run dev
npm --prefix frontend run dev
```

The backend listens on `http://127.0.0.1:8080`; the frontend listens on
`http://127.0.0.1:5173` and proxies API requests to the backend. The backend
uses the root Agent Native server; do not start a second root `pnpm dev` while
it is running.

## Deploy on Vercel

For the public website only, set the Vercel project's Root Directory to
`frontend`. Its `vercel.json` builds Nitro's Vercel output, which serves the
React Router site without deploying the separate backend.

To deploy the complete app instead, set the Root Directory to the repository
root. The root `vercel.json` includes the server routes and actions and runs
production database migrations.

For a full-app deployment, add these environment variables in Vercel:

- `DATABASE_URL`: a persistent hosted PostgreSQL connection. Local PGlite
  storage is not suitable for Vercel.
- `BETTER_AUTH_SECRET`: a stable, private secret for authentication. Do not set
  `AUTH_DISABLED=true` in production.
- `CRON_SECRET`: a private secret used to authorize Vercel's scheduled job.
- `AGENT_NATIVE_HOSTED_HARNESS=true`
- `AGENT_NATIVE_DISABLE_KEEP_WARM_BACKGROUND=1`
- `AGENT_NATIVE_RELEASE_MIGRATIONS=1`

The build defaults the scheduled job sweep to `0 9 * * *` (daily at 09:00 UTC)
for Vercel Hobby. Set `AGENT_NATIVE_VERCEL_CRON_SCHEDULE` in Vercel project
settings before deploying to choose a different supported schedule. On Hobby,
the sweep must remain daily; more frequent schedules require a Vercel plan that
supports them.

## MongoDB app data

The app server runs on Node.js. MongoDB can store app-specific data, while
Agent-Native platform data such as authentication and settings continues to use
the framework-managed SQL database.

1. Rotate any MongoDB password shared in chat.
2. Save the new connection URI as the user's `MongoDB connection URI` in
   Settings > API keys. The URI is stored as a scoped secret and never exposed
   to browser code.
3. Call the `create-mongodb-database` action to create the database named in
   the URI and its initial `app_metadata` collection.

MongoDB creates databases on first collection creation or write. The
action is safe to run again. Framework data such as authentication and settings
remains in its existing SQL database.

## Project layout

- `app/`: routes and UI components
- `actions/`: operations shared by the UI and the app's agent
- `server/`: server plugins and the database client
- `drizzle/`: schema and migrations; start with `drizzle/START_HERE.md`

Framework docs: [agent-native.com/docs](https://agent-native.com/docs?utm_source=github&utm_medium=referral&utm_content=fusion-starter-readme).
