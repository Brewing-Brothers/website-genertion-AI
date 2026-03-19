# ClickFunnels Implementation Notes
**Version:** 2.0 | **Updated:** March 2026

Step-by-step implementation plan for all 8 CF patterns.

---

## IMMEDIATE (Phase 2 — Stripe)

### CF-P3 Offer Stack — Complete Implementation
**Blocked by:** Real prices from client + Stripe account

Steps:
1. Get prices from client for: Single Bottle / 6-Pack / 12-Pack
2. Create Stripe account at stripe.com
3. Create 3 products in Stripe Dashboard
4. Copy Price IDs (format: price_xxxxx)
5. Update pricing.json with real prices and Price IDs
6. Create app/api/checkout/route.ts (code in agents/04_Website_Code_Generator.md)
7. Replace alert() in pricing cards:
   ```tsx
   onClick={() => {
     fetch('/api/checkout', {
       method: 'POST',
       headers: {'Content-Type': 'application/json'},
       body: JSON.stringify({ product: 'sixpack' })
     }).then(r => r.json()).then(d => { if(d.url) window.location.href = d.url })
   }}
   ```
8. Add to Vercel env vars:
   - STRIPE_SECRET_KEY=sk_test_xxxxx
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
   - NEXT_PUBLIC_BASE_URL=https://brewing-brothers-funnel.vercel.app
9. Deploy: git push origin master
10. Test with card: 4242 4242 4242 4242

---

## PHASE 3 (After Stripe Live)

### CF-P4 Social Proof — Get Real Testimonials
**Action:** Ask client for 3 real customer quotes
**Format needed:** Quote text + customer name + city + product purchased
**Target locations:** Sacramento / Orangevale / Folsom (highest local trust)

### CTA Repetition Audit
**Verify all 5 CTA placements are live:**
- [ ] Urgency bar (top)
- [ ] Hero (dual CTA)
- [ ] After testimonials
- [ ] After pricing  
- [ ] Final CTA section (dark amber-900)

---

## PHASE 4 (After Traffic)

### CF-P2 Lead Magnet Gate
1. Create app/api/subscribe/route.ts
2. Add email popup component with exit-intent trigger
3. Incentive: 10% discount code OR free juice recipe PDF
4. Connect to MailerLite free tier
5. Track capture rate

### CF-P6 Order Bump
1. In Stripe checkout session, add metadata for order bump
2. On /thank-you page, show checkbox: "Add [X] for $[Y]?"
3. If checked, create additional Stripe PaymentIntent

### CF-P7 Thank-You Upsell
1. After successful purchase, show related product
2. Use Stripe one-click upsell if payment method is saved
3. Show upsell BEFORE "Your order is confirmed" message
