# CarProbe

**Know your car's weak spots.** Enter your car, see the problems it's known for, check them in minutes, dig deeper by symptom, and find the exact part to fix it.

**Live:** https://5kf2c9bzsv-commits.github.io/carprobe/

## Site layout
- `index.html`: the landing page (hero, how it works, features, a live weak-point demo with no login, comparison table, FAQ).
- `app/index.html`: the app (accounts, garage, weak points, dig deeper, part finder, diagnosis log).
- `data.js`: car data shared by both pages: 17 models, 53 weak points, 41 symptoms. These are starter notes and must be reviewed by a mechanic.

## Tech
- Static files with no build step. Hosted on GitHub Pages (main, / root).
- Supabase (`startly-ireland`): auth with username or email login (`login` edge function), plus `cars` and `diagnoses` tables with owner-only row-level security.
- supabase-js 2.45.4 from jsDelivr, with unpkg as a fallback.

CarProbe gives general guidance only. Always confirm a fault and part fitment with a qualified mechanic.
