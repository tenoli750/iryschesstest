# Maintenance checklist

Use this checklist before deploying Irys Chess updates.

## Server

- Run the Node server locally after changing room or password behavior.
- Keep `env.example` aligned with required runtime variables.
- Review `server/server.js` and `index.js` together when routing changes.

## Frontend

- Check board rendering and custom piece loading after asset or config changes.
- Keep `CUSTOM_PIECES_GUIDE.md` updated when the piece format changes.

## Deployment

- Confirm `railway.json` and `ecosystem.config.js` still match the intended
  process command.
