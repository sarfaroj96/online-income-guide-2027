# 2027 में Online Income कैसे शुरू करें? – Beginner Action Guide (Landing Page)

Premium, mobile-first, honest digital product sales landing page built with clean HTML5, CSS3, and vanilla JavaScript.

## Files Included
- `index.html` — Complete landing page (Hero, Problem, What You Get, Bonuses, How It Works, Illustrative Earning Examples, Honest Outcomes, Static Trust Notice, 10-question FAQ, Final Offer, Footer & Sticky Mobile CTA)
- `config.js` — Single file to configure checkout link, download links, support email, optional genuine previous price, analytics IDs, and optional verified live-order endpoint
- `styles.css` — Dark navy & royal purple gradient design system with bright yellow/green CTA accents and Devanagari + Latin typography
- `script.js` — Scroll progress, sticky mobile bar, FAQ accordion, subtle 3D cover tilt, reveal animations, analytics hooks, checkout modal placeholder, and thank-you page download wiring
- `thank-you.html` — Post-payment thank-you & download page
- `privacy.html`, `terms.html`, `refund.html` — Trust & transparency policy pages
- `assets/og-banner.svg` — Social share preview graphic

## Quick Launch Checklist (Edit `config.js`)
1. Set `checkoutUrl` to your real payment page (Razorpay, Superprofile, Cosmofeed, Cashfree, etc.).
2. Set `ebookDownloadUrl`, `bonusTrackerDownloadUrl`, and `bonusPromptsDownloadUrl` for `thank-you.html`.
3. Update `supportEmail` and `brandName`.
4. Leave `originalPrice: null` unless you genuinely sold the guide at a higher previous price (e.g., `299`).
5. Optional: Add your `metaPixelId` and/or `ga4MeasurementId`.
6. Review `refund.html`, `privacy.html`, and `terms.html` before publishing.
7. Once genuine buyers share feedback with permission, replace the `#goals` section in `index.html` with real testimonials.
8. Only show bonuses in `#bonuses` that are actually included in your checkout delivery.

## Deploy on GitHub Pages
1. Create a new GitHub repo (e.g. `online-income-guide-2027`).
2. Upload/push all files from this folder to `main`.
3. Enable **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
4. Update Open Graph image URLs in `index.html` to your live HTTPS URL (ideally a 1200×630 PNG export of `assets/og-banner.svg` for best WhatsApp/Facebook preview support).
