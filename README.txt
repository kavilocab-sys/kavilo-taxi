KAVILO TAXI WEBSITE SOURCE - FRONTEND STARTER

Brand:
- Website name: KAVILO TAXI
- Original supplied logo included in assets/kavilo-logo.jpg
- English UI only
- Separate HTML pages; not a single-page scrolling site

Included:
- Customer booking flow pages
- Shared Taxi (max 3 seats)
- Private Sedan (up to 4 passengers) / SUV (up to 5 passengers)
- Two-way 52-zone rate data from the user's supplied PDF
- Customer sees only the fare for the selected booking, not the full rate card
- 10% booking-wise commission field in schema
- >5 km unlisted-zone requests flagged for Admin fare approval
- Driver and Admin panel starter screens
- Supabase SQL schema and 52-zone seed file

IMPORTANT IMPLEMENTATION LIMITATIONS:
1. This is a static frontend starter. The forms currently use browser session/local storage for a demo only.
2. Real immediate booking confirmation, customer phone + 4-digit passcode authentication, driver acceptance, commission settlement, and Admin approvals require a secure backend.
3. Driver live tracking after acceptance requires HTTPS, browser/device location permission, a backend realtime channel, and access policies.
4. Actual street/cross/phase geofencing is NOT configured because the rate-card PDF contains area names and fares, not polygon boundaries or verified coordinates. The current prototype asks the customer to choose the matching rate-card zone. Do not assume a guessed geofence.
5. Airport terminal pickup/drop controls, maps and map pin reverse-geocoding need a configured map provider and verified airport pickup points.
6. The supplied PDF has 52 listed rate zones. Fares are stored exactly as transcribed. Review before commercial launch.
7. Do not deploy admin/driver authentication using the demo form. Configure Supabase Auth/RLS or another secure backend first. Never place service-role secrets in browser JS.
8. GitHub Pages can host the static frontend, but it cannot run server-side booking logic by itself.

Run locally:
- Extract ZIP.
- Open index.html in a browser (some browsers block fetch() from file://; use GitHub Pages or a local static server).
- For GitHub Pages, upload all files to a public repository and enable Settings > Pages > Deploy from branch > main / root.

Rate card:
- 52 areas loaded from KAVILO_Two_Way_Rate_Card.pdf.
- City → Airport and Airport → City fare columns retained separately.

This is not yet a production-ready live taxi booking platform or a compiled Android APK.
