# ClickFunnels to Next.js Architecture Translation
**Phase:** Reference document | **Updated:** March 2026

---

## ARCHITECTURE COMPARISON

| ClickFunnels | Brewing Brothers Next.js | Notes |
|-------------|--------------------------|-------|
| Page builder | app/page.tsx (React) | Full control |
| CTA button | `<button onClick={...}>` | No platform dependency |
| Lead capture | /api/reserve-pickup/route.ts | Serverless function |
| Email automation | Apps Script MailApp | Phase 1 — free |
| Order form | /api/checkout/route.ts + Stripe | Phase 2 |
| Thank-you page | /app/thank-you/page.tsx | Built |
| Upsell | Thank-you upsell card (CF-P7) | Scaffolded |
| Analytics | Vercel Analytics (free) | Phase 3 |
| CRM | HubSpot Free (Phase 2) | Available now |
| Email sequences | Brevo (Phase 3) | 300/day free |
| List building | MailerLite (Phase 4) | 12k/month free |
| A/B testing | Vercel Edge Config (Phase 7) | After 1000 visits |

---

## FUNNEL FLOW ARCHITECTURE

```
[Visitor lands on page]
        ↓
[CF-P5: Urgency bar — batch count + timer]
        ↓
[CF-P1: Hero — above fold, trust badges, dual CTA]
        ↓
[Benefits grid — 3 cards]
        ↓
[CF-P4: Testimonials — social proof BEFORE price]
        ↓
[CTA repeat — mid-page]
        ↓
[CF-P3: Pricing — 3-tier offer stack]
        ↓
[CTA repeat — below pricing]
        ↓
[CF-P2 variant: Pickup form — 4 fields]
        ↓
[FAQ — 7 objection handlers]
        ↓
[Final CTA section — dark amber]
        ↓
[Footer]
        ↓ (mobile only)
[CF-P8: Sticky bottom CTA bar]

CONVERSION PATHS:
Path A: Order Now → /api/checkout → Stripe → /thank-you?type=order → CF-P7 upsell
Path B: Reserve Pickup → /api/reserve-pickup → Google Sheets → /thank-you?type=pickup → email
Path C: Email popup (CF-P2) → /api/subscribe → Subscribers sheet → Welcome sequence
```

---

## DATA FLOW ARCHITECTURE

```
FORM SUBMISSIONS:
Pickup Form → POST /api/reserve-pickup → Apps Script Web App → 
  → Google Sheets (Reservations tab)
  → MailApp → Customer confirmation email
  → MailApp → Owner notification email

EMAIL SIGNUP:
Popup → POST /api/subscribe → Apps Script Web App →
  → Google Sheets (Subscribers tab)
  → MailApp → WELCOME10 discount email
  → Phase 4: MailerLite API → add to "All Subscribers" group

STRIPE ORDER:
Order Now → POST /api/checkout → Stripe Checkout Session → 
  → Stripe hosted checkout page →
  → stripe-webhook → /api/stripe-webhook →
  → Apps Script → Google Sheets (Orders tab)
  → Phase 3: Brevo API → post-purchase email sequence
  → /thank-you?type=order → CF-P7 upsell offer
```

---

## ENVIRONMENT VARIABLE ARCHITECTURE

```
PHASE 1 (live):
  APPS_SCRIPT_WEB_APP_URL=https://script.google.com/...
  NEXT_PUBLIC_THEME=rustic           ← ADD TO VERCEL NOW
  NEXT_PUBLIC_URGENCY_HOURS=8
  NEXT_PUBLIC_BATCH_SIZE=47

PHASE 2 (Stripe):
  STRIPE_SECRET_KEY=sk_test_...      ← server only
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
  STRIPE_PRICE_SINGLE=price_...
  STRIPE_PRICE_SIXPACK=price_...
  STRIPE_PRICE_TWELVE=price_...
  STRIPE_SHIPPING_RATE_ID=shr_...
  STRIPE_WEBHOOK_SECRET=whsec_...
  NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app
  NEXT_PUBLIC_STRIPE_ENABLED=true

PHASE 3 (Email):
  BREVO_API_KEY=xkeysib-...

PHASE 4 (List):
  NEXT_PUBLIC_EMAIL_POPUP_ENABLED=true
  MAILERLITE_API_KEY=...
  MAILERLITE_GROUP_ID=...
```

---

## STRIPE CHECKOUT ARCHITECTURE

```typescript
// /api/checkout/route.ts — complete flow

POST /api/checkout
  Body: { tier: "single" | "sixpack" | "twelvepack" }
  
  1. Map tier → Stripe Price ID
  2. Create Checkout Session:
     - mode: "payment"
     - line_items: [{ price: priceId, quantity: 1 }]
     - shipping_options: [{ shipping_rate: shr_... }]
        (free shipping on twelvepack)
     - phone_number_collection: { enabled: true }
     - allow_promotion_codes: true  ← accepts WELCOME10
     - success_url: /thank-you?type=order
     - cancel_url: /#order
  
  3. Return: { url: session.url }
  
Client: window.location.href = url
  → Stripe hosted checkout
  → Payment complete
  → stripe-webhook fires checkout.session.completed
  → /thank-you?type=order loads
  → CF-P7 upsell shows 2s later
```
