# ClickFunnels Pattern Map — Normalized
**Version:** 2.0 | **Updated:** March 2026

All 8 CF patterns extracted, normalized, and mapped to Brewing Brothers implementation.

---

| Pattern | CF Name | BB Status | BB File | Phase |
|---------|---------|-----------|---------|-------|
| CF-P1 | Squeeze Page Hero | LIVE | patterns/hero.json | 1 |
| CF-P2 | Lead Magnet Gate | Phase 4 | patterns/lead-form.json | 4 |
| CF-P3 | Offer Stack | PARTIAL | patterns/pricing.json | 2 |
| CF-P4 | Social Proof Block | LIVE (placeholder) | patterns/testimonials.json | 1 |
| CF-P5 | Urgency Element | LIVE | patterns/cta.json | 1 |
| CF-P6 | Order Bump | Phase 4 | Stripe integration | 4 |
| CF-P7 | Thank-You Upsell | Phase 4 | app/thank-you/page.tsx | 4 |
| CF-P8 | Sticky CTA Bar | LIVE | patterns/cta.json | 1 |

---

## Pattern Extraction Methodology
1. Screenshot ClickFunnels page/feature
2. Describe visible structure (headline, CTA, trust elements, etc.)
3. Infer conversion goal (sell product, capture lead, build trust)
4. Extract principle (not proprietary code or branding)
5. Store in patterns.md under correct category
6. Classify: Core / Supporting / Experimental
7. Determine BB relevance: Use Now / Use Later / Reject

---

## Key Extraction Rules
- Extract PRINCIPLES not proprietary code
- Do not copy colors, fonts, or brand assets
- Focus on: conversion flow, CTA placement, trust structure
- Note where each element appears in the funnel flow
- Explain WHY the element improves conversion
