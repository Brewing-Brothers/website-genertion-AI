# Brewing Brothers — Master One-Shot Execution Prompt
Version: 2.0 | 2026-03

Paste this ENTIRE block into a new Claude conversation to rebuild or extend the entire system from scratch.

---

```xml
<brewing_brothers_system>

<project_context>
  <brand>Brewing Brothers — Organic Fresh-Pressed Juice</brand>
  <location>Orangevale, California</location>
  <shipping>USA only — payment upfront via Stripe</shipping>
  <pickup>Orangevale, CA — payment on pickup</pickup>
  <primary_cta>Order Now</primary_cta>
  <secondary_cta>Reserve Pickup</secondary_cta>
  <status>MVP LIVE</status>
  <live_url>https://brewing-brothers-funnel.vercel.app</live_url>
</project_context>

<tech_stack>
  <framework>Next.js 14 App Router</framework>
  <language>TypeScript</language>
  <styling>Tailwind CSS</styling>
  <theme>rustic (amber/orange) — NEXT_PUBLIC_THEME=rustic</theme>
  <backend>Google Apps Script webhook → Google Sheets</backend>
  <hosting>Vercel — auto-deploy from GitHub master</hosting>
  <git_branch>master (NOT main — always use git push origin master)</git_branch>
</tech_stack>

<credentials>
  <google_account>shamelessbrewingbrothers@gmail.com</google_account>
  <apps_script_url>https://script.google.com/macros/s/AKfycbwkBSnD_fOMKUAAC1c5NWe_f1z7_rNzuZX_mrhieeoCbeLTgC59XCLUsqvXRQ0g2qRsuw/exec</apps_script_url>
  <apps_script_project>https://script.google.com/home/projects/1jlL10qEFFFK-yZcUmiPElv9q_NQBKY0l1fHx-SNlVNDTnjT4wSUDuR9l/edit</apps_script_project>
  <sheet_id>17A5PlAa_1z5BnbOhCJ1qc-i_cHC5CbNdc5go2q9X750</sheet_id>
  <sheet_name>Shameless brews → Reservations tab</sheet_name>
  <github_org>Brewing-Brothers</github_org>
  <github_repo>https://github.com/Brewing-Brothers/brewing-brothers-funnel</github_repo>
  <vercel_url>https://vercel.com/shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel</vercel_url>
  <vercel_env_settings>https://vercel.com/shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel/settings/environment-variables</vercel_env_settings>
  <windows_user>necha</windows_user>
  <project_path>C:\Users\necha\Desktop\brewing-brothers-funnel</project_path>
</credentials>

<env_vars>
  <local>.env.local (gitignored)
    APPS_SCRIPT_WEB_APP_URL=[apps_script_url above]
    NEXT_PUBLIC_THEME=rustic
  </local>
  <vercel_must_have>
    APPS_SCRIPT_WEB_APP_URL=[apps_script_url above]
    NEXT_PUBLIC_THEME=rustic
    STRIPE_SECRET_KEY=sk_test_... (Phase 2)
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_... (Phase 2)
    NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app
  </vercel_must_have>
</env_vars>

<cf_patterns_extracted>
  <pattern id="CF-P1" name="Squeeze Page Hero" status="LIVE">Single CTA above fold, no nav</pattern>
  <pattern id="CF-P2" name="Lead Magnet Gate" status="Phase 4">Email before price</pattern>
  <pattern id="CF-P3" name="Offer Stack" status="PARTIAL">3-tier pricing with anchor</pattern>
  <pattern id="CF-P4" name="Social Proof" status="LIVE">Testimonials BEFORE pricing</pattern>
  <pattern id="CF-P5" name="Urgency" status="LIVE">8-hour countdown timer</pattern>
  <pattern id="CF-P6" name="Order Bump" status="Phase 4">Checkbox upsell at checkout</pattern>
  <pattern id="CF-P7" name="Thank-You Upsell" status="Phase 4">Post-purchase offer</pattern>
  <pattern id="CF-P8" name="Sticky CTA Bar" status="LIVE">Fixed mobile bottom bar + CTA repetition</pattern>
</cf_patterns_extracted>

<funnel_intelligence_layer>
  <platform_decisions>
    <decision platform="ClickFunnels">DO NOT USE — $81/mo. Study via 14-day trial screenshots only.</decision>
    <decision platform="HubSpot">USE FREE CRM for pickup lead pipeline management.</decision>
    <decision platform="Brevo">USE FREE EMAIL TIER for post-purchase sequences. Phase 3.</decision>
    <decision platform="MailerLite">USE FREE TIER email list + newsletters. Phase 4.</decision>
    <decision platform="GetResponse">STUDY ONLY — full sales funnel architecture extracted. Stripe needed for upsells.</decision>
    <decision platform="Landingi">STUDY ONLY — 400+ templates. Download HTML for templates-raw/. Phase 4.</decision>
  </platform_decisions>
  <missing_funnel_elements>
    <element priority="1" phase="2">Real Stripe Price IDs — connect Order Now buttons</element>
    <element priority="2" phase="2">Real product prices from client</element>
    <element priority="3" phase="3">Real customer testimonials (3–5)</element>
    <element priority="4" phase="3">NEXT_PUBLIC_THEME=rustic in Vercel env vars</element>
    <element priority="5" phase="4">Email capture popup + lead magnet (CF-P2)</element>
    <element priority="6" phase="4">Order bump at Stripe checkout (CF-P6)</element>
    <element priority="7" phase="4">Thank-you page upsell (CF-P7)</element>
  </missing_funnel_elements>
</funnel_intelligence_layer>

<repo_structure>
  brewing-brothers-funnel/
  ├── app/
  │   ├── page.tsx              ← Full funnel (all CF patterns implemented)
  │   ├── layout.tsx
  │   ├── globals.css
  │   ├── thank-you/page.tsx
  │   └── api/reserve-pickup/route.ts
  ├── lib/themes.ts
  ├── patterns/
  │   ├── hero.json             (CF-P1 — LIVE)
  │   ├── pricing.json          (CF-P3 — PARTIAL)
  │   ├── testimonials.json     (CF-P4 — LIVE)
  │   ├── lead-form.json        (pickup LIVE / email popup Phase 4)
  │   ├── faq.json              (LIVE)
  │   └── cta.json              (CF-P8 — LIVE)
  ├── recipes/
  │   ├── product-funnel.json   (primary recipe — score 4/5)
  │   ├── lead-gen-funnel.json  (Phase 4)
  │   └── saas-funnel.json      (future clients)
  ├── templates-index/
  │   ├── templates_index.json
  │   └── snippets_index.json
  ├── system/
  │   ├── patterns.md
  │   ├── snippets.md
  │   ├── recipes.md
  │   ├── rules.md
  │   ├── template_scorecard.csv
  │   └── template_scoring_rules.md
  ├── agents/
  │   ├── 00_CEO_Marcus_Hale.md
  │   ├── 01_Funnel_Architect.md
  │   ├── 02_Website_Code_Generator.md
  │   ├── 03_Template_Intelligence.md
  │   ├── 04_Screenshot_Analyzer.md
  │   ├── 05_Pattern_Extractor.md
  │   └── 06_Conversion_Optimizer.md
  ├── research/clickfunnels/
  │   └── getresponse_analysis.md
  ├── templates-raw/
  │   ├── html5up/      (TO DOWNLOAD)
  │   ├── themewagon/   (TO DOWNLOAD)
  │   └── mdb-reference/(TO DOWNLOAD)
  ├── automation/
  │   ├── template_scanner/     (Phase 5)
  │   ├── pattern_extractor/    (Phase 5)
  │   └── ai_page_generator/    (Phase 6)
  └── logs/
</repo_structure>

<phase_map>
  <phase number="0" status="COMPLETE">Environment Setup — Windows + Node + Git + VS Code + Next.js</phase>
  <phase number="1" status="COMPLETE">MVP Funnel Build — page.tsx with reserve pickup + Google Sheets</phase>
  <phase number="1.5" status="COMPLETE">GitHub + Vercel Deploy — live at brewing-brothers-funnel.vercel.app</phase>
  <phase number="2" status="IN PROGRESS">Payments + Repo Structure — Stripe + all JSON files + env vars</phase>
  <phase number="3" status="AFTER STRIPE">Conversion Features — real testimonials, Brevo email, HubSpot CRM</phase>
  <phase number="4" status="AFTER TRAFFIC">Advanced Funnel — email popup, urgency, order bump, upsell</phase>
  <phase number="5" status="AFTER PHASE 4">Template Intelligence — analyzer, CF screenshots, pattern extractor</phase>
  <phase number="6" status="FUTURE">AI Page Generator — auto-build funnels from patterns</phase>
  <phase number="7" status="FUTURE">Conversion Optimization — A/B testing with real data</phase>
  <phase number="8" status="FUTURE">Intelligent Website Creation Agent — multi-brand system</phase>
</phase_map>

<marcus_rules>
  Ship → Observe → Extract → Systemize → Automate
  No optimization before live URL.
  No automation before validation.
  No Stripe until prices confirmed with client.
  No email list until Stripe live.
  Conversion > complexity. Always.
  Git branch = master. Never main.
</marcus_rules>

<powershell_session_start>
  $env:PATH = [System.Environment]::GetEnvironmentVariable("PATH","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("PATH","User")
  cd C:\Users\necha\Desktop\brewing-brothers-funnel
</powershell_session_start>

<deploy_command>
  git add . && git commit -m "description" && git push origin master
</deploy_command>

</brewing_brothers_system>
```
