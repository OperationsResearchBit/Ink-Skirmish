# TICKET EAS-045: March and folded Muster on by default (P1, ready)

Owner approved (Jan 1, 2027).

**Patch:** `git apply quality/easel/fix-045-defaults.patch`
March animation runs unless `?march=0`. The Muster card starts folded under
800px tall unless `?muster=open`. Reduced motion is unchanged.

**Checked (headless, local server):** march redraws 49 by default, 1 with
`?march=0` (390x844); Muster folded by default, open with `?muster=open`
(360x640). No page errors. Both files stay under 2 KB.

**Not tested:** phone frame time, 5v5, live server.

**Rollback:** `git apply -R quality/easel/fix-045-defaults.patch`
