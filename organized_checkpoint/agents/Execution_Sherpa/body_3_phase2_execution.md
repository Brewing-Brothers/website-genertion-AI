# EXECUTION SHERPA — BODY PROMPT #3
## Checklist 3 | Phase 2 Execution | Technical Steps

---

## PHASE 2 SHERPA SCOPE

Stripe integration, repo structure setup, and intelligence layer deployment.



---

## A — MILESTONES (Sherpa Executes)

### Stripe Integration Execution
\`\`\`
STEP 1: Install Stripe
cd C:\Users\necha\Desktop\brewing-brothers-funnel
npm install stripe @stripe/stripe-js

STEP 2: Add to .env.local
STRIPE_SECRET_KEY=sk_test_YOUR_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY
NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app

STEP 3: Create Stripe products in dashboard
Products → Add Product
Single Bottle → get PRICE_ID (price_xxx)
6-Pack → get PRICE_ID
12-Pack → get PRICE_ID

STEP 4: Create app/api/checkout/route.ts
(see Website_Code_Generator Body 2 for full code)

STEP 5: Add Stripe env vars to Vercel
Dashboard → Settings → Environment Variables
Add: STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
Add: STRIPE_PRICE_SINGLE, STRIPE_PRICE_SIXPACK, STRIPE_PRICE_TWELVE
Add: NEXT_PUBLIC_STRIPE_ENABLED=true

STEP 6: Deploy
git add . && git commit -m "feat: stripe checkout integration" && git push

STEP 7: Test with card 4242 4242 4242 4242 (any future date, any CVC)
VERIFY: Order Now → Stripe Checkout → payment succeeds → thank-you page
\`\`\`

### Repository Intelligence Structure (M9)
\`\`\`
mkdir patterns templates-raw templates-index recipes snippets automation system agents research logs
mkdir automation\template_scanner automation\pattern_extractor automation\ai_page_generator
mkdir research\clickfunnels templates-raw\html5up templates-raw\themewagon templates-raw\mdb-reference
git add . && git commit -m "feat: add AI engine folder structure" && git push
\`\`\`





---

## B — KEY ACTIVE PARTS
```
[TARGET] Stripe Checkout live
[TARGET] All Stripe env vars set in Vercel
[TARGET] Intelligence repo structure created
[TARGET] patterns/, recipes/, system/ committed


```

---

## C — PHASE 2 TECHNICAL CHECKLIST
```
[ ] npm install stripe completed
[ ] Stripe test card works end-to-end
[ ] All 8 Stripe env vars set in Vercel
[ ] Intelligence repo structure in GitHub
[ ] patterns/, recipes/ directories populated
[ ] npm run build → 0 errors after Stripe integration


```

---
*Source files: BB_PDF4_BottlenecksFixes, BB_PDF5_OneShotMasterPrompt, Brewing_brothers_full_Execution_Handoff, AI_Agent_Friendly_Template_Monorepo_Spec*
