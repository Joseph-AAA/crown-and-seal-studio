# Crown & Seal Studio — website

One-page studio site: features, live demo (S&N, with the couple's permission), colour themes, packages, FAQ and an enquiry form.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Where to change things

- **All wording, prices, add-ons, FAQ, contact number** → `src/data/studio.ts`
  The phone number is never shown on the page; buttons only link to WhatsApp / call.
- **Design previews per package** (later) → add entries to each package's `designs` list in the same file.
- **Demo screenshots** → `npm run generate:shots` (re-captures the live S&N site), `npm run generate:qr`.

## Enquiry form

Saves to the Supabase table `studio_enquiries` (run `supabase/0001_studio_enquiries.sql` once in the SQL Editor).
Needs `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (see `.env.example`; on Vercel under Environment Variables).
If saving fails, the visitor is offered WhatsApp with their details already typed in, so no enquiry is lost.
Read enquiries in Supabase → Table Editor → `studio_enquiries`.
