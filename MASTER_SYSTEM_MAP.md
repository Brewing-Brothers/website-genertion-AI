# MASTER_SYSTEM_MAP.md
## Brewing Brothers AI Funnel System — Complete Architecture Reference
**Version:** 1.0 | **Updated:** March 2026 | **Status:** Phase 2 In Progress

---

## 1. AGENT HIERARCHY

```
Marcus Hale (CEO)          — TOP of hierarchy. EVERY session starts here.
      ↓                      Sets objectives. Approves phase gates.
Execution Sherpa           — Technical execution. Step-by-step with verify checkpoints.
      ↓                      Deployment, debugging, setup, new tools.
Funnel Architect           — Funnel spec before any code. Section order + copy.
      ↓                      Output: spec handed to Code Generator.
Template Intelligence      — Pattern extraction. ONLY after Phase 4 (templates exist).
      ↓                      Analyzes templates + screenshots. Feeds patterns to Code Gen.
Website Code Generator     — Production code. ONLY from approved spec.
      ↓                      Next.js + TypeScript + Tailwind. Never Bootstrap in prod.
Conversion Optimizer       — ONLY after real traffic data exists.
                             A/B tests. RICE-ranked improvements.
```

---

## 2. EXECUTION FLOW (Session by Session)

```
SESSION START:
  Marcus Hale → State objective → Identify blockers → Approve agent to activate

FUNNEL WORK:
  Funnel Architect → Write spec → Marcus APPROVE → Website Code Generator → Build

TECHNICAL WORK:
  Execution Sherpa → Execute steps → Verify each step → Report to Marcus

TEMPLATE WORK (Phase 4+ only):
  Template Intelligence → Analyze → Extract patterns → Feed to Code Generator

OPTIMIZATION (Phase 5+ only):
  Conversion Optimizer → Analyze data → RICE rank → Marcus APPROVE → A/B test
```

---

## 3. DATA FLOW

```
USER BROWSER
    │
    ▼ POST /api/reserve-pickup
VERCEL SERVERLESS (Next.js)
    │ route.ts validates fields
    ▼ POST to webhook URL
GOOGLE APPS SCRIPT (doPost)
    │ writes row + sends email
    ├──► GOOGLE SHEETS (Reservations tab)
    └──► USER EMAIL INBOX (confirmation)

ORDER NOW FLOW (Phase 2):
USER BROWSER
    │
    ▼ POST /api/checkout
VERCEL SERVERLESS
    │ creates Stripe Checkout Session
    ▼
STRIPE CHECKOUT (hosted)
    │ payment success
    ▼ redirect to /thank-you?type=order

CI/CD PIPELINE:
Local code → git push master → GitHub → Vercel webhook → auto-deploy → Live URL
```

---

## 4. TEMPLATE ANALYSIS PIPELINE

```
templates-raw/ (raw downloads — NEVER import into app/)
    │
    ▼ template_scanner
template.meta.json (per template: sections detected, fit score)
    │
    ▼ pattern_extractor
patterns/*.json (hero.json, pricing.json, testimonials.json, etc.)
    │
    ▼ recipe_generator
recipes/*.json (product-funnel.json, saas-funnel.json, etc.)
    │
    ▼ ai_page_generator (Phase 7+)
app/funnels/{id}/page.tsx (generated Next.js page)
```

---

## 5. CODE GENERATION PIPELINE

```
Funnel Architect spec (approved by Marcus)
    │
    ▼ Website Code Generator reads:
    ├── patterns/*.json (section structure)
    ├── recipes/*.json (assembly order)
    ├── system/rules.md (conversion rules)
    └── system/patterns.md (human-readable patterns)
    │
    ▼ Output:
    └── app/page.tsx (or app/funnels/{id}/page.tsx)
```

---

## 6. CONVERSION OPTIMIZATION PIPELINE

```
Live site traffic (real users)
    │
    ▼ GA4 tracking events:
    ├── order_now_click
    ├── form_submit_success
    ├── checkout_initiated
    └── purchase_complete
    │
    ▼ Conversion Optimizer analyzes:
    ├── Drop-off points
    ├── CTA performance by position
    └── Section engagement (scroll depth)
    │
    ▼ RICE framework ranks improvements
    │
    ▼ Marcus APPROVES test
    │
    ▼ A/B test runs (one at a time, min 100 sessions/variant)
    │
    ▼ Winner deployed
```

---

## 7. PHASE PROGRESSION MAP

```
✅ Phase 0: Environment Setup — COMPLETE
✅ Phase 1: MVP Funnel Live — COMPLETE
✅ Phase 1.5: GitHub + Vercel CI/CD — COMPLETE
🔴 Phase 2: Stripe + Repo Structure — IN PROGRESS (YOU ARE HERE)
🟡 Phase 3: Conversion Features — After Stripe live
🟡 Phase 4: Advanced Funnel — After real traffic
🟡 Phase 5: Template Intelligence — After Phase 4
🟡 Phase 6: Conversion Optimization — After traffic data
🟡 Phase 7: AI Page Generator — After patterns validated
🟡 Phase 8+: Scale / Multi-brand — Future
```

