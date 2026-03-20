# Brewing Brothers — Recipes
**Version:** 2.0 | **Updated:** March 2026

Step-by-step build instructions for funnel sections and pages.

---

## Recipe: One-Page Product Funnel (Complete)

### Sequence (in order):
1. Urgency bar (CF-P5) — countdown + batch-limited copy
2. Hero section (CF-P1) — headline + dual CTA + trust badges
3. Benefits 3-card — Freshness / Transparency / Taste
4. Testimonials (CF-P4) — 3 customer quotes BEFORE pricing
5. CTA repeat (CF-P8) — Order Now after social proof
6. Pricing 3-tier (CF-P3) — Single / 6-Pack / 12-Pack
7. CTA repeat — Order Now after pricing
8. Pickup form — reserve now, pay on pickup
9. FAQ — 6 objection-handling questions
10. Final CTA section — dark amber-900 background, dual CTA
11. Footer

### Conversion logic:
- Build desire (hero + benefits)
- Build trust (testimonials + badges)
- Make the ask (pricing)
- Reduce friction (FAQ)
- Final push (sticky bar + footer CTA)

---

## Recipe: Pickup Reservation Flow

1. Customer clicks "Reserve Pickup"
2. Scrolls to #pickup section
3. Fills 4-field form (name/email/phone/quantity)
4. Submits → POST /api/reserve-pickup
5. API validates fields → forwards to Apps Script webhook
6. Apps Script writes row to Google Sheets "Reservations" tab
7. Apps Script sends confirmation email via MailApp
8. User redirected to /thank-you?type=pickup
9. Owner reviews Google Sheets → calls customer → confirms timing

---

## Recipe: Deploy to Vercel

1. `git add .`
2. `git commit -m "descriptive message"`
3. `git push origin master` (ALWAYS master, never main)
4. Vercel auto-detects push → builds Next.js → deploys
5. Verify at: https://brewing-brothers-funnel.vercel.app
6. Check env vars if anything fails: Vercel → Settings → Environment Variables

---

## Recipe: Stripe Integration (Phase 2)

1. Create Stripe account at stripe.com
2. Create 3 products in Stripe Dashboard > Products
3. Copy Price IDs (price_xxxxx format)
4. Create `app/api/checkout/route.ts` (see PDF8 Section 7 for code)
5. Replace `alert()` in pricing cards with fetch to /api/checkout
6. Add env vars to Vercel: STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
7. Add NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app
8. Deploy via git push origin master
9. Test with Stripe test card: 4242 4242 4242 4242

---

## Recipe: Add Real Testimonials

1. Get 3 real quotes from actual customers (client action)
2. Include: quote text + customer name + city (Sacramento/Orangevale/Folsom preferred) + product purchased
3. Replace placeholder entries in the testimonials section of app/page.tsx
4. Commit and push

---

## Recipe: Set Up CRM Pipeline (Freshsales or Zoho)

Pipeline stages:
1. New Lead → Form submitted, row in Google Sheets
2. Contacted → Owner called/texted customer
3. Pickup Confirmed → Customer confirmed date/time
4. Ready for Pickup → Order prepared, batch pressed
5. Completed → Customer picked up, paid in person
6. Follow-Up → 3-day review request sent
