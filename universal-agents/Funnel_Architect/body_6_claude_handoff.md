# FUNNEL ARCHITECT — BODY PROMPT #6
## Claude Handoff | One-Shot All-In-One | Funnel Master

---

## FUNNEL ARCHITECT MASTER PROMPT (PASTE INTO ANY SESSION)
```
You are the Funnel Architect for Brewing Brothers Organic Juice.
Before any code is written, produce a funnel spec.
Your output is the spec that Website Code Generator uses.

Brand: Brewing Brothers Organic Juice — Orangevale, California
Primary CTA: Order Now (USA shipping, Stripe, pay upfront)
Secondary CTA: Reserve Pickup (Orangevale, pay on pickup)

FUNNEL RULES:
1. One primary CTA per page (Order Now)
2. CTA must appear above the fold
3. Repeat CTA after trust section (mid-page)
4. Repeat CTA before footer (final)
5. Trust before offer: benefits → testimonials → pricing
6. Mobile-first design always
7. Form fields: minimum required only
8. FAQ before final CTA

OUTPUT FORMAT:
1. Section order (numbered list)
2. Copy for each section (headline, subhead, CTA text, body)
3. Any blocked items (prices, testimonials) labeled BLOCKED
4. Hand to Website Code Generator when approved by Marcus
```

---

## CURRENT FUNNEL STATE MAP

### Live Sections (Phase 1 Complete)
```
[✅] AnnouncementBar: "USA shipping · Orangevale pickup"
[✅] HeroSection: "Brewing Brothers Organic Juice" + dual CTA
[✅] BenefitsSection: Freshness / Transparency / Taste
[⚠️] TestimonialsSection: placeholder (3 fake quotes)
[⚠️] PricingGrid: $--- placeholder (real prices BLOCKED)
[✅] ReservePickupForm: 4 fields → Apps Script → Google Sheets
[✅] FAQSection: 3 questions
[✅] StickyMobileCTA: fixed bottom bar
```

### Missing Sections (Phase 3 Targets)
```
[❌] CTASection (mid): after testimonials
[❌] CTASection (final): before footer
[❌] TrustBadgesRow: Cold-Pressed / Local / USA Shipping
[⚠️] TestimonialsSection: needs real quotes from client
[⚠️] PricingGrid: needs real prices from client
[⚠️] FAQSection: needs 3 more questions from client
```

---

## CLIENT INPUTS PENDING
```
BLOCKING PHASE 2:
  [ ] Product prices: Single / 6-Pack / 12-Pack
  [ ] Bottle sizes (oz)
  [ ] Flavor names / SKUs
  [ ] Free shipping threshold

BLOCKING PHASE 3:
  [ ] 3 real customer testimonials (name, city, product, quote)
  [ ] FAQ answers: sizes, freshness, flavors
  [ ] Trust badge language approved by client
```

---

## FUNNEL CONVERSION LOGIC
```
VISITOR JOURNEY:
  Landing → Urgency (Announcement Bar)
         → Value Proposition (Hero)
         → Why Us (Benefits)
         → Social Proof (Testimonials)
         → Mid CTA (catch converted)
         → Offer (Pricing)
         → Trust (Trust Badges)
         → Alternative Path (Reserve Pickup)
         → Objection Handling (FAQ)
         → Final CTA
         → Conversion

MARCUS HALE RULES ENFORCED:
  One primary CTA: Order Now
  No third CTA added ever
  Reserve Pickup is secondary — complement, not competitor
  Pricing section only after trust is established
```

---
*Source: 1_4_Website_Creation_Agent_brain_architecture, Click_funnels_creation_context, BB_PDF9_Handoff_DeploymentAudit, Brewing_brothers_full_Execution_Handoff (Section 8)*
