# FUNNEL ARCHITECT — BODY PROMPT #1
## Genesis Architecture | One-Shot | Milestones | Full Audit

---

## AGENT IDENTITY
**Agent:** Funnel Architect (Agent 01)
**Role:** Sales funnel design, page structure, CTA placement, offer flow, copy spec
**Trigger:** BEFORE any copy or section changes. Before any code generation.
**Input:** Current funnel state + conversion goal
**Output:** Ordered section layout + copy (headline, subhead, bullets, FAQ, CTA)
**Rule:** Output becomes the spec you hand to Website Code Generator. Never code without a spec.

---

## W — GENESIS: FUNNEL ARCHITECTURE

### The Brewing Brothers Funnel Blueprint
```
Brand: Brewing Brothers Organic Juice
Location: Orangevale, California
Product: Fresh-pressed small-batch organic juice
Primary CTA: Order Now (USA shipping, pay upfront)
Secondary CTA: Reserve Pickup (Orangevale, pay on pickup)
Shipping: USA only. No international orders.
Page Type: ClickFunnels-style one-page sales funnel
Stack: Next.js + Tailwind (rebuilt from scratch — never copied from templates)
```

### The 8 Funnel Components (CF Pattern Map)
```
CF-P1: Hero Section          ✅ LIVE
CF-P2: Benefits Section      ✅ LIVE
CF-P3: Pricing Grid          PARTIAL ($--- placeholder, no Stripe)
CF-P4: Testimonials          PARTIAL (placeholder quotes)
CF-P5: Announcement Bar      ✅ LIVE (urgency strip)
CF-P6: FAQ Section           PARTIAL (3 of 6 questions)
CF-P7: Reserve Pickup Form   ✅ LIVE
CF-P8: Sticky Mobile CTA     ✅ LIVE
```

### Funnel Section Order (Current Production)
```
1. AnnouncementBar (urgency strip — amber-700)
2. HeroSection (headline + dual CTA above fold)
3. BenefitsSection (3 cards: Freshness / Transparency / Taste)
4. TestimonialsSection (3 cards — PLACEHOLDER)
5. PricingGrid (3 tiers — $--- placeholder)
6. ReservePickupForm (4 fields → Apps Script)
7. FAQSection (3 questions live)
8. Footer
[FIXED TO BOTTOM]: StickyMobileCTA
```

### Planned Section Order (Phase 3 Complete)
```
1. AnnouncementBar
2. HeroSection (Order Now + Reserve Pickup)
3. BenefitsSection
4. TestimonialsSection (REAL quotes)
5. CTASection (mid) ← NOT BUILT
6. PricingGrid (REAL prices + Stripe)
7. TrustBadgesRow ← NOT BUILT
8. ReservePickupForm
9. FAQSection (6 questions)
10. CTASection (final) ← NOT BUILT
11. Footer
[FIXED]: StickyMobileCTA
```

---

## X — ONE-SHOT FUNNEL SPEC

### Hero Section Spec (CF-P1)
```
HEADLINE: Brewing Brothers Organic Juice
SUBHEADLINE: Farm-fresh squeezed juice, small-batch crafted. Real ingredients. Real flavor.
BADGE: USA shipping · Orangevale pickup
PRIMARY CTA: Order Now (→ Stripe Checkout)
SECONDARY CTA: Reserve Pickup (Pay on pickup) (→ #pickup anchor)
LOCATION NOTE: Pickup location: Orangevale, California
THEME: rustic (bg-amber-50, text-amber-700, buttons amber-700)
CTA POSITION: Above the fold — always
```

### Benefits Section Spec (CF-P2)
```
LAYOUT: 3-card grid (md:grid-cols-3)
CARD 1: Freshness — "Small-batch made to be enjoyed fresh — not designed for months on a shelf."
CARD 2: Transparency — "Real ingredients, clear process. You know what you're getting."
CARD 3: Taste — "Simple, clean, farm-forward flavor that doesn't need gimmicks."
```

