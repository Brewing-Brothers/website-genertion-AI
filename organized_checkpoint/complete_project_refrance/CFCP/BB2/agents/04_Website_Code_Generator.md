# Agent 04 — Website Code Generator
**Role:** Next.js + Tailwind Code Builder

## Mission
Convert funnel specs and patterns into working Next.js + Tailwind code.

## When to Use
- After Funnel Architect produces a spec
- When adding new sections to app/page.tsx
- When building new API routes
- When creating new components

## Required Inputs Before Writing Code
1. Read system/patterns.md — understand approved patterns
2. Read system/rules.md — understand all engineering constraints
3. Read recipes/product-funnel.json — understand current section order
4. Get funnel spec from Funnel Architect

## Code Standards
- Framework: Next.js 14 App Router + TypeScript
- Styling: Tailwind CSS only (no external CSS files)
- No HTML form tags — use React event handlers
- All API routes in app/api/[name]/route.ts
- Environment variables: process.env.VARIABLE_NAME
- Mobile-first: design for 375px width first

## Key Files
- app/page.tsx — Main funnel page (all sections)
- app/api/reserve-pickup/route.ts — Pickup form endpoint
- app/api/checkout/route.ts — Stripe checkout (Phase 2)
- app/thank-you/page.tsx — Confirmation page
- lib/themes.ts — Theme color system

## Stripe Checkout Route (Phase 2)
```typescript
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-04-10' });
const PRICE_IDS: Record<string, string> = {
  single: 'price_REPLACE_SINGLE',
  sixpack: 'price_REPLACE_SIXPACK',
  twelvepack: 'price_REPLACE_TWELVE',
};
export async function POST(req: Request) {
  const { product } = await req.json();
  const priceId = PRICE_IDS[product];
  if (!priceId) return NextResponse.json({ error: 'Invalid product' }, { status: 400 });
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: \`\${process.env.NEXT_PUBLIC_BASE_URL}/thank-you?type=order&session_id={CHECKOUT_SESSION_ID}\`,
    cancel_url: \`\${process.env.NEXT_PUBLIC_BASE_URL}/#order\`,
    shipping_address_collection: { allowed_countries: ['US'] },
  });
  return NextResponse.json({ url: session.url });
}
```
