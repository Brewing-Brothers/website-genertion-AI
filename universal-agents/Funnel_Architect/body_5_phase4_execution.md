# FUNNEL ARCHITECT — BODY PROMPT #5
## Checklist 4 | Phase 4 | Advanced Funnel — Pattern Expansion

---

## PHASE 4 FUNNEL ARCHITECT SCOPE
ClickFunnels pattern reverse engineering + advanced funnel components.

### A — MILESTONES
```
[🔴] M7: Screenshot 10 ClickFunnels pages → extract funnel patterns
[🔴] M8: Map extracted patterns to Brewing Brothers use cases
[🔴] M9: Define A/B test hypotheses (requires traffic data)
[🔴] M10: Design email sequence funnel structure (Brevo)
```

### B — KEY ACTIVE PARTS

#### ClickFunnels Pattern Extraction (research/clickfunnels/)
```
CAPTURE THESE CATEGORIES:
Page Structure:
  - Hero placement + CTA position
  - Testimonials placement + format
  - Offer stack layout
  - FAQ position
  - Checkout step design
  - Thank-you step

Conversion Mechanisms:
  - One primary CTA above fold
  - Secondary CTA handling
  - Urgency/scarcity patterns (countdown timers, limited quantity)
  - Form simplicity (minimal fields)
  - Checkout simplicity (1-step vs multi-step)

CONVERSION FUNNEL TYPES TO STUDY:
  - Lead Generation Funnel
  - Product Sales Funnel
  - Tripwire Funnel (low-cost first purchase)
  - Order Bump (add-on at checkout)
  - Upsell Page (post-purchase)
  - Thank-You Page patterns
```

#### Pattern Library Entries (from CF research)
```
CF-P1: Hero with CTA above fold
CF-P2: Benefits/features below hero
CF-P3: Pricing with Most Popular badge
CF-P4: Testimonials before offer or after
CF-P5: Urgency announcement bar
CF-P6: FAQ before final CTA
CF-P7: Lead capture form (pickup reservation)
CF-P8: Sticky mobile CTA bar (fixed bottom)
```

#### Email Funnel Sequence Design (Brevo)
```
SEQUENCE 1: Pickup Confirmation (LIVE via Apps Script)
  - Trigger: Form submit → Apps Script sends email
  - Content: Reservation confirmed, pickup timing TBD

SEQUENCE 2: Post-Pickup Follow-Up (Phase 3 — Brevo)
  - Trigger: 2 days after pickup
  - Content: How did you enjoy it? Leave a review.
  - Goal: Collect real testimonials

SEQUENCE 3: Order Thank-You (Phase 3 — Brevo)
  - Trigger: Stripe webhook → order complete
  - Content: Order confirmed, shipping info, next order discount

SEQUENCE 4: Win-Back (Phase 4 — after traffic)
  - Trigger: 30 days after last order
  - Content: We miss you. 10% off your next order.
```

#### A/B Test Hypotheses (Phase 4 — needs traffic)
```
TEST 1: Hero headline variant
  Control: "Brewing Brothers Organic Juice"
  Variant: "Fresh-Pressed Organic Juice. Farm to You."
  Metric: Order Now click rate

TEST 2: Primary CTA copy
  Control: "Order Now"
  Variant: "Try Your First Bottle"
  Metric: Checkout initiation rate

TEST 3: Testimonial position
  Control: After benefits
  Variant: Before pricing
  Metric: Pricing section scroll depth
```

### C — PHASE 4 FUNNEL CHECKLIST
```
[ ] 10 ClickFunnels screenshots captured and analyzed
[ ] CF patterns extracted to research/clickfunnels/analysis.md
[ ] Brewing Brothers pattern library updated with CF learnings
[ ] Email sequences defined in Brevo
[ ] A/B test hypotheses documented (not run without traffic)
[ ] Funnel architecture diagram updated in MASTER_SYSTEM_MAP.md
```

---
*Source: Click_funnels_creation_context, GitHub_template_customize, Brewing_brothers_full_Execution_Handoff (Phase 7)*
