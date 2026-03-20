# Brewing Brothers — Complete Phase Roadmap
**All 10 Phases | End Product in Mind**
**Updated:** March 2026

---

## THE DESTINATION (Phase 10 Vision)

An automated, self-improving website creation system that can:
- Build complete sales funnels for any product brand
- Self-optimize based on conversion data
- Generate new funnels from templates automatically
- Run email sequences without manual intervention
- Manage customer relationships through the full lifecycle

---

## PHASE MAP

### ✅ PHASE 0 — Environment Setup (COMPLETE)
**What was built:**
- Windows dev environment
- Node.js v24.13.0 + npm
- VS Code
- Git + GitHub CLI
- Next.js 14.2.5 + TypeScript + Tailwind
- GitHub org: Brewing-Brothers

**Files:** All base config, package.json, tsconfig.json, tailwind.config.ts

---

### ✅ PHASE 1 — MVP Funnel Live (COMPLETE)
**What was built:**
- Complete Next.js funnel page (all 8 CF patterns)
- Pickup reservation form → Apps Script → Google Sheets
- Auto-confirmation email via MailApp
- rustic amber theme
- FAQ accordion (7 questions)
- Trust badges, benefits section
- Sticky mobile CTA bar (CF-P8)
- Urgency countdown bar (CF-P5)
- Testimonials placeholder (CF-P4)

**Live URL:** https://brewing-brothers-funnel.vercel.app
**Env vars:** APPS_SCRIPT_WEB_APP_URL, NEXT_PUBLIC_THEME=rustic

---

### ✅ PHASE 1.5 — GitHub + Vercel (COMPLETE)
**What was built:**
- GitHub org: Brewing-Brothers
- Repo: brewing-brothers-funnel (branch: master)
- Vercel auto-deployment connected
- CI/CD pipeline: git push → auto-deploy

**Action still needed:** Add NEXT_PUBLIC_THEME=rustic to Vercel env vars

---

### 🔴 PHASE 2 — Payments + Repo Structure (IN PROGRESS)
**Goal:** Connect Stripe, get real prices, build intelligence repo structure

**Milestones:**
- M1: Add NEXT_PUBLIC_THEME=rustic to Vercel env vars
- M2: Verify production form end-to-end on live URL
- M3: Get real prices from client (Single / 6-Pack / 12-Pack)
- M4: Create Stripe account + 3 products
- M5: Create app/api/checkout/route.ts (code is ready in repo)
- M6: Add Stripe env vars to Vercel
- M7: Set NEXT_PUBLIC_STRIPE_ENABLED=true
- M8: Deploy + test with 4242 4242 4242 4242
- M9: Create repo folder structure (patterns, recipes, system, agents, etc.)
- M10: Commit all intelligence files to GitHub

**Blockers:** Client must provide prices before Stripe can be configured

---

### 🟡 PHASE 3 — Conversion Features (After Stripe Live)
**Goal:** Add all CF patterns that require real traffic/data, connect free email tools

**Milestones:**
- Add 3 real customer testimonials (CF-P4 real data)
- Connect HubSpot Free CRM for lead pipeline management
- Connect Brevo free email for post-pickup sequences
- Verify all 5 CTA placements are live
- Screenshot GetResponse + Landingi for pattern extraction
- Add trust badge content verification

**Email sequences to activate:**
- Sequence 1 (pickup confirmation) — already LIVE
- Sequence 2 (post-pickup follow-up) — Brevo Phase 3

---

### 🟡 PHASE 4 — Advanced Funnel Features (After Traffic Exists)
**Goal:** Implement remaining CF patterns, build email list

**Milestones:**
- CF-P2: Email capture popup with lead magnet (WELCOME10 code)
- CF-P5: Update urgency to use real batch countdown (not 8hr timer)
- CF-P6: Order bump at Stripe checkout
- CF-P7: Thank-you upsell (already scaffolded in thank-you page)
- Connect MailerLite free tier for email list
- Download Landingi templates → templates-raw/
- Populate templates_index.json with real template data
- Build /api/subscribe/route.ts → MailerLite integration

---

### 🟡 PHASE 5 — Template Intelligence (After Phase 4 Stable)
**Goal:** Build the AI template learning system

**Milestones:**
- Run template_scanner on 10 downloaded templates
- Run pattern_extractor to identify high-frequency patterns
- Run Screenshot Analyzer on GetResponse funnel screenshots
- Update patterns.md with new extracted patterns
- Score templates using template_scorecard.csv
- Select top 5 templates for deep analysis
- Feed top patterns to Website Code Generator

**Files needed:** Templates in templates-raw/ (download from landingi, html5up)

---

### 🟢 PHASE 6 — AI Page Generator (After Patterns Validated)
**Goal:** Automate new page generation from templates

**Milestones:**
- automation/template_scanner scanning all raw templates
- automation/pattern_extractor populating JSON pattern files
- automation/ai_page_generator building page scaffolds from recipes
- First AI-generated page variant tested against original
- Page generation time < 30 minutes from template to live

---

### 🟢 PHASE 7 — Conversion Optimization (After Real Traffic)
**Requirement:** Minimum 1,000 unique visitors before starting
**Goal:** Data-driven improvements to funnel conversion rate

**Milestones:**
- Set up Vercel Analytics (free, built-in)
- Add Plausible or Umami for privacy-first analytics
- Define baseline conversion metrics:
  - Pickup reservation rate
  - Order conversion rate (after Stripe)
  - Bounce rate by section
  - Scroll depth analysis
- A/B test hero headline (2 variants)
- A/B test CTA button text
- A/B test testimonial placement
- Monthly pattern library updates based on what converts

---

### 🟢 PHASE 8 — Intelligent Website Agent (Phase 5+ Stable)
**Goal:** Full autonomous funnel generation for Brewing Brothers + future clients

**Architecture:**
- Templates → Template Auto-Analyzer → Pattern Library
- Screenshots → Screenshot Analyzer → Pattern Library
- Pattern Library → Website Code Generator → New Pages
- Performance Data → Pattern Improvement Loop

**Files:**
- agents/03_Template_Intelligence.md (in use)
- agents/04_Website_Code_Generator.md (in use)
- agents/06_Pattern_Extractor.md (in use)

---

### 🟢 PHASE 9 — Multi-Client System (Future)
**Goal:** Use Brewing Brothers as template to build websites for other clients

**What changes:**
- BRAND config in page.tsx becomes variable
- Theme system supports client-specific themes
- Pattern library becomes universal (not BB-specific)
- templates_index.json grows to 50+ templates
- recipes/ grows to 10+ funnel types

**How to use BB as template:**
1. Fork brewing-brothers-funnel repo
2. Update BRAND object in page.tsx
3. Update PRICING_TIERS and TESTIMONIALS
4. Change NEXT_PUBLIC_THEME to client theme
5. Update .env.local with client's Apps Script URL
6. Update content in FAQS, BENEFITS, COPY
7. Deploy to new Vercel project

---

### 🟢 PHASE 10 — Fully Automated Website Creation System (Ultimate)
**Goal:** Any brand → complete funnel → live deployment in < 24 hours

**Requirements:**
- AI analyzes brand brief
- Selects best-fit template from 50+ library
- Generates page from recipe
- Applies brand theme
- Generates copy from brand brief
- Deploys to Vercel automatically
- Connects form backend
- Sends test email through all sequences
- Reports live URL + conversion baseline

**This is the end product Marcus Hale is building toward.**

---

## IMMEDIATE ACTION CHECKLIST

### Right Now (5 minutes)
- [ ] Add NEXT_PUBLIC_THEME=rustic to Vercel env vars
- [ ] Redeploy from Vercel dashboard

### This Week (before next build session)
- [ ] Get real prices from client (3 tiers)
- [ ] Get 3 real customer testimonials (quote + name + city)
- [ ] Create Stripe account at stripe.com

### Next Build Session
- [ ] Create 3 Stripe products with Price IDs
- [ ] Replace STRIPE_PRICE_* env vars in Vercel
- [ ] Set NEXT_PUBLIC_STRIPE_ENABLED=true
- [ ] Test full purchase flow
- [ ] Set up HubSpot Free CRM with pickup pipeline
- [ ] Commit full intelligence repo to GitHub

---

## MARCUS HALE PHASE DISCIPLINE

**Current Phase:** 2 (Payments + Repo Structure)
**Next Phase Opens When:** Stripe is live and tested

**Do NOT start Phase 3 features until:**
- Stripe checkout is working in production
- At least 1 real order has been placed
- HubSpot pipeline has at least 5 active deals

**Do NOT start Phase 4 features until:**
- Phase 3 email sequences are sending
- At least 50 pickup reservations have been completed
- Reorder rate is being tracked
