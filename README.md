# CAC Payback Steroid

![CAC Payback Steroid](assets/hero.svg)

**Which channel pays back — and which quietly burns cash?**

> Proof: CAC, LTV and payback ranked per channel from your own spend and conversion numbers; the LTV model's limits are stated in the app.
> **Try it: open `index.html`, enter two channels, compare payback months.**

## Problem
Rank every acquisition channel by CAC, LTV, LTV:CAC and payback months in seconds. One free file, your numbers never leave your browser.

## Result
Enter spend, new customers, monthly ARPA, gross margin % and monthly churn % per channel. You get CAC, LTV, LTV:CAC, payback months and a scale / watch / fix-or-cut verdict, ranked best-first.

- ✅ Real engine, not a mockup — every number is computed live from your inputs
- ✅ One free file (`index.html`), no CDN, no build step, no sign-up
- ✅ Local-first: autosaves to `localStorage`, export/import JSON
- ✅ Sample data included, mobile-friendly, keyboard-accessible (labels, focus rings, aria-live results)

## Try it
1. Download this repo (or just `index.html`).
2. Open `index.html` in any modern browser — double-click works, offline too.
3. Edit the sample numbers, or import your own JSON. That's it.

Run the tests (Node, no dependencies):

```bash
node tests/test.js
```

## Honest limits
- LTV uses the simple `ARPA × margin ÷ churn` model (60-month cap at zero churn); real LTV needs cohort survival curves.
- Fully-loaded CAC (salaries, tools, overhead) is only as complete as the spend you enter.
- No ad-platform integrations — by design: no accounts, no paid APIs, no data leaving the browser.
- Estimates for discussion and prioritisation, not financial advice.
