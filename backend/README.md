# Backend — MedicoSlot

This folder holds the server side of MedicoSlot. It uses **Node.js** with **Express.js** and **dotenv**.

## Files

- `server.js` — starts the Express server and listens on `PORT` (default: 5000).
- `.env` — (create this later) holds secrets such as the port number and database URL. It is ignored by Git.
- `package.json` — lists the project's dependencies and scripts.
- `node_modules/` — installed packages (ignored by Git).

## How to run

```bash
cd backend
node server.js
```

Then open http://localhost:5000 in your browser. Press Ctrl+C to stop.