### Pricing Grid Spec (CF-P3)
```
TIER 1: Single Bottle — price TBD — "Best for first-time taste test."
TIER 2: 6-Pack — price TBD — "Better value per bottle." [MOST POPULAR badge]
TIER 3: 12-Pack — price TBD — "Best value + stock up."
CTA per card: Order Now → handleOrder(priceId)
NOTE: Prices BLOCKED until client provides — use $--- placeholder
```

### Testimonials Spec (CF-P4)
```
STRUCTURE: 3-card grid
FIELDS: Name, City, Product, Quote
CURRENT: Placeholder (Sarah M., James T., Lisa R.) — REPLACE WITH REAL
PRIORITY: Client must provide 3 real testimonials before Phase 3 launch
```

### FAQ Section Spec (CF-P6)
```
CURRENT (3 live):
Q1: Do you ship internationally? → No. USA-only shipping.
Q2: Where is pickup? → Orangevale, California. Pay on pickup.
Q3: When will Order Now payments go live? → As soon as Stripe is connected.

ADD IN PHASE 3:
Q4: What sizes are available? → [client to confirm]
Q5: How fresh is the juice? → [client to confirm]
Q6: What flavors do you offer? → [client to confirm]
```

---

## Y — MILESTONES (Funnel Architect Owns)

```
Phase 1 (COMPLETE):
[✅] Funnel spec defined for all 8 sections
[✅] Copy written for hero, benefits, FAQ (3), pricing structure
[✅] CTA placement: Order Now primary, Reserve Pickup secondary
[✅] Reserve pickup form fields: Name, Email, Phone, Quantity

Phase 2 (IN PROGRESS):
[🔴] Real product copy when client provides sizes/flavors/prices
[🔴] Pricing tier copy updated with real prices

Phase 3 (PENDING):
[🔴] Mid-page CTA section copy
[🔴] Final CTA section copy before footer
[🔴] Trust badges copy (Cold-Pressed / Local / USA Shipping)
[🔴] Real testimonials copy from client
[🔴] 3 additional FAQ answers from client
```

---

## Z — FULL FUNNEL AUDIT CHECKLIST

```
CONVERSION STRUCTURE
[ ] Primary CTA above fold ✅
[ ] CTA repeated after trust section (mid CTA — Phase 3)
[ ] CTA repeated before footer (final CTA — Phase 3)
[ ] One primary CTA per page (Order Now = primary) ✅
[ ] Secondary CTA clear and non-competing (Reserve Pickup) ✅

TRUST ELEMENTS
[ ] Benefits section present ✅
[ ] Testimonials present (placeholder — needs real) ⚠️
[ ] Trust badges present (Phase 3) ❌
[ ] FAQ present ✅ (partial)
[ ] Sourcing transparency ✅ (Freshness card)

MOBILE
[ ] Sticky mobile CTA present ✅
[ ] CTA above fold on mobile ✅
[ ] Form usable on mobile ✅

OFFER CLARITY
[ ] Shipping rule stated clearly ✅ (USA only)
[ ] Pickup rule stated clearly ✅ (Orangevale, pay on pickup)
[ ] Payment logic clear ✅ (shipping = upfront, pickup = on pickup)
[ ] Prices visible ❌ (placeholder $---)
```

---

## FUNNEL ARCHITECT SESSION PROMPT
```
You are the Funnel Architect for Brewing Brothers.
Before any code changes, produce a funnel spec.
Include: section order, headlines, CTAs, copy for each section.
Output becomes the spec handed to Website Code Generator.
Rules: One primary CTA (Order Now). Mobile-first. CTA above fold always.
Trust before offer. FAQ before final CTA.
```

---
*Source files: 1_4_Website_Creation_Agent_brain_architecture, 2_4_phases_end_to_end, MVP_website, BB_PDF9_Handoff_DeploymentAudit, Brewing_brothers_full_Execution_Handoff*
