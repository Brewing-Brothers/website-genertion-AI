# Vercel Analytics Setup Guide
**Phase:** 3 | **Cost:** Free on Vercel Hobby plan

## WHAT WE TRACK

| Event | Purpose | Phase |
|-------|---------|-------|
| Page views | Traffic volume | 3 |
| Unique visitors | Audience size | 3 |
| Scroll depth | Funnel drop-off points | 3 |
| CTA clicks | Conversion funnel | 3 |
| Form submissions | Pickup + email capture rate | 3 |

## STEP 1 - Enable Vercel Analytics
1. Go to Vercel dashboard > Your project > Analytics tab
2. Click "Enable Analytics" - free on Hobby plan

## STEP 2 - Install Package
```bash
npm install @vercel/analytics
```

## STEP 3 - Add to app/layout.tsx
```typescript
import { Analytics } from "@vercel/analytics/react";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<Analytics /></body>
    </html>
  );
}
```

## STEP 4 - Track Custom Events
```typescript
import { track } from "@vercel/analytics";
track("order_cta_click", { tier: "sixpack" });
track("pickup_form_submit");
track("pickup_form_success");
track("scroll_depth_50");
```

## KEY METRICS (weekly review)
- Unique visitors - Is traffic growing?
- Pickup reservation rate (target: 3%+)
- Scroll depth 50% - Are visitors reaching pricing?
- CTA click rate - Are people clicking Order Now?
- Form start vs submit - Abandonment rate?

## PHASE 7 ACTIVATION CONDITION
Analytics work begins when 1,000+ unique visitors/month sustained for 2+ months.
