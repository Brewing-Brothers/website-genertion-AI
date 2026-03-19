# Brewing Brothers — Organic Juice Funnel

**Live URL:** https://brewing-brothers-funnel.vercel.app  
**Stack:** Next.js 14 + TypeScript + Tailwind CSS  
**Theme:** Rustic amber/orange  

---

## Quick Start

```powershell
# Windows — Run this every session first
$env:PATH = [System.Environment]::GetEnvironmentVariable("PATH","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("PATH","User")
cd C:\Users\necha\Desktop\brewing-brothers-funnel

# Install and run
npm install
npm run dev
```

Visit http://localhost:3000

## Deploy

```powershell
git add . && git commit -m "your message" && git push origin master
```
Vercel auto-deploys from GitHub master branch.

**⚠️ Branch is `master` — never use `origin main`**

---

## Environment Variables

Copy `.env.local.example` → `.env.local` and fill in values.

Required for pickup form:
```
APPS_SCRIPT_WEB_APP_URL=https://script.google.com/macros/s/.../exec
NEXT_PUBLIC_THEME=rustic
```

Add to Vercel dashboard: Settings → Environment Variables

---

## System Architecture

```
brewing-brothers-funnel/
├── app/                        ← Next.js App Router
│   ├── page.tsx                ← Full funnel (all 8 CF patterns)
│   ├── layout.tsx
│   ├── globals.css
│   ├── thank-you/page.tsx      ← Confirmation page
│   └── api/reserve-pickup/     ← Form handler → Google Sheets
├── lib/themes.ts               ← rustic/minimal/bold theme system
├── patterns/                   ← Pattern intelligence JSON files
│   ├── hero.json               (CF-P1)
│   ├── pricing.json            (CF-P3)
│   ├── testimonials.json       (CF-P4)
│   ├── lead-form.json          (lead capture)
│   ├── faq.json                (objection handler)
│   └── cta.json                (CF-P8)
├── recipes/                    ← Funnel assembly blueprints
│   ├── product-funnel.json     ← Primary BB recipe
│   └── lead-gen-funnel.json    ← Phase 4
├── templates-index/            ← AI-readable template catalog
├── system/                     ← Brain files
│   ├── patterns.md
│   ├── snippets.md
│   ├── recipes.md
│   ├── rules.md
│   ├── template_scorecard.csv
│   └── template_scoring_rules.md
├── agents/                     ← AI agent prompt files
│   ├── 00_CEO_Marcus_Hale.md
│   ├── 01_Funnel_Architect.md
│   ├── 02_Website_Code_Generator.md
│   ├── 03_Template_Intelligence.md
│   ├── 04_Screenshot_Analyzer.md
│   ├── 05_Pattern_Extractor.md
│   └── 06_Conversion_Optimizer.md
├── research/clickfunnels/      ← Platform analysis notes
├── templates-raw/              ← Downloaded HTML templates (gitignored)
│   ├── html5up/
│   ├── themewagon/
│   └── mdb-reference/
├── automation/                 ← Phase 5-6 scripts
│   ├── template_scanner/       ← Scans templates, generates meta.json
│   ├── pattern_extractor/      ← Manages pattern files
│   └── ai_page_generator/      ← Assembles pages from recipes
└── MASTER_ONE_SHOT_PROMPT.md  ← Full system context for new Claude sessions
```

---

## 8 ClickFunnels Patterns Status

| Pattern | Name | Status |
|---------|------|--------|
| CF-P1 | Squeeze Page Hero | ✅ LIVE |
| CF-P2 | Lead Magnet Gate | Phase 4 |
| CF-P3 | Offer Stack (3-tier pricing) | ✅ PARTIAL (needs Stripe) |
| CF-P4 | Social Proof (testimonials) | ✅ LIVE |
| CF-P5 | Urgency (countdown timer) | ✅ LIVE |
| CF-P6 | Order Bump | Phase 4 |
| CF-P7 | Thank-You Upsell | Phase 4 |
| CF-P8 | Sticky CTA Bar | ✅ LIVE |

---

## Phase Map

| Phase | Name | Status |
|-------|------|--------|
| 0 | Environment Setup | ✅ Complete |
| 1 | MVP Funnel | ✅ Complete |
| 1.5 | GitHub + Vercel | ✅ Complete |
| **2** | **Payments + Repo Structure** | **← YOU ARE HERE** |
| 3 | Conversion Features | After Stripe |
| 4 | Advanced Funnel | After Traffic |
| 5 | Template Intelligence | After Phase 4 |
| 6 | AI Page Generator | After Patterns |
| 7 | Conversion Optimization | After Real Traffic |
| 8 | Intelligent Website Agent | Future |

---

## Next Actions (Phase 2)

1. Get real product prices from client
2. Create Stripe account → create 3 products
3. Add `NEXT_PUBLIC_THEME=rustic` to Vercel env vars
4. Add Stripe keys to Vercel env vars
5. Create `app/api/checkout/route.ts` for Stripe
6. Replace `alert()` in pricing cards with Stripe redirect
7. Deploy + verify end-to-end

---

## Marcus Hale Rules

> Ship → Observe → Extract → Systemize → Automate  
> Conversion > complexity. Always.  
> No optimization before traffic.  
> Branch = master. Never main.

---

## Key Credentials

| Item | Value |
|------|-------|
| Google Account | shamelessbrewingbrothers@gmail.com |
| GitHub Org | Brewing-Brothers |
| Vercel Project | shamelessbrewingbrothers-1587s-projects |
| Live URL | https://brewing-brothers-funnel.vercel.app |
| Apps Script | See .env.local |
