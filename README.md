# Ink Skirmish

A 5v5 battle game where you draw your orders. Sketch an attack arrow and a defense line on a map that flows in the wind, then watch the battle play out.

**Play Classic:** https://operationsresearchbit.github.io/Ink-Skirmish/

**Play 5v5:** https://operationsresearchbit.github.io/Ink-Skirmish/5v5/

## How to play

1. Tap **Play now**. Bots fill any empty seats.
2. Read the scout's tip. It is often right, but not always.
3. Draw one attack arrow and one defense line, then tap **Ready**.
4. Watch the battle at the Ridge, Bridge and Village.

A spot is captured when its attackers outnumber its defenders. Capture more spots than the other team to win.

| Result | Coins | XP |
| --- | --- | --- |
| Win | 50 | 40 |
| Draw | 25 | 20 |
| Loss | 10 | 10 |

You must draw at least one order to earn rewards.

## 5v5 with friends

Open `/5v5/`, join a room and send the invite link. Up to ten players pick teams and the host starts. Bots take any open seats.

## How it works

- `docs/index.html`: the game, hosted on GitHub Pages
- `docs/5v5/index.html`: 5v5 invite rooms
- `docs/ink-tides/`: the Ink Tides theme and its preview page
- `docs/recovery/`: the recovery code dialog
- `server.js`: matchmaking, bots, scoring and rewards, hosted on a Node server such as Render

Teammates see each other's strokes live. Enemy orders stay hidden until orders lock, and the server decides the results.

The game can draw with the experimental HTML-in-Canvas API: add `?hic=1` to the address in a browser that supports it.

## Ink Tides theme

`docs/ink-tides/` holds the Ink Tides look: red and blue ink spreading across wet paper. It plays as the startup bloom, while the server wakes, and in both lobbies, where the tides move toward each other as players join and swirl where they meet. Open `/ink-tides/` to preview it. It respects reduced-motion settings.

## Recovery code

Tap **Recovery code** under the game to see your code. Enter it in another browser to get your coins and XP back there. Keep it private, because anyone with it can use your wallet. Wallets live in `wallets.json` on the server, so a redeploy on a free Render plan clears them. To keep them, add a persistent disk on Render and set the `WALLETS` environment variable to a file on it, such as `/data/wallets.json`.

## Run locally

Requires Node 18 or newer.

```
npm install
npm start
```

In `docs/index.html`, set `const SERVER=''`, then open http://localhost:3000. Restore your server address before committing.

## Deploy

- **Page:** Settings > Pages > Deploy from a branch > `main`, `/docs`
- **Server:** create a Render web service with build command `npm install` and start command `npm start`
- **Connect:** set `SERVER` in `docs/index.html` to `wss://your-app.onrender.com`

On Render's free plan the server sleeps when idle, so the first visit can take about a minute. Coins and XP are stored in a local file and reset when the server restarts, redeploys or sleeps.

## Roadmap

- Arrow paths and defense lines that affect the battle
- A second wave of orders
- Practice round
- A color war theme with unlockable cosmetics
- Accounts, a database and connection limits
