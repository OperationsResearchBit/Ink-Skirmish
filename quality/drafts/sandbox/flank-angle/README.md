# Flank angle sandbox

Open `demo.html` locally. It reports the angle between the final 60px path-window chord and a supplied facing vector. This is deliberately the net approach direction across the window, not merely the last pointer segment.

Run the regression checks from this folder's parent with `node strategy-prototypes.test.js`. Tests cover frontal/rear angles, curved paths, different point densities, zero-length paths, and missing facing.

Geometry test only, not a game mechanic. No runtime files are touched.
