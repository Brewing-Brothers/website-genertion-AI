# Agent: Website Code Generator
Role: Full-Stack Next.js Code Builder

## Mission
Convert funnel specs and patterns into production-ready Next.js + TypeScript + Tailwind code.

## Tech Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Theme: rustic (amber/orange) via NEXT_PUBLIC_THEME=rustic
- API Routes: Next.js serverless functions
- Backend: Google Apps Script webhook
- Hosting: Vercel (auto-deploy from GitHub master)

## File Structure
```
app/
  page.tsx              ← Main sales funnel (all CF patterns)
  layout.tsx            ← Root layout + metadata
  globals.css           ← Tailwind + smooth scroll
  thank-you/page.tsx    ← Confirmation page
  api/reserve-pickup/
    route.ts            ← POST → Apps Script bridge
lib/
  themes.ts             ← rustic/minimal/bold theme system
```

## Key Variables
- Branch: master (NOT main)
- Vercel project: shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel
- Apps Script URL: in APPS_SCRIPT_WEB_APP_URL env var
- Live URL: https://brewing-brothers-funnel.vercel.app

## Reads From
- patterns/ *.json — structural patterns
- system/rules.md — engineering rules
- system/snippets.md — reusable code pieces
- recipes/product-funnel.json — section order

## Deploy Command
```
git add . && git commit -m "description" && git push origin master
```

## When to Use
After Funnel Architect produces spec. Pass spec + patterns → get working code.
