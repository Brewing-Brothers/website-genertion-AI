# Brewing Brothers Pattern Library
Version: 1.0 | Last Updated: 2026-03

---

## CORE PATTERNS (always include in every funnel)

### Hero Pattern — Immediate Action (CF-P1)
**Purpose:** Immediately communicate value and drive action above the fold.
**Structure:**
- Trust badge (location + certification)
- H1: Brand name + product type (6 words max)
- Subheadline: Value proposition (2 sentences)
- Primary CTA: Order Now
- Secondary CTA: Reserve Pickup
- Trust line: location + security
**Rule:** No nav links. No exit routes. One decision above the fold.
**Status:** LIVE

---

### Trust Badge Row Pattern
**Purpose:** Visual credibility signals without requiring user to read.
**Structure:** Horizontal row of pill badges: USDA Organic | Cold-Pressed | Local CA Farm | USA Shipping | Secure Checkout
**Rule:** Place immediately after hero. Mobile: wrap naturally.
**Status:** LIVE

---

### Social Proof Pattern — Testimonials (CF-P4)
**Purpose:** Reduce purchase hesitation before price reveal.
**Structure:** 3-column grid. Each card: star rating → quote → name → location → product purchased.
**Rule:** ALWAYS before pricing. Never after. Proof before ask.
**Status:** LIVE (placeholder data — needs real reviews)

---

### Offer Stack Pattern — 3-Tier Pricing (CF-P3)
**Purpose:** Anchor perception to middle tier. Increase average order value.
**Structure:** 3 cards: Single Bottle | 6-Pack (MOST POPULAR) | 12-Pack (BEST VALUE)
**Rule:** Middle tier highlighted with color border. Per-unit price shown on bundles. CTA on each card.
**Status:** PARTIAL — needs real Stripe Price IDs

---

### CTA Repetition Pattern (CF-P8)
**Purpose:** Capture conversions at every scroll depth.
**Placements:**
1. Hero (above fold)
2. After testimonials
3. After pricing (pickup redirect)
4. Final CTA section (dark amber background)
5. Sticky mobile bar (fixed bottom, appears at 400px scroll)
**Rule:** Repeat primary CTA after every major section.
**Status:** LIVE

---

### Urgency Element Pattern (CF-P5)
**Purpose:** Create time pressure around batch availability.
**Structure:** Dark amber bar at top. Countdown timer: HH:MM:SS. Message: "This week's batch closes in"
**Rule:** Reset weekly. 8-hour default window. Picks up from page load, no server sync needed for MVP.
**Status:** LIVE

---

## SUPPORTING PATTERNS

### FAQ Accordion Pattern
**Purpose:** Handle objections before checkout.
**Structure:** Accordion list. Default all closed. One open at a time. Plus/minus toggle.
**Rule:** 5–7 questions. Answer shipping first. End with CTA.
**Status:** LIVE

---

### Lead Capture Form Pattern (Pickup)
**Purpose:** Capture reservation intent with minimal friction.
**Structure:** 4 fields: Name | Email | Phone | Quantity. Full-width submit. Error state. Loading state.
**Rule:** 4 fields MAX. Show next-step confirmation below. Backend: Apps Script → Google Sheets.
**Status:** LIVE

---

### Final CTA Section Pattern
**Purpose:** Last conversion opportunity before footer.
**Structure:** Dark background (amber-900). Large headline. Supporting text. Dual CTAs.
**Rule:** Dark background creates contrast = visual stop. Both CTAs present.
**Status:** LIVE

---

## FUTURE PATTERNS (Phase 3–4)

### Email Capture Popup (CF-P2)
**Purpose:** Build email list before purchase.
**Structure:** 1-field (email only). Trigger: exit-intent or 30s. Incentive: 10% discount.
**Status:** Phase 4 — after Stripe live

### Order Bump (CF-P6)
**Purpose:** Increase order value at checkout. Checkbox = one-click.
**Status:** Phase 4 — after Stripe live

### Thank-You Page Upsell (CF-P7)
**Purpose:** Post-purchase offer while customer is in "yes mode".
**Status:** Phase 4 — after initial purchase flow working
