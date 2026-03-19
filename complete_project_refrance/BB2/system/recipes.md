# Brewing Brothers Recipes
Version: 1.0

---

## One-Page Product Funnel
1. Urgency bar (countdown)
2. Hero (headline + dual CTA)
3. Trust badge row
4. Benefits (3-card)
5. Testimonials (BEFORE pricing)
6. CTA repeat
7. Pricing (3-tier anchor)
8. Pickup form
9. FAQ accordion
10. Final CTA (dark section)
11. Footer
12. Sticky mobile bar (floating)

---

## Deploy to Vercel
1. git add . && git commit -m "message"
2. git push origin master
3. Vercel auto-deploys from GitHub master
4. Check https://brewing-brothers-funnel.vercel.app

---

## Add New Env Var to Production
1. Go to vercel.com/shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel/settings/environment-variables
2. Add variable → Production
3. Redeploy (Deployments → Redeploy latest)

---

## Connect Stripe
1. Create Stripe account at stripe.com
2. Create 3 products (Single, 6-Pack, 12-Pack) with prices
3. Copy Price IDs (price_xxx)
4. Add STRIPE_SECRET_KEY + NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to Vercel env
5. Create app/api/checkout/route.ts that creates Stripe Checkout Session
6. Replace alert() in pricing cards with Stripe redirect

---

## Add Real Testimonials
1. Collect 3–5 real customer reviews (name, location, product, quote)
2. Update TESTIMONIALS array in app/page.tsx
3. Push to GitHub → auto-deploys
