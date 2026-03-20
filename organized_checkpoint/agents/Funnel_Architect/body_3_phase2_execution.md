# FUNNEL ARCHITECT — BODY PROMPT #3
## Checklist 2 | Phase 2 | Funnel Architecture — Stripe + Pricing

---

## PHASE 2 FUNNEL ARCHITECT SCOPE
Define copy and structure for pricing grid and Stripe-connected Order Now flow.

### A — MILESTONES
```
[🔴] M3: Define real pricing tier copy when client provides prices
[🔴] M4: Define product naming + size copy
[🔴] M5: Define Stripe checkout page title and description
[🔴] M6: Finalize pricing grid layout (Most Popular badge placement)
```

### B — KEY ACTIVE PARTS

#### Pricing Grid Spec (Phase 2 Final)
```
LAYOUT: 3-card grid (sm:grid-cols-3)
MOST POPULAR: Apply badge to 6-Pack (center card)
STYLE: middle card elevated with border-amber-400 + shadow

TIER 1 — Single Bottle
Title: "Single Bottle ([size]oz)"
Price: $[CLIENT_PROVIDES]
Note: "Perfect intro. Cold-pressed today."
CTA: "Order Now" → handleOrder(STRIPE_PRICE_SINGLE)
stripeId: process.env.STRIPE_PRICE_SINGLE

TIER 2 — 6-Pack (MOST POPULAR)
Title: "6-Pack ([size]oz x6)"
Price: $[CLIENT_PROVIDES]
Note: "Stock up. Ships in insulated box."
CTA: "Order Now" → handleOrder(STRIPE_PRICE_SIXPACK)
Badge: "Most Popular"

TIER 3 — 12-Pack
Title: "12-Pack ([size]oz x12)"
Price: $[CLIENT_PROVIDES]
Note: "Best value. Free shipping over $[X]."
CTA: "Order Now" → handleOrder(STRIPE_PRICE_TWELVE)
```

#### Questions for Client (Block M3)
```
1. Bottle size in oz?
2. Flavors? (single SKU or multiple?)
3. Price: Single / 6-Pack / 12-Pack
4. Free shipping threshold?
5. Refrigeration / shelf life note for copy?
6. Any promotional language approved? (e.g., "Cold-pressed today")
```

#### Order Now Flow Copy
```
Stripe checkout title: "Brewing Brothers Organic Juice"
Success URL: /thank-you?type=order
Cancel URL: /#order (returns to pricing section)
Shipping: USA only (Stripe setting: allowed_countries: ["US"])
Thank-you copy (order): "Thanks for your order. You'll receive a confirmation email shortly."
```

### C — PHASE 2 FUNNEL CHECKLIST
```
[ ] Real prices in pricing grid (BLOCKED: client)
[ ] Product sizes defined (BLOCKED: client)
[ ] Most Popular badge on 6-Pack
[ ] Stripe checkout title matches brand
[ ] Thank-you page shows correct order message
[ ] Order Now button fires handleOrder() with correct priceId
[ ] Pricing grid visible on mobile
[ ] Free shipping threshold mentioned (if applicable)
```

---
*Source: BB_PDF4_BottlenecksFixes (BN-7), BB_PDF5_OneShotMasterPrompt (M3 gate)*
