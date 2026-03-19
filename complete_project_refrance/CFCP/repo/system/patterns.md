# Brewing Brothers — Pattern Library
**Version:** 2.0 | **Updated:** March 2026 | **Status:** CHECKPOINT COMPLETE

---

## HERO PATTERNS

### Hero Pattern — CF-P1 Squeeze Page Hero
**Status:** LIVE  
**Purpose:** Immediate value + action above fold. No escape routes.  
**Structure:**
- Urgency bar (CF-P5) — batch countdown above everything
- Headline: `text-4xl sm:text-5xl font-bold text-amber-900`
- Subheadline: `text-lg text-amber-800 mt-3`
- Primary CTA: Order Now — `bg-amber-700`
- Secondary CTA: Reserve Pickup — white/bordered
- Trust badge row — 5 badges

**Rules:**
- Primary CTA above fold — always
- No navigation links — remove escape routes
- Max 2 CTAs: Order Now (primary) + Reserve Pickup (secondary)
- Location tag: "USA shipping • Orangevale pickup" = trust signal

---

## CTA PATTERNS

### CTA Pattern — CF-P8 Sticky Mobile Bar
**Status:** LIVE  
**Purpose:** Conversion visible at all scroll depths on mobile.  
**Structure:** Fixed bottom bar, `md:hidden`, appears at 400px scroll  
**Rule:** Never show on desktop — clutters layout

### CTA Pattern — CF-P5 Urgency Element
**Status:** LIVE  
**Purpose:** Scarcity drives faster decisions.  
**Structure:** Amber-900 top bar + live 8-hour countdown timer  
**Text:** "This Week's Batch: Only 47 Bottles Left — [8:00:00] — Order Now"

### CTA Pattern — Repeated CTAs
**Status:** LIVE  
**Rule:** Repeat primary CTA after EVERY major section  
**Placements:** Hero → after testimonials → after pricing → after FAQ → final section

---

## TRUST PATTERNS

### Trust Pattern — CF-P4 Social Proof Block
**Status:** LIVE (placeholder data)  
**Purpose:** Reduce purchase hesitation before price reveal.  
**Placement:** BEFORE pricing — never after  
**Structure:** 3-card grid, amber-50 background, italic quote, name + location  
**Action needed:** Get 3 real customer testimonials from client

### Trust Pattern — Badge Row
**Status:** LIVE  
**Badges:** USDA Organic | Cold-Pressed | Local CA Farm | USA Only | Secure Checkout  
**Style:** amber-100 background, flex row, 5 badges

---

## OFFER PATTERNS

### Offer Pattern — CF-P3 Offer Stack
**Status:** PARTIAL — needs Stripe Price IDs  
**Purpose:** 3-tier pricing increases perceived value.  
**Tiers:** Single Bottle | 6-Pack (MOST POPULAR) | 12-Pack (BEST VALUE)  
**Rule:** Middle tier = anchor. Always highlight as Most Popular.  
**Blocker:** Need real prices from client + Stripe account + Price IDs

---

## FAQ PATTERNS

### FAQ Pattern — Objection Handler
**Status:** LIVE  
**Purpose:** Handle 6 common objections before checkout.  
**Placement:** After pricing — before final CTA  
**Questions:** Shipping scope | Pickup location | Payment timing | Freshness | Returns | Subscriptions

---

## CHECKOUT PATTERNS

### Checkout Pattern — Stripe Checkout Session
**Status:** Phase 2 — NOT BUILT  
**Route:** `app/api/checkout/route.ts`  
**Flow:** Order Now → POST /api/checkout → Stripe Session → thank-you?type=order  
**Shipping:** USA only (allowed_countries: ['US'])

---

## LEAD CAPTURE PATTERNS

### Lead Capture — Pickup Reservation Form
**Status:** LIVE  
**Fields:** name | email | phone | quantity (4 fields max)  
**Route:** POST /api/reserve-pickup → Apps Script → Google Sheets  
**Auto-email:** MailApp sends confirmation on submit

### Lead Capture — CF-P2 Email Popup
**Status:** Phase 4  
**Trigger:** exit-intent OR 30-second delay  
**Incentive:** 10% off first order OR free juice recipe PDF  
**Fields:** email only (1 field = max conversion)

---

## MOBILE UX PATTERNS

### Mobile Pattern — Sticky CTA Bar
**Rule:** Fixed bottom, `md:hidden` — desktop never shows this

### Mobile Pattern — Stacked Form Fields
**Rule:** Full-width inputs on mobile, 2-col grid on sm:

### Mobile Pattern — Readable Pricing
**Rule:** Single column pricing cards on mobile, 3-col on md:
