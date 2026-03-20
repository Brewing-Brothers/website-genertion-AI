# MARCUS HALE — BODY PROMPT #4
## Checklist 3 | Completes Architecture | Phase 3 Audit

---

## PHASE 3 DEFINITION
**Phase:** Conversion Features (After Stripe Live)
**Status:** 🟡 PENDING — begins only after Phase 2 fully complete
**Marcus Role:** Gate Phase 3 entry. Enforce: No Phase 3 work before Stripe is live.

---

## A — MILESTONES (Phase 3)

| ID | Milestone | Dependency |
|----|-----------|------------|
| M1 | Replace 3 placeholder testimonials with real client quotes | Client must provide |
| M2 | Connect HubSpot Free CRM for lead pipeline management | Phase 2 complete |
| M3 | Connect Brevo free email for post-pickup sequences | Phase 2 complete |
| M4 | Activate all 5 CTA placements (hero + mid + after trust + before FAQ + footer) | Phase 2 complete |
| M5 | Add CTASection (mid) — after testimonials | Phase 2 complete |
| M6 | Add CTASection (final) — before footer | Phase 2 complete |
| M7 | Add TrustBadgesRow — Cold-Pressed / Local / USA Shipping | Phase 2 complete |
| M8 | Screenshot GetResponse + Landingi for pattern extraction | Templates in templates-raw/ |
| M9 | Add 3 more FAQ questions (6 total for Phase 3) | Phase 2 complete |
| M10 | Verify all CF patterns CF-P1 through CF-P8 live on production | Phase 2 complete |

---

## B — KEY ACTIVE PARTS TO COMPLETE

### Components NOT Yet Built (Phase 3 Targets)
```
CTASection (mid)      ← needs to appear after testimonials
CTASection (final)    ← needs to appear before footer
TrustBadgesRow        ← Cold-Pressed badge, Local badge, USA Shipping badge
EmailCapturePopup     ← Phase 4 (do NOT build in Phase 3)
```

### Email Sequences to Activate
```
Sequence 1: Pickup confirmation — LIVE (Apps Script MailApp)
Sequence 2: Post-pickup follow-up — Brevo (Phase 3)
Sequence 3: Order thank-you — Phase 3
```

### CF Pattern Completion Status (8 patterns total)
```
CF-P1: Hero Section ✅ LIVE
CF-P2: Benefits Section ✅ LIVE
CF-P3: Order / Pricing Grid — PARTIAL (no real prices)
CF-P4: Testimonials — PARTIAL (placeholder data)
CF-P5: Announcement / Urgency Bar ✅ LIVE
CF-P6: FAQ Section — PARTIAL (3 questions, needs 3 more)
CF-P7: Reserve Pickup Form ✅ LIVE
CF-P8: Sticky Mobile CTA ✅ LIVE
```

---

## C — PHASE 3 AUDIT CHECKLIST

```
[ ] All Phase 2 milestones APPROVED before Phase 3 begins
[ ] Real testimonials (3 minimum) added to page.tsx
[ ] HubSpot Free connected and receiving leads
[ ] Brevo email sequences active
[ ] Mid-page CTA section live (after testimonials)
[ ] Final CTA section live (before footer)
[ ] Trust badges row live
[ ] 6 FAQ questions active
[ ] All 8 CF patterns complete and live
[ ] GetResponse + Landingi screenshots captured for Template Intelligence
```

### Marcus Phase 3 Entry Gate
```
APPROVED TO BEGIN PHASE 3 ONLY IF:
✅ Stripe is live and test purchase works
✅ Real product prices in pricing grid
✅ Production form verified end-to-end
✅ NEXT_PUBLIC_THEME=rustic confirmed live
DO NOT ACTIVATE: Conversion Optimizer (requires real traffic data)
DO NOT BUILD: Advanced automation (Phase 4)
```

---
*Source files: BB_PDF9_Handoff_DeploymentAudit (component_status), complete_phase_roadmap.md (Phase 3)*
