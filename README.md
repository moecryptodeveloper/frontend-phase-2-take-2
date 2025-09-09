# LinkedIn Backend (Phase 2)

## Setup

1. Copy `.env.example` to `.env` and set your Supabase credentials.
2. Run locally:
   ```bash
   npm install
   npm start
   ```

## Deploy on Render

1. Push this repo to GitHub.
2. Create a new **Web Service** on Render and connect the repo.
3. Set Environment Variables in Render:
   - SUPABASE_URL = your project url (https://xxx.supabase.co)
   - SUPABASE_KEY = your Supabase service_role key
   - PORT = 4000
4. Build command: `npm install`
5. Start command: `npm start`
6. After deploy, visit `/` to see `{ "status": "ok" }`.
7. API base URL will be: `https://<your-service>.onrender.com/api/accounts`
