# ClickFunnels Implementation Notes
**Updated:** March 2026 | **For:** Code Generator + Execution Sherpa

---

## CURRENT IMPLEMENTATION STATUS

| CF Pattern | Component | File | Status |
|-----------|-----------|------|--------|
| CF-P1 Hero | Hero section | app/page.tsx | ✅ LIVE |
| CF-P2 Lead Magnet | Email popup modal | app/page.tsx | ⚙️ Toggle off |
| CF-P3 Offer Stack | Pricing 3-tier grid | app/page.tsx | ⚠️ Needs Stripe |
| CF-P4 Social Proof | Testimonials 3-card | app/page.tsx | ⚠️ Placeholder data |
| CF-P5 Urgency | Countdown bar | app/page.tsx | ✅ LIVE |
| CF-P6 Order Bump | Checkout add-on | app/api/checkout | ⏳ Phase 4 |
| CF-P7 Thank-You Upsell | Upsell card | app/thank-you/page.tsx | ⚙️ Scaffolded |
| CF-P8 Sticky CTA | Fixed mobile bar | app/page.tsx | ✅ LIVE |

---

## WHAT NEEDS TO BE DONE IN ORDER

### Step 1 — RIGHT NOW (5 minutes)
Add env vars to Vercel:
- NEXT_PUBLIC_THEME=rustic
- NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app

Go to: https://vercel.com/shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel/settings/environment-variables

### Step 2 — Get client data (blockers)
- [ ] Real prices: Single / 6-Pack / 12-Pack
- [ ] 3 real testimonials: quote + name + city + product

### Step 3 — Stripe setup (Phase 2)
- Create Stripe account
- Create 3 products with prices
- Copy Price IDs → Vercel env vars
- Install stripe: `npm install stripe`
- Set NEXT_PUBLIC_STRIPE_ENABLED=true
- Test with 4242 4242 4242 4242

### Step 4 — Real testimonials (Phase 3)
Update TESTIMONIALS array in app/page.tsx:
```typescript
const TESTIMONIALS = [
  { quote: "[real quote]", name: "Sarah M.", location: "Sacramento, CA", product: "6-Pack", stars: 5 },
  { quote: "[real quote]", name: "James T.", location: "Orangevale, CA", product: "12-Pack", stars: 5 },
  { quote: "[real quote]", name: "Lisa R.", location: "Folsom, CA", product: "12-Pack", stars: 5 },
];
```

### Step 5 — HubSpot CRM (Phase 2)
- Create account at hubspot.com/crm
- Build 6-stage pipeline: New → Contacted → Confirmed → Ready → Completed → Follow-Up
- Start logging pickup reservations manually

### Step 6 — Brevo Email (Phase 3)
- Create account at brevo.com
- Get API key
- Add BREVO_API_KEY to Vercel
- Build post-pickup sequence (Day 0 → Day 7 → Day 21)

---

## KNOWN ISSUES

| Issue | Cause | Fix |
|-------|-------|-----|
| Site shows gray (not amber) | NEXT_PUBLIC_THEME not in Vercel | Add rustic to env vars + redeploy |
| Order Now buttons alert() | Stripe not connected | Complete Phase 2 Stripe setup |
| Testimonials are placeholders | Real quotes not collected | Get from client, update TESTIMONIALS |
| Email popup disabled | NEXT_PUBLIC_EMAIL_POPUP_ENABLED=false | Enable after MailerLite setup (Phase 4) |
| Thank-you upsell hidden | Stripe not enabled | Activates when NEXT_PUBLIC_STRIPE_ENABLED=true |

---

## TESTING CHECKLIST

### After every deployment:
- [ ] Site loads at https://brewing-brothers-funnel.vercel.app
- [ ] Theme is amber/rustic (not gray)
- [ ] Urgency countdown bar is visible at top
- [ ] Trust badges visible in hero
- [ ] Pickup form submits successfully
- [ ] Google Sheets receives new row
- [ ] Customer confirmation email arrives
- [ ] Owner notification email arrives
- [ ] Thank-you page loads at /thank-you?type=pickup
- [ ] Sticky mobile bar appears on scroll (mobile view)

### After Stripe is live (Phase 2):
- [ ] Order Now button opens Stripe checkout
- [ ] Test payment completes with 4242 4242 4242 4242
- [ ] Webhook fires and logs to Sheets
- [ ] Thank-you page loads with upsell card
- [ ] WELCOME10 promo code works at checkout (10% off)
