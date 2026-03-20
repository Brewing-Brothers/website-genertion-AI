# Brewing Brothers — Complete Email Sequence Library
**All Phases | Brevo (Phase 3) + MailerLite (Phase 4)**
**Updated:** March 2026

---

## HOW THE EMAIL SYSTEM WORKS

```
Phase 1-2: Apps Script MailApp → single transactional emails only
Phase 3: Connect Brevo free tier → post-purchase sequences (300 emails/day)
Phase 4: Add MailerLite → newsletter + list building (12,000 emails/month)
Phase 5+: Full automation sequences with lead scoring
```

---

## SEQUENCE 1 — PICKUP RESERVATION FLOW (Phase 1 — LIVE via Apps Script)

### Email 1: Immediate Confirmation
**Trigger:** Form submission to /api/reserve-pickup
**Sent by:** Apps Script MailApp
**Subject:** Brewing Brothers — Pickup Reserved ✅
**Content:**
- Thank you + confirmation
- Pickup location: Orangevale, CA
- Payment: on arrival, cash or card
- Next step: We'll contact you within 24 hours
- Reply-to for questions

### Email 2: 24-Hour Owner Alert (owner only)
**Trigger:** Same form submission
**Sent by:** Apps Script MailApp to shamelessbrewingbrothers@gmail.com
**Subject:** 🧃 New Pickup Reservation — [Name]
**Content:** Full customer info + phone + quantity + action required

---

## SEQUENCE 2 — POST-PICKUP FOLLOW-UP (Phase 3 — Brevo)

### Email 1: Sent Day 0 (after pickup confirmed complete)
**Subject:** How was your juice? 🍊
**Goal:** Get review + social share
**Content:**
- Hope you enjoyed it
- Quick review link (Google Business or social)
- Instagram tag: @brewingbrothersca
- "Refer a friend" message — 10% off for both

### Email 2: Sent Day 7
**Subject:** Ready for your next batch?
**Goal:** Repeat purchase
**Content:**
- This week's batch announcement
- Reserve next pickup button
- Remind them of variety / new flavors

### Email 3: Sent Day 21 (if no return)
**Subject:** We miss you 🌿 (+ a little discount)
**Goal:** Win-back
**Content:**
- It's been a while
- COMEBACK10 discount code for return pickup
- New flavor announcement if available

---

## SEQUENCE 3 — EMAIL LIST / LEAD MAGNET (Phase 4 — MailerLite)

### Email 1: Immediate (triggered by popup signup CF-P2)
**Subject:** Your 10% Off — Brewing Brothers 🧃
**Goal:** Deliver discount, build trust
**Content:**
- Discount code: WELCOME10
- What makes BB different (3 bullets: fresh/local/organic)
- Reserve pickup button

### Email 2: Day 3
**Subject:** How our juice is made (behind the scenes)
**Goal:** Build brand story, increase brand affinity
**Content:**
- Short story about the brothers
- Where the ingredients come from
- One photo of the process
- CTA: Reserve a pickup this week

### Email 3: Day 7
**Subject:** This week's batch is ready 🍋
**Goal:** Convert to first purchase
**Content:**
- Batch just pressed
- Quantities limited (CF-P5 urgency)
- Reserve pickup now CTA
- Discount code reminder

### Email 4: Day 14
**Subject:** Our most popular juice (and why)
**Goal:** Product education, reduce hesitation
**Content:**
- Highlight the 6-Pack (most popular)
- Why customers reorder this one
- Testimonial quote
- Reserve CTA

### Email 5: Day 30 (if no purchase)
**Subject:** Last chance — WELCOME10 expires soon
**Goal:** Urgency-based conversion
**Content:**
- Discount code reminder
- Expiry notice (real or soft deadline)
- Simple 1-click CTA to reserve

---

## SEQUENCE 4 — POST-ORDER (Phase 3 — after Stripe goes live)

### Email 1: Immediate Order Confirmation
**Triggered by:** Stripe webhook → successful payment
**Subject:** Order Confirmed — Brewing Brothers 📦
**Content:**
- Order summary
- Shipping timeline (2 business days to press + ship)
- How to track
- Freshness note: best within 5-7 days
- Contact if questions

### Email 2: Day 2 (Shipping notification)
**Subject:** Your juice is on its way 🧃
**Content:**
- Shipped confirmation
- Tracking link (if available)
- Freshness reminder
- How to store

### Email 3: Day 7 (Review request)
**Subject:** Did your juice arrive? Here's what we're asking...
**Content:**
- Quick review request
- Google Business or Yelp link
- Instagram tag request
- If any issue: reply for immediate resolution

### Email 4: Day 14 (Reorder prompt)
**Subject:** Running low? Reorder takes 30 seconds
**Content:**
- Reorder CTA
- 6-Pack "most popular" anchor offer
- This week's batch info

---

## SEQUENCE 5 — WEEKLY BATCH NEWSLETTER (Phase 4 — MailerLite)

**Frequency:** Weekly, every Monday or Tuesday
**Audience:** All subscribers + past customers
**Subject template:** "This Week: [Juice Flavor] Batch Ready 🍊 — [X] bottles left"

**Content structure:**
1. What's in this week's batch (2-3 flavors)
2. Batch size + urgency (limited quantities)
3. Reserve pickup CTA
4. 1 ingredient spotlight (educational)
5. 1 behind-the-scenes photo
6. Referral reminder (bring a friend)

---

## BREVO SETUP STEPS (Phase 3)

1. Go to brevo.com → Create free account
2. Verify domain (brewingbrothers.com or shamelessbrewingbrothers@gmail.com)
3. Create automation: "Pickup Confirmed" → trigger Sequence 2
4. Get BREVO_API_KEY from Account → SMTP & API → API Keys
5. Add to Vercel env vars: BREVO_API_KEY=xkeysib-xxxxx
6. Update /api/subscribe/route.ts to also POST to Brevo contacts API

---

## MAILERLITE SETUP STEPS (Phase 4)

1. Go to mailerlite.com → Create free account
2. Create groups: "All Subscribers", "Pickup Customers", "Order Customers"
3. Create automation workflows for Sequences 3, 4, 5
4. Get MAILERLITE_API_KEY from Dashboard → Integrations → API
5. Get MAILERLITE_GROUP_ID for "All Subscribers" group
6. Add to Vercel: MAILERLITE_API_KEY + MAILERLITE_GROUP_ID
7. Update /api/subscribe/route.ts to add to MailerLite group

---

## EMAIL PERFORMANCE BENCHMARKS (Targets)

| Metric | Target | Industry Avg |
|--------|--------|-------------|
| Open rate | 35%+ | 21% |
| Click rate | 8%+ | 2.6% |
| Reservation conversion | 15%+ | — |
| Reorder rate (Day 14) | 20%+ | — |
| Review request response | 10%+ | 5% |
