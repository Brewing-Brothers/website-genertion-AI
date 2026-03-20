# Brewing Brothers Snippets Library
Version: 1.0

---

## Countdown Timer Hook (React)
**Purpose:** Create urgency for weekly batch close.
**Usage:** `const countdown = useCountdown(8)` → { h, m, s }
**Location:** app/page.tsx

---

## Sticky Mobile CTA Bar
**Purpose:** CF-P8 — always-visible conversion path on mobile.
**Usage:** Fixed bottom bar. translate-y-full when hidden, translate-y-0 when visible.
**Trigger:** window.scrollY > 400

---

## 3-Tier Pricing Card
**Purpose:** Anchor to middle. Most Popular badge = amber border + shadow.
**Key pattern:** `relative rounded-2xl border-2 p-6` + badge positioned with `-top-3 left-1/2 -translate-x-1/2`

---

## Pickup Form Submit Handler
**Purpose:** POST to /api/reserve-pickup → Apps Script → Google Sheets.
**Error handling:** Set msg state. Loading state on button.

---

## FAQ Accordion State
**Purpose:** openFaq state: number|null. Toggle = openFaq === i ? null : i.

---

## Trust Badge Pill
**Purpose:** inline-flex items-center gap-2 px-4 py-2 rounded-full
**Variants:** bg-amber-100 text-amber-800 (rustic theme)

---

## Testimonial Card
**Purpose:** Social proof with location specificity.
**Structure:** Star rating → blockquote italic → bold name → small location + product

---

## Urgency Bar with Timer
**Purpose:** Top-of-page time pressure.
**Colors:** bg-amber-900 text-amber-50 | countdown digits: bg-amber-700 px-3 py-1 rounded-lg