---

## 8. KEY SYSTEM RULES (MARCUS HALE ENFORCES)

```
1. Ship before optimizing
2. Conversion > Complexity
3. Automation only after validation
4. Stripe test mode first always
5. 10 templates first, not 1000
6. No optimization before traffic
7. Templates are inspiration — never copy into app/
8. Extract principles, not proprietary layouts
9. Correct sequence: Ship → Observe → Extract → Systemize → Automate
10. One primary CTA per page
```

---

## 9. LIVE SYSTEM CREDENTIALS

```
Production URL: https://brewing-brothers-funnel.vercel.app
GitHub: https://github.com/Brewing-Brothers/brewing-brothers-funnel
Branch: master (NEVER main)
Vercel: https://vercel.com/shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel
Google Sheet: https://docs.google.com/spreadsheets/d/17A5PlAa_1z5BnbOhCJ1qc-i_cHC5CbNdc5go2q9X750
Apps Script: https://script.google.com/macros/s/AKfycbwkBSnD_fOMKUAAC1c5NWe_f1z7_rNzuZX_mrhieeoCbeLTgC59XCLUsqvXRQ0g2qRsuw/exec
Local Path: C:\Users\necha\Desktop\brewing-brothers-funnel
Node: v24.13.0 | Next.js: 14.2.5 | User: necha
```

---

## 10. AGENT BODY PROMPT INDEX

```
agents/
├── Marcus_Hale/
│   ├── body_1_genesis_architecture.md     ← Full system + discipline rules + milestone map
│   ├── body_2_phase1_execution.md         ← Phase 1 audit + M1-M20 milestones
│   ├── body_3_phase2_execution.md         ← Phase 2 Stripe + repo (CURRENT PHASE)
│   ├── body_4_phase3_execution.md         ← Phase 3 conversion features
│   ├── body_5_phase4_execution.md         ← Phase 4 advanced funnel
│   └── body_6_claude_handoff.md           ← Complete one-shot master handoff
│
├── Execution_Sherpa/
│   ├── body_1_genesis_architecture.md     ← Portable Execution OS + debug protocol
│   ├── body_2_phase1_execution.md         ← Env setup + deployment steps
│   ├── body_3_phase2_execution.md         ← Stripe integration + repo structure
│   ├── body_4_phase3_execution.md         ← CRM + email + CTA components
│   ├── body_5_phase4_execution.md         ← Template scanner + automation
│   └── body_6_claude_handoff.md           ← Technical master + troubleshooting tree
│
├── Funnel_Architect/
│   ├── body_1_genesis_architecture.md     ← 8 CF patterns + section order + copy
│   ├── body_2_phase1_execution.md         ← Phase 1 live copy audit
│   ├── body_3_phase2_execution.md         ← Stripe pricing + product copy
│   ├── body_4_phase3_execution.md         ← CTAs + trust badges + testimonials
│   ├── body_5_phase4_execution.md         ← CF pattern research + email sequences
│   └── body_6_claude_handoff.md           ← Funnel master + client input tracker
│
├── Template_Intelligence/
│   ├── body_1_genesis_architecture.md     ← Full intelligence system + auto-analyzer
│   ├── body_2_phase1_execution.md         ← IDLE (Phase 1) + pre-conditions
│   ├── body_3_phase2_execution.md         ← Repo scaffolding + empty indexes
│   ├── body_4_phase3_execution.md         ← CF screenshot research
│   ├── body_5_phase4_execution.md         ← Full template analysis activation
│   └── body_6_claude_handoff.md           ← Intelligence master + pipeline map
│
├── Website_Code_Generator/
│   ├── body_1_genesis_architecture.md     ← Complete production code reference
│   ├── body_2_phase1_execution.md         ← Phase 1 code audit
│   ├── body_3_phase2_execution.md         ← Stripe checkout route code
│   ├── body_4_phase3_execution.md         ← New component code (CTAs, trust badges)
│   ├── body_5_phase4_execution.md         ← Intelligence JSON files
│   └── body_6_claude_handoff.md           ← Code rules + env vars + AI commands
│
└── Conversion_Optimizer/
    ├── body_1_genesis_architecture.md     ← Full optimization system + RICE framework
    ├── body_2_phase1_execution.md         ← IDLE (Phase 1)
    ├── body_3_phase2_execution.md         ← IDLE (Phase 2) — GA4 setup prep
    ├── body_4_phase3_execution.md         ← Baseline collection
    ├── body_5_phase4_execution.md         ← First A/B test cycle
    └── body_6_claude_handoff.md           ← Optimization master + test backlog
```
