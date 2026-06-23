# Hotel Monument 1880 — Website

Marketing site for **Hotel Monument 1880**, a boutique 4★ hotel set in a restored
1880 landmark building in the Chugureti district of Tbilisi, Georgia.

Built as a fast, dependency-free **static site** so it deploys to **Cloudflare Pages**
with zero build configuration.

## Pages

| Page | File | Notes |
|------|------|-------|
| Home | `index.html` | Hero, quick availability bar, rooms, rooftop, reviews, location |
| About | `about.html` | Story of the 1880 building, philosophy, services & amenities |
| Gallery | `gallery.html` | Masonry photo grid with a keyboard-accessible lightbox |
| Booking | `booking.html` | **UI only** — date/room picker with live price summary (no backend yet) |
| Contact | `contact.html` | Address, phone, email, message form, map, directions |

## Tech

- Plain HTML, one CSS file (`assets/css/styles.css`), one JS file (`assets/js/main.js`).
- No framework, no build step, no npm install. Just static files.
- Fonts: Google Fonts (Playfair Display + Jost).
- Map: embedded OpenStreetMap (no API key).
- All photography is the hotel's own, stored locally in `assets/images/`.

## Content sources

Real hotel details (address, room types, amenities, reviews, photography) were taken
from the hotel's official listing, Booking.com and TripAdvisor.

> **Please confirm before launch:** the reservations email `reservations@monument1880.ge`
> is a placeholder. The phone (`+995 577 769 444`) and address are from public listings —
> verify they are current.

## Local preview

```bash
# Any static server works, e.g.:
python3 -m http.server 8080
# then open http://localhost:8080
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Deploy. `_headers` (caching/security) and `_redirects` (pretty URLs) are applied automatically.

## Booking backend (later)

`booking.html` submits nothing yet. To make it live, point the form (`[data-booking-form]`)
at a Cloudflare Pages Function (`/functions/booking.js`) or an external booking engine /
channel manager, and replace the demo confirmation message in `assets/js/main.js`.
