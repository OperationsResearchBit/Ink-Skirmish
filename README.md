# Ink Skirmish: a draw-your-orders strategy game for your browser

Welcome, commander, and pull up a chair. Ink Skirmish is a free 5v5 multiplayer strategy game you can play in your browser, with no download and no account. Draw an attack arrow and a defense line on a hand-inked battle map, outguess the other team, and watch your orders play out.

It is easy to learn: your first battle needs just two lines. Play right away with bots, or send friends an invite link for a 5v5 room. If you like tactics games, tabletop wargames or a good bluff, you're in the right place.

**Play Classic:** https://operationsresearchbit.github.io/Ink-Skirmish/

**Play 5v5:** https://operationsresearchbit.github.io/Ink-Skirmish/5v5/

**Official Game Wiki:** [Player guides, rules and multiplayer help](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki)

## How to play

1. Tap **Play now**. Bots fill any empty seats.
2. Read the scout's tip. It is often right, but not always.
3. Draw one attack arrow and one defense line, then tap **Ready**.
4. Watch the battle at the Ridge, Bridge and Village.

Attackers resolve in arrival order. Defenders stop attackers only on the same approach side, and in-match effects can change blocking strength. Any attacker that gets through captures the spot. Capture more spots than the other team to win. See the [Official Game Wiki](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki) for the full rules.

| Result | Coins | XP |
| --- | --- | --- |
| Win | 50 | 40 |
| Draw | 25 | 20 |
| Loss | 10 | 10 |

You must draw at least one order to earn rewards.

## Watching the battle

- Spots resolve one at a time: Ridge, then Bridge, then Village, under a spotlight.
- A front line moves toward the other side where you take a spot, and toward yours where they take one. The dashed line shows where it started.
- Each result shows as a large plaque, then shrinks to a tag such as **Bridge · Captured**.
- Your followed squad is tagged **YOU**. Tap another of your squads to follow it instead.
- Add `?pixi=1` to the address to try an extra watercolour territory wash, drawn with PixiJS from a CDN.

## 5v5 with friends

Open `/5v5/`, join a room and send the invite link. Up to ten players pick teams and the host starts. Bots take any open seats.

## How it works

- `docs/index.html`: the game, hosted on GitHub Pages
- `docs/5v5/index.html`: 5v5 invite rooms
- `docs/ink-tides/`: the Ink Tides theme (`noise.js`, `pixel.js`, `ink-tides.js`) and its preview page
- `docs/banner/`: the banner, split by job: `data.js` (lists and shared state), `body.js`/`pole.js` (cloth), `icon.js`, `chip.js`, `pane-*.js` (Options panes), `mount.js`; `banner.js` is the public API
- `docs/skins/`: line skins, one file each (`crayon.js`, `pencil.js`, `powder.js`) on top of `skins.js`
- `docs/sound/`: synthesized sound (`core.js`, `pen.js`, `fx.js`, `battle.js`, `sound.js`)
- `docs/recovery/`: the recovery code dialog (`dialog.js`, `copy.js`, `recovery.js`)
- `docs/ink-flow/`: the ink on the result screen: a small fluid simulation (`FLOW`) that bends the page when you drag; `glue.js` feeds it to the cloth shader.
- `docs/game/`: the game itself, split into small files. `boot.js` loads them in order; `mode-quick.js` holds what is specific to Quick play.
- `docs/5v5/`: the 5v5 page plus its own files (`mode.js`, `lobby.js`, `lobbyicon.js`). Anything 5v5-only goes here.
- `server/`: everything for the Node server (the repo root holds only this README, the license and `.gitignore`). `server.js` starts it; `lib/` has the pieces: `rules.js` (pure capture and payout rules, no network), `conn.js` (message routing), `quick.js` and `room5.js` (lobbies), `seat.js` (seat and team picking they share), `match.js`, `orders.js`, `resolve.js`, `finish.js` (a match), `wallet.js`, `shop.js`, `shopop.js`, `recover.js`, `hello.js`, `sweep.js`, `config.js`, `state.js`, `net.js`. Also `bots.js`, `package.json`, `store/` (`file.js` local file, `remote.js` Supabase, `rest.js` its request helper), `test/` (run `node test/run.js` in `server/`) and `supabase.sql`.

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

Set up Supabase wallet storage first (see Wallet storage), or players will lose progress when the server restarts.

## Recovery code

Open **Options > Account** and tap **Show recovery code**. Enter it in another browser to get your painter name, coins, XP, banner and awards back there. Keep it private, because anyone with it can use your wallet. Wallets are stored in Supabase (see Wallet storage below). If the server doesn't recognise your saved wallet, the game says so and you can restore it with your code.

## Run locally

Requires Node 18 or newer.

```
cd server
npm install
npm start
```

In `docs/game/state.js`, set `const SERVER=''`, then open http://localhost:3000. Restore your server address before committing.

## Wallet storage

Wallets (coins, XP, banner, awards, recovery code) are kept in memory and saved to a Supabase table about a second after each change.

1. Create a Supabase project and run `server/supabase.sql` in its SQL Editor. It creates the `wallets` table and locks it so the public key cannot read it.
2. In Render, set two environment variables on the web service: `SUPABASE_URL` (the project URL) and `SUPABASE_SERVICE_KEY` (the `service_role` key). Keep the key secret. Never put it in the repo or in `docs/`.
3. Redeploy. The server log should say `storage: Supabase`.

Wallets with 0 coins, 0 XP and no finished match that have not been seen for 30 days are removed automatically (set `STALE_DAYS` to change this). Wallets with any progress are never removed.

Without those variables the server falls back to `wallets.json` (or the file named by `WALLETS`), which a free Render plan wipes on every redeploy. If the variables are set but wrong, the server refuses to start rather than running with empty wallets.

## Deploy

- **Page:** Settings > Pages > Deploy from a branch > `main`, `/docs`
- **Server:** create a Render web service with **Root Directory** `server`, build command `npm install` and start command `npm start`, plus the two Supabase variables above
- **Connect:** set `SERVER` in `docs/index.html` and `docs/5v5/index.html` to `wss://your-app.onrender.com`

On Render's free plan the server sleeps when idle, so the first visit can take about a minute. Wallets are not affected by sleeping or redeploys once Supabase is set up.

## Player guide

The [Official Ink Skirmish Wiki](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki) is the player reference for controls, battle rules, fog of war, commander abilities, progression, terrain, linking, multiplayer and ladder play.

Start with the [Getting Started guide](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki/Getting-Started) or look up a specific mechanic in the [Battle Rules](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki/Battle-Rules). The wiki is maintained separately from this repository README so player explanations can evolve without mixing them into developer setup notes.
