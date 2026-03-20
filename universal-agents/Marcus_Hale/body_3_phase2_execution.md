# MARCUS HALE — BODY PROMPT #3
## Checklist 2 | Completes Architecture | Phase 2 Audit

---

## PHASE 2 DEFINITION
**Phase:** Stripe Integration + Repository Structure
**Status:** 🔴 IN PROGRESS
**Marcus Role:** Gate each of 10 milestones. Nothing ships without APPROVE.

---

## A — MILESTONES (Phase 2 — 10 Milestones)

| ID | Milestone | Status |
|----|-----------|--------|
| M1 | Add NEXT_PUBLIC_THEME=rustic to Vercel env vars + redeploy | 🔴 PENDING |
| M2 | Verify pickup form end-to-end on production URL (form → Sheet → email) | 🔴 PENDING |
| M3 | Get real product prices from client (Single / 6-Pack / 12-Pack) | 🔴 BLOCKED: awaiting client |
| M4 | Create Stripe account + 3 products → get Price IDs | 🔴 PENDING |
| M5 | Create app/api/checkout/route.ts — Stripe Checkout Session handler | 🔴 PENDING |
| M6 | Add all Stripe env vars to Vercel + .env.local | 🔴 PENDING |
| M7 | Set NEXT_PUBLIC_STRIPE_ENABLED=true + deploy | 🔴 PENDING |
| M8 | Test full purchase flow with Stripe test card 4242 4242 4242 4242 | 🔴 PENDING |
| M9 | Create repo intelligence folder structure (patterns/, recipes/, system/, agents/) | 🔴 PENDING |
| M10 | Commit all intelligence files to GitHub | 🔴 PENDING |

---

## B — KEY ACTIVE PARTS TO COMPLETE

### Critical Env Vars to Add to Vercel
```
NEXT_PUBLIC_THEME=rustic                    ← BN-1 fix
NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app
STRIPE_SECRET_KEY=sk_test_...              ← after Stripe setup
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_STRIPE_ENABLED=true
STRIPE_PRICE_SINGLE=price_...             ← after client provides prices
STRIPE_PRICE_SIXPACK=price_...
STRIPE_PRICE_TWELVE=price_...
```

### Stripe Integration Code (Ready to Deploy)
```typescript
// app/api/checkout/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2024-06-20" });
export async function POST(req: Request) {
  const { priceId } = await req.json();
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you?type=order`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/#order`,
    shipping_address_collection: { allowed_countries: ["US"] },
  });
  return NextResponse.json({ url: session.url });
}
```

### Repository Structure to Create (M9)
```
brewing-brothers-funnel/
├── app/                    ← EXISTING (live site)
├── lib/                    ← EXISTING (themes.ts)
├── patterns/               ← CREATE: hero.json, pricing.json, testimonials.json
├── recipes/                ← CREATE: product-funnel.json
├── snippets/               ← CREATE: reusable UI components
├── templates-raw/          ← CREATE: downloaded templates
├── templates-index/        ← CREATE: templates_index.json
├── system/                 ← CREATE: patterns.md, snippets.md, recipes.md, rules.md
├── automation/             ← CREATE: template_scanner, pattern_extractor
├── agents/                 ← CREATE: all 6 agent prompt files
└── research/clickfunnels/  ← CREATE: screenshots + analysis
```

### Client Input Required (Block M3)
```
Questions to ask client before M3:
1. Bottle size? (oz)
2. Flavors available? (single SKU or multiple)
3. Price per tier: Single Bottle / 6-Pack / 12-Pack
4. Free shipping threshold?
5. Shelf life / refrigeration requirements?
6. 3 real customer testimonials (name, city, product, quote)
```

---

## C — PHASE 2 AUDIT CHECKLIST

### Milestone Verification
```
[ ] M1: https://brewing-brothers-funnel.vercel.app shows amber/rustic theme
[ ] M2: Test form submitted on production → row in Sheet + email received
[ ] M3: Product cards show real prices (not $---) — REQUIRES client input
[ ] M4: Stripe dashboard has 3 products with Price IDs
[ ] M5: /api/checkout/route.ts file exists in repo
[ ] M6: All Stripe env vars in Vercel dashboard
[ ] M7: NEXT_PUBLIC_STRIPE_ENABLED=true in Vercel
[ ] M8: Order Now button → Stripe Checkout opens → test card works → thank-you page
[ ] M9: All intelligence folders created in GitHub repo
[ ] M10: patterns/, recipes/, system/ files committed to master
```

### Bottleneck Resolution Tracking
```
BN-1 (Theme): Resolved when M1 APPROVED
BN-2 (Form verification): Resolved when M2 APPROVED
BN-3 (Order Now): Resolved when M8 APPROVED
BN-4 (Apps Script account): Optional fix — migrate to primary account
BN-5 (Error monitoring): Resolved at M9 via Vercel notifications
BN-6 (Placeholder testimonials): Requires real quotes from client
BN-7 (Placeholder prices): Resolved when M3 APPROVED
```

### Marcus Approval Protocol for Phase 2
```
After each milestone: Claude shows what was done + how to verify
Marcus types: APPROVE to unlock next milestone
Anything else = correction, Claude redoes milestone
M3 requires client data before Claude can write code
Phase 2 exits when all 10 milestones APPROVED
```

---
*Source files: BB_PDF4_BottlenecksFixes, BB_PDF5_OneShotMasterPrompt, BB_PDF9_Handoff_DeploymentAudit, complete_phase_roadmap.md*
