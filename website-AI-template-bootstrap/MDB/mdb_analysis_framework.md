# MDB Bootstrap Analysis Framework
**Phase:** 5+ | **Source:** MDB Bootstrap (Material Design for Bootstrap)
**Purpose:** Extract conversion patterns and UI components for Tailwind conversion

---

## WHAT IS MDB BOOTSTRAP

MDB Bootstrap is a UI kit built on Bootstrap 5 with Material Design styling.
It contains 700+ UI components, templates, and sections.

**For Brewing Brothers:** We use it as a PATTERN SOURCE only.
We never add Bootstrap CSS/JS to the Next.js project.
We convert every useful pattern to Tailwind equivalents.

---

## WHERE TO GET TEMPLATES

URL: mdbootstrap.com/freebies/
Free templates available: landing pages, ecommerce, product pages

Download to: `templates-raw/mdb-reference/`

---

## MDB COMPONENTS TO STUDY (Priority List)

### High Priority (Phase 5)
1. **Product card** — image + price + CTA button layout
2. **Pricing table** — 3-column tier comparison
3. **Testimonial carousel** — customer quote + avatar + name
4. **FAQ accordion** — expandable question/answer pairs
5. **Hero section** — fullscreen or partial hero with CTA
6. **Navbar** — sticky + scroll behavior (study only — we don't use nav)

### Medium Priority (Phase 5-6)
7. **Order form** — input field styling + validation states
8. **Trust badges** — icon + text horizontal row
9. **Features grid** — 3-col icon + headline + body cards
10. **Sticky CTA** — bottom bar behavior on mobile

---

## ANALYSIS WORKFLOW

For each MDB component:

1. **Screenshot** the component in browser
2. **Identify conversion purpose** — what customer action does this enable?
3. **Extract Tailwind equivalent** — what classes recreate the structure?
4. **Note what to avoid** — Bootstrap-specific patterns that don't translate
5. **Record in patterns.md** — under appropriate category

---

## TAILWIND CONVERSION RULES

| Bootstrap Pattern | Tailwind Equivalent |
|------------------|---------------------|
| `d-flex align-items-center` | `flex items-center` |
| `col-md-4` | `md:w-1/3` or grid cols |
| `card shadow-sm` | `rounded-2xl border border-slate-200 shadow-sm` |
| `btn btn-primary` | `px-6 py-3 rounded-xl bg-amber-700 text-white` |
| `text-center` | `text-center` (same) |
| `mt-4` | `mt-4` (same scale) |
| `py-5` | `py-5` (close enough — verify visually) |
| `container` | `max-w-5xl mx-auto px-6` |
| `row g-4` | `grid gap-4 md:grid-cols-X` |

---

## WHAT NOT TO DO

- Never import Bootstrap CSS into Next.js
- Never use Bootstrap JavaScript (carousel.js, modal.js, etc.)
- Never copy Bootstrap component HTML directly into JSX
- Never reference Bootstrap class names in production code
- Never add jQuery (Bootstrap 4 dependency)

---

## OUTPUT FORMAT

For each MDB analysis session, produce:
1. Component name + MDB source
2. Conversion purpose
3. Tailwind implementation snippet for snippets.md
4. Rule for rules.md if applicable
5. Phase classification: Now / Later / Reference / Reject
