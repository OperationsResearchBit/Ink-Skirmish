# Ink Skirmish

## GitHub Pages (the game page; it needs the server below)
1. Push this folder to a GitHub repository.
2. Settings > Pages > Deploy from a branch > `main`, folder `/docs`.
3. Open https://USERNAME.github.io/REPO/

## Online multiplayer
GitHub Pages only serves static files, so `server.js` must run on a Node host with WebSockets (`npm install`, `npm start`).
Set `SERVER` in `docs/index.html` to its `wss://` address.

Before a public launch: add real accounts, a database and connection limits.
