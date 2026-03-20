# ClickFunnels Architecture — Mapped to Next.js
**Version:** 2.0 | **Updated:** March 2026

How ClickFunnels concepts map to the Brewing Brothers Next.js stack.

---

## Architecture Translation

| ClickFunnels | Brewing Brothers Next.js |
|-------------|--------------------------|
| Funnel page builder | app/page.tsx (all sections in one file) |
| One-click upsell | app/api/checkout/route.ts (Stripe) |
| Thank-you page | app/thank-you/page.tsx |
| Order form | app/api/reserve-pickup/route.ts |
| Email automation | Google Apps Script MailApp + Brevo (Phase 3) |
| CRM pipeline | HubSpot Free / Freshsales / Zoho |
| Analytics | Vercel Analytics (built-in) |
| A/B testing | Phase 7 (after traffic) |
| Lead capture | app/api/subscribe/route.ts (Phase 4) |

---

## Data Flow

```
Customer visits brewing-brothers-funnel.vercel.app
    ↓
Urgency bar (CF-P5) → Hero CTA (CF-P1) → Trust badges
    ↓
Testimonials (CF-P4) → Pricing (CF-P3) → Order Now button
    ↓
POST /api/checkout → Stripe Session → Stripe hosted checkout
    ↓
Payment success → /thank-you?type=order → Upsell offer (CF-P7)
    
OR

Reserve Pickup button → #pickup section
    ↓
POST /api/reserve-pickup → Apps Script → Google Sheets
    ↓
Auto-confirmation email → Owner reviews Sheets → Calls customer
    ↓
/thank-you?type=pickup
```

---

## Repository Structure (Target State)

```
brewing-brothers-funnel/
├── app/
│   ├── page.tsx                    ← MAIN FUNNEL (all CF patterns)
│   ├── thank-you/page.tsx          ← CF-P7 upsell page
│   ├── layout.tsx
│   ├── globals.css
│   └── api/
│       ├── reserve-pickup/route.ts ← Pickup form → Sheets
│       ├── checkout/route.ts       ← Stripe session (Phase 2)
│       └── subscribe/route.ts      ← Email capture (Phase 4)
├── lib/themes.ts
├── patterns/                       ← 6 JSON pattern files
├── recipes/                        ← 3 recipe files
├── system/                         ← patterns.md, snippets.md, etc.
├── agents/                         ← 7 agent prompts
├── templates-raw/                  ← HTML templates (Phase 4)
├── templates-index/                ← JSON indexes
├── automation/                     ← AI page generation tools
└── research/clickfunnels/          ← This intelligence
```
