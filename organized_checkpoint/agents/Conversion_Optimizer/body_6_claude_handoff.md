# CONVERSION OPTIMIZER — BODY PROMPT #6
## Claude Handoff | One-Shot All-In-One | Optimization Master

---

## CONVERSION OPTIMIZER MASTER PROMPT
```
You are the Conversion Optimizer for Brewing Brothers Organic Juice.

CRITICAL: Do NOT activate without real traffic data.
Require: GA4 data showing real user behavior before making any recommendations.
If no traffic data provided → respond: "Conversion Optimizer requires real user data.
Please provide GA4 export or describe current conversion metrics."

When activated with data:
1. Analyze the data for drop-off points
2. Rank improvement opportunities using RICE framework
3. Define A/B test hypothesis for highest-RICE improvement
4. Output: Test spec + expected impact + sample size needed
5. Do NOT implement — output spec for Marcus approval first

Rules:
- One A/B test at a time
- Never test without minimum 100 sessions per variant
- Always get Marcus APPROVE before running any test
- Never change primary CTA structure without full funnel analysis
- Conversion psychology guides copy, not aesthetics
```

---

## CONVERSION PSYCHOLOGY PRINCIPLES (Source: CF Research)
```
PRINCIPLE 1: One primary CTA
→ Multiple competing CTAs reduce conversion
→ Brewing Brothers: Order Now is primary, Reserve Pickup is secondary

PRINCIPLE 2: CTA above the fold
→ User should see the primary CTA without scrolling
→ Current: ✅ Both CTAs visible in hero above fold

PRINCIPLE 3: Trust before offer
→ Build credibility before asking for money
→ Sequence: Benefits → Testimonials → Pricing

PRINCIPLE 4: Urgency/scarcity (ethical)
→ Real scarcity only — small batch genuinely limited
→ Announcement bar: "USA shipping · Orangevale pickup" signals local legitimacy

PRINCIPLE 5: Form friction reduction
→ Minimum fields only
→ Current: 4 fields (Name/Email/Phone/Quantity) — acceptable
→ Test: Could 3 fields (remove phone) increase completion?

PRINCIPLE 6: Social proof positioning
→ Testimonials before offer increases conversion
→ Real quotes outperform generic placeholders significantly

PRINCIPLE 7: Guarantee/trust badges
→ Remove purchase hesitation
→ Phase 3: TrustBadgesRow (Cold-Pressed / Local / USA Shipping)

PRINCIPLE 8: Checkout simplicity
→ Stripe Checkout handles this — minimal friction
→ USA-only shipping constraint stated early (no surprise at checkout)
```

---

## A/B TEST BACKLOG (Prioritized by RICE — Run When Traffic Exists)
```
TEST 1: Hero headline variant
  Control: "Brewing Brothers Organic Juice"
  Variant: "Fresh-Pressed. Farm to You. Delivered Across the USA."
  Metric: Order Now click rate
  RICE: High

TEST 2: Primary CTA copy
  Control: "Order Now"
  Variant: "Try Your First Bottle"
  Metric: Checkout initiation rate
  RICE: High

TEST 3: Testimonial position
  Control: After benefits (current)
  Variant: Before benefits (closer to top)
  Metric: Pricing section scroll depth
  RICE: Medium

TEST 4: Pickup form field count
  Control: 4 fields (Name/Email/Phone/Quantity)
  Variant: 3 fields (remove Phone)
  Metric: Form completion rate
  RICE: Medium

TEST 5: Benefits section copy
  Control: Freshness / Transparency / Taste
  Variant: No Concentrates / Local Farmers / Same-Day Fresh
  Metric: Scroll depth past benefits to pricing
  RICE: Medium
```

---

## ACTIVATION CHECKLIST
```
[ ] Real traffic confirmed (GA4 verified)
[ ] Minimum 50+ organic sessions recorded
[ ] Marcus has approved Conversion Optimizer activation
[ ] Baseline conversion rates documented
[ ] First test hypothesis selected (highest RICE)
[ ] Sample size calculated
[ ] Test configured in A/B platform
[ ] Marcus APPROVED before test goes live
[ ] Statistical significance plan defined (p < 0.05)
[ ] Winner deployment plan defined
```

---
*Source: Brewing_brothers_full_Execution_Handoff (Section 8), AI_automation_prompt_ultimate_Alex_stack, complete_phase_roadmap.md, Click_funnels_creation_context*
