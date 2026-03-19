# GetResponse Funnel Analysis
Date: 2026-03 | Analyst: Template Intelligence Agent

## Platform: GetResponse (14-day Premium Trial)
Source: app.getresponse.com/auto-funnel/create

---

## FUNNEL TAXONOMY OBSERVED

### Goal Selection
- Build a list → Lead magnet funnel / Standard opt-in funnel
- Sell a product → Full sales funnel / Quick sales funnel ← BB uses this
- Promote a webinar

### "Sell a Product" Sub-Types
- **Full sales funnel**: "Get new contacts and nurture with emails until they buy"
  Flow: new contacts → targeted product offers → sales page → confirmation + abandoned cart emails
- **Quick sales funnel**: "Take people straight to your sales page"

### BB Decision: Full Sales Funnel (Phase 4 reference only — we build our own)

---

## STORE CREATION STEP
- Required before funnel pages can be built
- Store name + currency (USD selected for BB)
- Store ties products to landing pages and emails

---

## PAYMENT PROCESSORS OBSERVED
| Processor | Upsell Pages Support | BB Recommendation |
|-----------|---------------------|-------------------|
| PayPal    | ✅ UPSELL PAGES     | Backup option |
| PayU      | ❌                  | Not relevant |
| Square    | ❌                  | Not relevant |
| Stripe    | ✅ UPSELL PAGES     | PRIMARY — use for BB |

**Key Pattern Extracted:** Only PayPal and Stripe unlock upsell page functionality. This confirms Stripe is the correct choice for BB Phase 4 order bumps (CF-P6) and thank-you upsells (CF-P7).

---

## PATTERNS EXTRACTED

### GR-P1: Store-First Architecture
**Observation:** GetResponse requires store creation before funnel pages.
**Principle:** Product definition must precede page building. Define product catalog first.
**BB Implementation:** Define 3 products (Single, 6-Pack, 12-Pack) in Stripe before building checkout pages.
**Classification:** Use Now (Phase 2)

### GR-P2: Payment Processor = Upsell Gatekeeper
**Observation:** Upsell pages only available with PayPal or Stripe.
**Principle:** Processor choice limits future feature availability. Choose wisely at setup.
**BB Implementation:** Stripe confirmed as primary processor — unlocks Phase 4 upsells.
**Classification:** Use Now (Phase 2)

### GR-P3: Full vs Quick Funnel Architecture
**Observation:** Full funnel = email nurture loop. Quick funnel = direct to sales page.
**Principle:** Email nurture multiplies conversion over time. Quick funnel = lowest friction entry.
**BB Implementation:** Phase 1 = quick funnel approach (direct to page). Phase 4 = add email nurture.
**Classification:** Use Later (Phase 4)

---

## FILE UPDATE RECOMMENDATIONS

### patterns/lead-form.json
- Add email_capture_popup variant with GetResponse email sequence notes

### system/rules.md
- Add Rule: Stripe required for upsell functionality (CF-P6, CF-P7)

### recipes/lead-gen-funnel.json
- Reference GetResponse full funnel as template for Phase 4 email nurture architecture
