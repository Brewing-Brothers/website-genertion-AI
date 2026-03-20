# WEBSITE CODE GENERATOR — BODY PROMPT #6
## Claude Handoff | One-Shot | Code Master Reference

---

## COMPLETE CODE GENERATION RULES
```
RULE 1: Never copy HTML from templates-raw/ into app/ — always rebuild in Next.js + Tailwind
RULE 2: Extract principles from templates, not proprietary code
RULE 3: All styling via Tailwind utility classes only — no inline styles
RULE 4: TypeScript strict mode — all types declared
RULE 5: npm run build must pass 0 errors before any git push
RULE 6: No Bootstrap CSS bundled in production ever
RULE 7: API routes return JSON always — never HTML
RULE 8: Never commit .env.local to GitHub
RULE 9: App Router pattern only — no pages/ directory
RULE 10: Mobile-first class ordering in Tailwind (base → sm: → md: → lg:)
```

## ENV VARS REFERENCE
```
.env.local (local — never commit):
  APPS_SCRIPT_WEB_APP_URL=https://script.google.com/macros/s/.../exec
  NEXT_PUBLIC_THEME=rustic
  STRIPE_SECRET_KEY=sk_test_...
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
  NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app
  NEXT_PUBLIC_STRIPE_ENABLED=true
  STRIPE_PRICE_SINGLE=price_...
  STRIPE_PRICE_SIXPACK=price_...
  STRIPE_PRICE_TWELVE=price_...

Vercel Dashboard (production):
  APPS_SCRIPT_WEB_APP_URL ✅ SET
  NEXT_PUBLIC_THEME ❌ MISSING (add: rustic)
  All STRIPE vars ❌ MISSING (add in Phase 2)
```

## AI COMMAND COMPATIBILITY
```
"Build landing page" → use product-funnel.json recipe
"Use template 03" → load templates-raw/html5up/phantom/, read meta.json
"Add hero section" → use patterns/hero.json tailwind_structure
"Insert testimonials" → use patterns/testimonials.json
"Add pricing table" → use patterns/pricing.json
"Add lead form" → use patterns/lead-form.json
```

---
*Source: BB_PDF2_FullSourceCode, AI_Agent_Friendly_Template_Monorepo_Spec, AI_Template_Library_Scanner_Checklist, Brewing_brothers_full_Execution_Handoff*