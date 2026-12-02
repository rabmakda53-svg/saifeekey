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
