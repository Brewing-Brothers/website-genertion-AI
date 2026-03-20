# WEBSITE CODE GENERATOR — BODY PROMPT #3
## Checklist 2 | Phase 2 Code | Stripe Integration

---

## A — MILESTONES (Phase 2 Code)
```
[🔴] Install: npm install stripe @stripe/stripe-js
[🔴] Create: app/api/checkout/route.ts
[🔴] Update: app/page.tsx — add handleOrder() function
[🔴] Update: app/page.tsx — replace alert() with handleOrder(priceId)
[🔴] Add: STRIPE env vars to .env.local
[🔴] Update: app/page.tsx — product prices from $--- to real values
```

## B — STRIPE CHECKOUT ROUTE (Phase 2 Code)
```typescript
// app/api/checkout/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

export async function POST(req: Request) {
  try {
    const { priceId } = await req.json();
    if (!priceId) return NextResponse.json({ error: "Missing priceId" }, { status: 400 });
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you?type=order`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/#order`,
      shipping_address_collection: { allowed_countries: ["US"] },
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
```

## C — PHASE 2 CODE CHECKLIST
```
[ ] npm install stripe completed — stripe in package.json
[ ] app/api/checkout/route.ts created
[ ] handleOrder() function added to page.tsx
[ ] Order Now buttons call handleOrder(priceId) — not alert()
[ ] All Stripe env vars in .env.local
[ ] All Stripe env vars in Vercel dashboard
[ ] npm run build → 0 errors after Stripe integration
[ ] Test card 4242 4242 4242 4242 works end-to-end
[ ] Thank-you page shows order confirmation on /thank-you?type=order
```

---