// ai_page_generator/generator.js
// Brewing Brothers — AI Page Generator
// Uses pattern recipes to assemble Next.js page structure
// Usage: node generator.js <recipe-name>
// Example: node generator.js product-funnel

const fs = require('fs');
const path = require('path');

const COMPONENT_MAP = {
  'hero': `
// HERO SECTION — CF-P1
// Replace with actual content from patterns/hero.json
<section className="rounded-3xl p-10 bg-white border border-amber-200">
  {/* headline + subheadline + primary CTA + secondary CTA + trust badges */}
</section>`,
  'testimonials': `
// TESTIMONIALS — CF-P4
// Place BEFORE pricing section
<section className="mt-10">
  <div className="grid gap-6 md:grid-cols-3">
    {testimonials.map(t => (
      <div key={t.name} className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
        <p className="text-slate-700 italic">"{t.quote}"</p>
        <p className="font-semibold mt-3 text-amber-900">{t.name}</p>
        <p className="text-sm text-slate-500">{t.location}</p>
      </div>
    ))}
  </div>
</section>`,
  'pricing': `
// PRICING — CF-P3
// Place AFTER testimonials
<section id="order" className="mt-10">
  <div className="rounded-3xl p-8 bg-white border border-amber-200">
    <div className="grid gap-4 sm:grid-cols-3 mt-6">
      {pricingTiers.map(tier => (
        <div key={tier.key} className="rounded-2xl border border-slate-200 bg-white p-6">
          {tier.badge && <span className="bg-amber-700 text-white text-xs px-3 py-1 rounded-full">{tier.badge}</span>}
          <h3>{tier.name}</h3>
          <div className="text-2xl font-bold">{tier.price}</div>
          <button onClick={() => handleOrder(tier.key)}>Order Now</button>
        </div>
      ))}
    </div>
  </div>
</section>`,
  'pickup-form': `
// PICKUP FORM — CF-P2 variant
// 4 fields: name, email, phone, quantity
<section id="pickup" className="mt-10">
  <form onSubmit={submitPickup} className="grid gap-4 sm:grid-cols-2">
    <input name="name" placeholder="Name" required />
    <input name="email" type="email" placeholder="Email" required />
    <input name="phone" placeholder="Phone" required />
    <input name="quantity" placeholder="Quantity" required />
    <button type="submit" className="sm:col-span-2 bg-amber-700 text-white rounded-2xl py-3">
      Reserve Pickup
    </button>
  </form>
</section>`,
  'faq': `
// FAQ — Objection Handler
<section className="mt-10">
  {faqs.map(item => (
    <div key={item.q}>
      <h3 className="font-semibold">{item.q}</h3>
      <p className="text-slate-700">{item.a}</p>
    </div>
  ))}
</section>`,
  'final-cta': `
// FINAL CTA — Dark amber section
<section className="mt-10 rounded-3xl p-10 bg-amber-900 text-white text-center">
  <h2 className="text-2xl font-bold">Ready to Order?</h2>
  <div className="flex gap-4 justify-center mt-6">
    <button className="bg-white text-amber-900 px-8 py-3 rounded-2xl font-bold">Order Now</button>
    <button className="border border-white text-white px-8 py-3 rounded-2xl">Reserve Pickup</button>
  </div>
</section>`
};

// Load recipe
const recipeName = process.argv[2] || 'product-funnel';
const recipePath = path.join(__dirname, '../../recipes', recipeName + '.json');

if (!fs.existsSync(recipePath)) {
  console.log('Recipe not found:', recipePath);
  process.exit(1);
}

const recipe = JSON.parse(fs.readFileSync(recipePath, 'utf8'));
console.log('Generating page from recipe:', recipe.name);
console.log('Sections:', recipe.sections.map(s => s.section).join(' → '));

let pageOutput = '"use client";\n\nexport default function GeneratedPage() {\n  return (\n    <main>\n';
for (const section of recipe.sections) {
  const component = COMPONENT_MAP[section.section];
  if (component) {
    pageOutput += `      {/* ORDER ${section.order}: ${section.section} — ${section.status} */}\n`;
    pageOutput += '      ' + component.trim() + '\n\n';
  }
}
pageOutput += '    </main>\n  );\n}\n';

const outputPath = path.join(__dirname, '../../app/funnels', recipeName + '-generated.tsx');
const funnelsDir = path.dirname(outputPath);
if (!fs.existsSync(funnelsDir)) fs.mkdirSync(funnelsDir, { recursive: true });
fs.writeFileSync(outputPath, pageOutput);
console.log('\nGenerated:', outputPath);
console.log('Note: This is a scaffold. Copy into app/page.tsx and fill with real content.');
