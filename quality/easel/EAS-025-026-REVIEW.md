# Review: EAS-025 wakes, EAS-026 lock surge (`974110f`)

Source review only; not watched on screen.

- Pass: drawn under tokens (`trails-drawmarch.js`).
- Pass: wakes use your team's orders only (`server/lib/resolve.js`).
- Pass: the swirls are fixed shapes, so they reveal no orders.
- Pass: off with reduced motion or `?wake=0`; `FLOW` untouched.
- Open: frame time on a phone (`?perf=1`) and owner look check.

Watched later (headless, 390x844): **wakes do not show**, because the march
never repaints. With the [EAS-044](SHIP-EAS-044.md) patch they trail the dots.
