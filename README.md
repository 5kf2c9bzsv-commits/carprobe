# Carwise

Enter your car, see the problems it's known for, check them in minutes, and find the right part.

**Live:** https://5kf2c9bzsv-commits.github.io/carwise/

## How it works
1. **Add your car:** make, model, year, mileage. 17 common models have weak-point notes; any other car can still be diagnosed by symptom.
2. **Known weak points:** sorted by risk and by whether they apply to your year. Each one lists the signs, quick checks and how to rule it out.
3. **Dig deeper:** if nothing matches, pick what you hear, see, smell or feel (41 symptoms) to get likely causes, easiest checks first.
4. **Find the part:** exact part names plus searches on Amazon, eBay, Google Shopping and AliExpress, an OEM part-number lookup, how-to videos and nearby shops.
5. **Garage + diagnosis log:** saved per account (Maybe / Found it / Ruled out / Fixed).

## Tech
- One static file (`index.html`) with no build step. Hosted on GitHub Pages.
- Supabase (`startly-ireland`): auth with username or email login (`login` edge function), plus `cars` and `diagnoses` tables with owner-only row-level security.
- supabase-js 2.45.4 from jsDelivr, with unpkg as a fallback.

The car data is starter notes and must be reviewed by a mechanic. Carwise gives general guidance only.
