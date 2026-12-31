# EAS-041: Muster footer style is lost (P3, ready)

`docs/game/muster-style-b.js` has a double backslash before the first
`.muster-foot` rule, so the browser drops that rule. In portrait the footer
shows at 12px, left aligned, dark, not 10px, centered, muted.

Fix (from repo root, removes one byte):

    sed -i 's/\\\\n\.muster-foot/\\n.muster-foot/' docs/game/muster-style-b.js

Checked in headless Chromium at 390x700 with both Muster stylesheets and
sample markup: footer goes 12px/start to 10px/center. `node --check` passes.
Not tested: a real match, phone.

Accept: open Muster in portrait; the footer is small and centered.
Rollback: revert the commit.
