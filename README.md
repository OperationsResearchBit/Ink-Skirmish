# Grid Command

## GitHub Pages (solo vs bots, works right away)
1. Push this folder to a GitHub repository.
2. Settings > Pages > Deploy from a branch > `main`, folder `/docs`.
3. Open https://USERNAME.github.io/REPO/

## Online multiplayer
GitHub Pages only serves static files, so `server.js` must run on a Node host with WebSockets (`npm install`, `npm start`).
Then set `SERVER` in `docs/online.html` to its `wss://` address. Players use https://USERNAME.github.io/REPO/online.html

Before a public launch: add real accounts, a database and connection limits.
