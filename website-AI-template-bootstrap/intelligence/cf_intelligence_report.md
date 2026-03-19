# ClickFunnels Intelligence Report — Brewing Brothers
**Version:** FINAL | **Updated:** March 2026 | **Method:** Live browser research + pattern extraction

---

## STRATEGIC VERDICT

**DO NOT USE ClickFunnels or any alternative funnel platform.**

Reason: Your Next.js site already outperforms all platforms for a product brand because you control everything, pay nothing per month, and have zero platform lock-in.

| Platform | Price/Mo | Free? | BB Verdict |
|----------|----------|-------|-----------|
| ClickFunnels | $81+ | 14-day trial only | ❌ Too expensive |
| GetResponse | $0 free plan | ✅ | 📚 Study patterns only |
| Landingi | $0 free plan (1 page) | ✅ | 📚 Template source |
| HubSpot CRM | $0 free forever | ✅ | ✅ Use free CRM tier |
| Brevo Email | $0 free (300/day) | ✅ | ✅ Use for sequences |
| MailerLite | $0 free (1k contacts) | ✅ | ✅ Use for list |
| **Your Next.js Site** | **$0** | **✅** | **✅✅ THIS IS THE ANSWER** |

---

## WHAT CLICKFUNNELS ACTUALLY DOES (Extracted)

ClickFunnels core mechanism = "squeeze funnels": one page, one offer, one CTA, lead capture, then immediate conversion or nurture sequence.

The 8 structural patterns extracted from ClickFunnels and implemented in Brewing Brothers:

### CF-P1: Squeeze Page Hero — STATUS: LIVE ✅
Single headline + subhead + ONE CTA above fold. No nav. No escape routes. Forces decision.

**BB Implementation:** Hero section with trust badges, amber-900 headline, dual CTA buttons.
**Rule:** No navigation links in the nav. Forces conversion focus.

### CF-P2: Lead Magnet Gate — STATUS: Phase 4 (scaffold ready) ⚙️
Capture email BEFORE showing price. Offer incentive: discount, recipe, guide.

**BB Implementation:** Email popup modal with WELCOME10 code. Toggle: NEXT_PUBLIC_EMAIL_POPUP_ENABLED.
**Trigger:** exit-intent OR 30-second mobile delay.

### CF-P3: Offer Stack — STATUS: Partial (needs Stripe) ⚠️
Show core product + bonus + guarantee stacked visually. Increases perceived value.

**BB Implementation:** 3-tier pricing grid. Single / 6-Pack (MOST POPULAR) / 12-Pack (BEST VALUE + free shipping).
**Blocker:** Client must provide real prices. Then create Stripe products.

### CF-P4: Social Proof Block — STATUS: LIVE (placeholder data) ⚠️
3-5 testimonials with name, location, photo. Placed BEFORE price reveal.

**BB Implementation:** 3-card testimonial grid, amber-50 background, star rating, name + city.
**Action needed:** Replace placeholder quotes with real customer testimonials.

### CF-P5: Urgency Element — STATUS: LIVE ✅
Countdown timer OR limited batch notice.

**BB Implementation:** Amber-900 top bar with countdown timer + batch count. Configurable via env vars.

### CF-P6: Order Bump — STATUS: Phase 4 ⏳
Checkbox at checkout: "Add X for $Y more". Single-click upsell. 10-30% take rate.

**BB Implementation:** Stripe checkout session metadata for add-on line item. Requires Stripe.

### CF-P7: Thank-You Upsell — STATUS: Scaffold built ⚙️
After purchase, offer related product before order "closes". One-click accept.

**BB Implementation:** Upsell card in /thank-you page, shown 2s after load. Stripe-gated.

### CF-P8: Sticky CTA Bar — STATUS: LIVE ✅
Floating header bar with CTA visible at all scroll positions on mobile.

**BB Implementation:** Fixed bottom bar, md:hidden (desktop never shows). Appears after 400px scroll.

---

## PLATFORM-BY-PLATFORM PATTERN EXTRACTION

### GetResponse — eCommerce Funnel Patterns (Account active: muw6)
- Conversion funnel: squeeze → thank you → upsell = EXACT structure we built
- Transactional email on purchase = Apps Script MailApp (live)
- Product 3-column grid with image + price + CTA = live in pricing section
- Recommendation: Screenshot funnel builder for Phase 3 pattern extraction

### ActiveCampaign — Automation Patterns (study only)
- Trigger workflows on page visit + form completion → replicate with Vercel Analytics + Apps Script
- Lead scoring by behavior → Phase 5+ for Google Sheets scoring column
- Web tracking: fire events on scroll/CTA click → add with window.addEventListener Phase 3

### Landingi — Landing Page Template Patterns
- 400+ templates organized by industry and purpose = perfect templates-raw/ source
- Smart Sections: reusable blocks updating across pages = replicate with Next.js components
- 80+ popup templates = Phase 4 email capture popup reference
- Free plan: 1 page, 500 visits = enough to browse templates

### HubSpot — CRM Pipeline Patterns (USE FREE TIER NOW)
- Deal stages: Lead → Contacted → Confirmed → Picked Up = pickup reservation pipeline
- Free CRM forever = connect immediately in Phase 2
- Contact properties match Google Sheets columns exactly

### Brevo — Email Sequence Patterns (USE FREE TIER Phase 3)
- Post-purchase automation: confirmation → Day 3 follow-up → review request
- Free: unlimited contacts, 300 emails/day
- Connect when Stripe goes live

### MailerLite — Email Template Patterns (USE FREE TIER Phase 4)
- 90+ email templates = study for BB email design
- Free: 1,000 contacts, 12,000 emails/month
- Use for newsletter + email list building

---

## THE CORRECT APPROACH

We are NOT copying ClickFunnels.

We are extracting the **conversion architecture** — the principles behind why funnels convert — and rebuilding them in our own stack.

**Example:**
```
ClickFunnels shows: Hero → 3 bullets → CTA → Trust logos
We record: "Trust reinforcement above CTA reduces purchase hesitation"
We implement: Trust badge row in hero + testimonials before pricing
```

That is the correct approach.
