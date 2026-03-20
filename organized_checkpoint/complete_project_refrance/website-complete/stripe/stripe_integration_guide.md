# Stripe Integration Guide
**Phase:** 2 | **Time:** ~2 hours | **Test card:** 4242 4242 4242 4242

## OVERVIEW
The checkout route (app/api/checkout/route.ts) is already written.
It creates Stripe Checkout Sessions for 3 product tiers.

## STEP 1 - Create Stripe Account
Go to stripe.com. Enable Test mode (orange badge top-right).

## STEP 2 - Create Products
Products > Add Product for each tier:
- Single Bottle | price = (from client) | One time | USD
- 6-Pack | price = (from client) | One time | USD  
- 12-Pack | price = (from client) | One time | USD
Copy each Price ID (price_XXXXXXXX)

## STEP 3 - Create Shipping Rate
Products > Shipping Rates > Create Rate:
- Name: Standard Shipping | Amount: $8.99 | Speed: 3-5 business days
Copy Shipping Rate ID (shr_XXXXXXXX)

## STEP 4 - Get API Keys
Developers > API Keys:
- Publishable key: pk_test_XXXXXXXX
- Secret key: sk_test_XXXXXXXX

## STEP 5 - Install Package
```powershell
cd C:\Users\necha\Desktop\brewing-brothers-funnel
npm install stripe
```

## STEP 6 - Add Env Vars to Vercel
Add these at vercel.com/...settings/environment-variables:
STRIPE_SECRET_KEY = sk_test_XXXXXXXX
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_test_XXXXXXXX
STRIPE_PRICE_SINGLE = price_XXXXXXXX
STRIPE_PRICE_SIXPACK = price_XXXXXXXX
STRIPE_PRICE_TWELVE = price_XXXXXXXX
STRIPE_SHIPPING_RATE_ID = shr_XXXXXXXX
NEXT_PUBLIC_STRIPE_ENABLED = true
NEXT_PUBLIC_BASE_URL = https://brewing-brothers-funnel.vercel.app

## STEP 7 - Deploy
```powershell
git add .
git commit -m "Phase 2: Stripe + config files"
git push origin master
```

## STEP 8 - Test
Card: 4242 4242 4242 4242 | Expiry: 12/29 | CVC: 123 | ZIP: 90210
1. Click "Order Now" on Single Bottle
2. Stripe Checkout page opens
3. Enter test card, complete purchase
4. /thank-you?type=order loads, upsell appears 2s later
5. Verify in Stripe Dashboard > Payments

## STEP 9 - Webhook Setup (Phase 3)
Stripe > Developers > Webhooks > Add Endpoint:
- URL: https://brewing-brothers-funnel.vercel.app/api/stripe-webhook
- Events: checkout.session.completed, payment_intent.succeeded
- Copy signing secret (whsec_XXXXXXXX)
- Add STRIPE_WEBHOOK_SECRET=whsec_XXXXXXXX to Vercel

## PROMO CODE
Stripe > Promotions > Coupons > Create:
- Code: WELCOME10 | 10% off | First-time customers
Already accepted via allow_promotion_codes: true in checkout/route.ts

## GOING LIVE
1. Activate Stripe account (complete verification)
2. Replace test keys with live keys in Vercel
3. Test with real $1 charge, then refund
