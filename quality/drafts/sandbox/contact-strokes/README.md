# Contact strokes

Review-only pointer prototype for drawing Hunt and Intercept orders on a canvas. Open `demo.html` locally to try it.

- Load `contact-strokes.js` as a classic script.
- Call `InkContactStrokes.attach(canvas, options)`.
- Set `mode` to `hunt` or `intercept`; Hunt also requires `visibility: 'visible'` and a selected `target`.
- Handle emitted orders with `onOrder(order)`; paths use normalized 0–1 canvas coordinates.
- Judge: strokes track pointer input, hidden targets cannot produce Hunt orders, and Intercept keeps the player's chosen endpoint.

No game integration, server validation, or hidden-enemy data access is included.
