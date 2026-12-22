# Crown & Seal Studio — website

One-page studio site: features, live demo (S&N, with the couple's permission), colour themes, packages, FAQ and an enquiry form.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Where to change things

- **All wording (English + Burmese)** → `src/data/content.ts` (English page `/`, Burmese page `/my`)
- **Prices, contact number, colour themes, demo** → `src/data/studio.ts`
  The phone number is never shown on the page; buttons only link to WhatsApp / call.
- **Design cards per package** (`/designs/<package>`, and the "View sample" link on the package card)
  → add an entry to that package's `designs` list in `src/data/studio.ts` (name, live sample link,
  colours) and two phone screenshots (390×845) in `public/images/designs/`. The page itself is
  `src/components/DesignsPage.tsx`.
- **Each section's look** → one file per section in `src/components/` (Hero, Features, LiveDemo,
  Packages, Themes, HowItWorks, Contact = footer, Header). Colours and fonts: `src/app/globals.css`.
- **Demo screenshots** → `npm run generate:shots` (re-captures the live S&N site), `npm run generate:qr`.

## Enquiry form

Saves to the Supabase table `studio_enquiries` (run `supabase/0001_studio_enquiries.sql` once in the SQL Editor).
Needs `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (see `.env.example`; on Vercel under Environment Variables).
Each enquiry is also emailed to the studio when `RESEND_API_KEY` and `ENQUIRY_EMAIL` are set.
If saving fails, the visitor is offered WhatsApp with their details already typed in, so no enquiry is lost.
Read enquiries in Supabase → Table Editor → `studio_enquiries`.
