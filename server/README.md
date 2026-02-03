# Server (Anti-Gravity)

This server supports a development fallback to an in-memory MongoDB instance when `MONGO_URI` is not available or the primary connection fails.

How it works:
- If `MONGO_URI` (from `.env`) is present and reachable, the server connects to that MongoDB.
- If not, the server spins up `mongodb-memory-server` for local development and testing.

Run locally:

```powershell
cd server
npm install
# dev mode with nodemon
npm run dev
```

Notes:
- The in-memory DB is for local development and tests only. Do not use it in production.
- To use a persistent DB, set `MONGO_URI` in `.env` to your MongoDB connection string.
