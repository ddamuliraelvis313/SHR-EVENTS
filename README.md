# SHR EVENTS Website

A responsive event design and decoration website for SHR EVENTS, located in Katale Lunya. Services include weddings, birthday parties, funerals, graduation parties, anniversaries, baby showers and other events.

## Included
- `index.html` — main website with Home, About, Services, Gallery, Packages, Booking and Contact sections.
- `style.css` — responsive champagne-gold, cream, black and white styling.
- `app.js` — mobile navigation, gallery filters and WhatsApp booking enquiry.
- `config.js` — business settings.
- `admin.html` — administration setup guidance.
- `supabase-schema.sql` — starter bookings table and safe public insert policy.

## 1. Preview locally
Download and extract the ZIP. Open `index.html` in a modern browser. For a local development server, use VS Code's Live Server extension.

## 2. Configure WhatsApp
Open `config.js` and replace `256700000000` with the SHR EVENTS WhatsApp number in international format, digits only. Example format for a Ugandan number: `2567XXXXXXXX` (do not include `+`, spaces or dashes).

The booking form opens WhatsApp with the customer’s details. The customer must press Send. A WhatsApp enquiry is not an automatic booking confirmation.

## 3. Business information added
The website identifies SHR EVENTS as located in Katale Lunya and lists weddings, birthday parties, funerals, graduation parties, anniversaries, baby showers, introduction ceremonies, corporate functions, church functions and other events.

## 4. Add your remaining business details
Edit the contact details in `index.html` and `config.js`. Replace illustrative stock photographs with SHR EVENTS-owned or properly licensed photographs. Add verified testimonials only with customer permission. Confirm package inclusions and prices before displaying them.

## 5. Database and admin dashboard
The public site currently does not store bookings in a database. To store and manage bookings:
1. Create a Supabase project.
2. Open SQL Editor and run `supabase-schema.sql`.
3. Configure Supabase Auth for the business administrator.
4. Add the Supabase project URL and public anon key to `config.js`.
5. Build authenticated admin functions and strict row-level security policies for approved admin user IDs.
6. Never place a Supabase service-role key in front-end JavaScript.

`admin.html` is a setup page, not a completed authenticated dashboard. Do not treat it as secure booking management until authentication and admin-only database policies have been implemented.

## 6. Publish with GitHub Pages
1. Create a GitHub repository, e.g. `shr-events`.
2. Upload all project files and folders to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and open the displayed website URL.

GitHub Pages hosts the static website only. A secure backend/database must be hosted separately (for example, Supabase or a trusted server).

## Important launch notes
- Prices are intentionally not invented; request a quotation until SHR EVENTS confirms rates.
- Contact details are placeholders.
- Sample photos are illustrative remote Unsplash images and require internet access. Replace them with your own portfolio for a genuine business presentation.
- Add a privacy notice and obtain consent before collecting or storing customer information.
