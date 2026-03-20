# WEBSITE CODE GENERATOR — BODY PROMPT #5
## Checklist 4 | Phase 4 Code | Intelligence Layer

---

## A — MILESTONES
```
[🔴] Create templates-index/templates_index.json
[🔴] Create templates-index/snippets_index.json
[🔴] Create patterns/hero.json, pricing.json, testimonials.json, faq.json
[🔴] Create recipes/product-funnel.json
[🔴] Create system/patterns.md, snippets.md, recipes.md, rules.md
[🔴] Create automation/template_scanner stub
[🔴] Create automation/pattern_extractor stub
[🔴] Create automation/ai_page_generator stub
```

## B — KEY JSON FILES

```json
// templates-index/templates_index.json (starter)
{ "templates": [] }

// templates-index/snippets_index.json (starter)
{ "snippets": [] }

// patterns/hero.json
{
  "pattern": "hero",
  "purpose": "top funnel attention section",
  "elements": ["headline","subheadline","cta_button","badge"],
  "tailwind_structure": {
    "container": "max-w-5xl mx-auto px-6 py-12",
    "card": "rounded-3xl p-10 bg-white border border-amber-200",
    "headline": "text-4xl sm:text-5xl font-bold text-amber-700",
    "cta": "bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-2xl"
  }
}

// recipes/product-funnel.json
{
  "name": "product-funnel",
  "sections": ["announcement","hero","benefits","testimonials","cta-mid","pricing","trust-badges","pickup-form","faq","cta-final","footer"]
}
```

## C — PHASE 4 CODE CHECKLIST
```
[ ] templates_index.json created and valid JSON
[ ] snippets_index.json created and valid JSON
[ ] All pattern JSON files valid (check jsonlint.com)
[ ] product-funnel.json recipe matches live section order
[ ] system/rules.md has minimum 5 rules
[ ] automation stubs created (empty but structured)
[ ] All files committed to GitHub master
```

---