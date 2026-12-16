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
- `docs/banner/`: the banner (pole, trim, emblem), the small name icon and the Options panel pieces
- `docs/recovery/`: the recovery code dialog
- `server.js`: matchmaking, bots, scoring and rewards, hosted on a Node server such as Render

Teammates see each other's strokes live. Enemy orders stay hidden until orders lock, and the server decides the results.

## Ink Tides theme

`docs/ink-tides/` holds the Ink Tides look: red and blue ink spreading across wet paper. It plays as the startup bloom, while the server wakes, and in both lobbies, where the tides move toward each other as players join and swirl where they meet. Open `/ink-tides/` to preview it. It respects reduced-motion settings.

## Banner, painter names and awards

The map hangs on a banner that waves in the wind. Open **Options** (bottom right):

- **Play:** a big Play button, the wind slider and links.
- **Banner:** pick a color, pattern and emblem. Locked items show a coin price or an XP requirement, and the server checks every purchase. The same banner appears as a small icon next to your name and your HQ.
- **Awards:** small coin rewards with progress bars: First Splat, Fresh Paint, Top Brush, Studio Regular, Gallery Wall, Old Master.
- **Account:** your painter name, level and the recovery code.

Everyone gets a painter name such as Matisse15 or Frida42. Choices are fixed lists, so there is no free text to moderate.

## Publish on itch.io

1. Zip the contents of `docs/` so that `index.html` sits at the top of the zip, not inside a `docs` folder. Leave out any `*.local.html` test copies.
2. On itch.io choose **Create new project > Kind of project: HTML** and upload the zip. Tick **This file will be played in the browser**.
3. Set the viewport to about 960 x 640 and enable the fullscreen button.
4. Make sure `SERVER` in `docs/index.html` and `docs/5v5/index.html` points at your live `wss://` server. The server accepts connections from any origin, so itch's game frame works.
5. Test inside itch's frame before going public: touch drawing on a phone, the recovery code Copy button, and the links.
6. Suggested page text: no account needed, your progress is kept by a recovery code, no personal data is collected. Add a cover image (630 x 500) and a GIF of the banner waving.

Before a public launch, move wallets off the temporary disk (see the backlog), or players will lose progress when the server restarts.

## Recovery code

Open **Options > Account** and tap **Show recovery code**. Enter it in another browser to get your painter name, coins, XP, banner and awards back there. Keep it private, because anyone with it can use your wallet. Wallets live in `wallets.json` on the server, so a redeploy on a free Render plan clears them. To keep them, add a persistent disk on Render and set the `WALLETS` environment variable to a file on it, such as `/data/wallets.json`.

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
- Teammates see each other's banners and painter names
- Skins for crayon, pencil and powder
- A database for wallets, accounts and connection limits

See `BACKLOG.md` for the full list.
