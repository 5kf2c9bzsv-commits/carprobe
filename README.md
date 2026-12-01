# CarScope

**Find out what's wrong with your car.** Enter your car, see the problems it's known for, check them in minutes, dig deeper by symptom or fault code, and find the exact part to fix it.

**Live:** https://5kf2c9bzsv-commits.github.io/carprobe/

## Site layout
- `index.html`: the website (hero with a live weak-point demo, how it works, features, covered models, pricing, FAQ, contact form).
- `app/index.html`: the app (accounts, garage, weak points, dig deeper, describe it, fault codes, part finder, service reminders, recalls, history, settings).
- `data.js`: car data shared by both pages: 80 models, 82 weak points, 57 symptoms. Starter notes that must be reviewed by a mechanic.
- `codes.js`: about 200 OBD-II fault codes with plain meanings, urgency, causes and parts, plus a reader for any other code.
- `i18n.js`: interface text in 11 languages (Arabic shown right to left). Car guides are English for now.
- `pricing.js`: plans and regional prices; the region is detected automatically.
- `terms.html`, `privacy.html`, `brand.html`: Terms of Service, Privacy Policy and the brand guide.

## Tech
- Static files with no build step. Hosted on GitHub Pages (main, / root).
- Supabase: auth with username or email login (`login` edge function, with failed-login throttling), owner-only row-level security on every table, and edge functions for password change, account deletion and test-plan switching.
- Contact form messages land in the `contact_messages` table (insert only from the site; read them in the Supabase dashboard).
- supabase-js 2.45.4 from jsDelivr, with unpkg as a fallback.

CarScope gives general guidance only. Always confirm a fault and part fitment with a qualified mechanic.
