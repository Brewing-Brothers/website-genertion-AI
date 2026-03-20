# WEBSITE CODE GENERATOR — BODY PROMPT #4
## Checklist 3 | Phase 3 Code | New Components

---

## A — MILESTONES
```
[🔴] Add CTASection (mid) component to page.tsx
[🔴] Add CTASection (final) component to page.tsx
[🔴] Add TrustBadgesRow component to page.tsx
[🔴] Replace placeholder testimonials with real quotes
[🔴] Update PricingGrid with real prices + stripeIds
[🔴] Add 3 more FAQ questions
```

## B — NEW COMPONENT CODE (Phase 3)
```typescript
// Mid CTA Section — add after TestimonialsSection
<section className="mt-10">
  <div className={`rounded-3xl p-8 text-center ${t.card}`}>
    <h2 className={`text-2xl font-semibold ${t.accent}`}>
      Ready to taste the difference?
    </h2>
    <p className="mt-2 text-slate-700">Order now or reserve your Orangevale pickup.</p>
    <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
      <a href="#order" className={`inline-flex justify-center items-center px-6 py-3 rounded-2xl font-semibold ${t.button}`}>
        Order Now
      </a>
      <a href="#pickup" className="inline-flex justify-center items-center px-6 py-3 rounded-2xl font-semibold border border-slate-300 bg-white hover:bg-slate-50">
        Reserve Pickup
      </a>
    </div>
  </div>
</section>

// Trust Badges Row — add after PricingGrid
<section className="mt-10">
  <div className="grid gap-4 md:grid-cols-3">
    {[
      { title: "Cold-Pressed", desc: "Every bottle pressed fresh. No concentrates." },
      { title: "Local", desc: "Made in Orangevale, California." },
      { title: "USA Shipping", desc: "Ships fresh to all 50 states." },
    ].map((b) => (
      <div key={b.title} className={`rounded-2xl p-6 text-center ${t.card}`}>
        <h3 className={`font-semibold ${t.accent}`}>{b.title}</h3>
        <p className="mt-2 text-slate-700 text-sm">{b.desc}</p>
      </div>
    ))}
  </div>
</section>
```

## C — PHASE 3 CODE CHECKLIST
```
[ ] Mid CTA section renders after testimonials
[ ] Final CTA section renders before footer
[ ] TrustBadgesRow renders after pricing grid
[ ] Real testimonials replace placeholder data
[ ] Real prices in pricing array
[ ] 6 FAQ questions rendered
[ ] npm run build → 0 errors
[ ] All new sections mobile-responsive
```

---