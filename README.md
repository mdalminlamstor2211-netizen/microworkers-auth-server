# Microworkers Auth Server

Central password verification server for the Microworkers Helper extension.

## Features
- Verify SHA-256 password hashes from clients.
- Password updates invalidate all old sessions.
- Admin routes protected by `ADMIN_SECRET` (default: `my_admin_1234`).

## Deployment (Render)
1. Upload this folder to a GitHub repo.
2. Go to [https://render.com](https://render.com) → New Web Service.
3. Connect the repo.
4. Build command: `npm install`
5. Start command: `node index.js`
6. Environment variable (optional override):
   - `ADMIN_SECRET=my_admin_1234`
7. Deploy → Example: `https://microworkers-auth-server.onrender.com/status`
