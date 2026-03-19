# Brewing Brothers — Snippets Library
**Version:** 2.0 | **Updated:** March 2026

Reusable UI elements and code components.

---

## CTA SNIPPETS

### Snippet: Primary CTA Button
```tsx
<button className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-2xl font-semibold">
  Order Now
</button>
```

### Snippet: Secondary CTA Button
```tsx
<a href="#pickup" className="inline-flex justify-center items-center px-6 py-3 rounded-2xl font-semibold border border-slate-300 bg-white hover:bg-slate-50">
  Reserve Pickup (Pay on pickup)
</a>
```

### Snippet: Sticky Mobile CTA Bar
```tsx
{showSticky && (
  <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-amber-700 px-4 py-3 flex items-center justify-between">
    <span className="text-white text-sm font-medium">Brewing Brothers Organic Juice</span>
    <button className="bg-white text-amber-700 px-4 py-2 rounded-xl text-sm font-bold">
      Order Now
    </button>
  </div>
)}
```

---

## FORM SNIPPETS

### Snippet: Pickup Reservation Form (4 fields)
```tsx
<form onSubmit={submitPickup} className="mt-6 grid gap-4 sm:grid-cols-2">
  <input name="name" placeholder="Name" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" required />
  <input name="email" placeholder="Email" type="email" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" required />
  <input name="phone" placeholder="Phone" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" required />
  <input name="quantity" placeholder="Quantity (e.g., 2 bottles)" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3" required />
  <div className="sm:col-span-2">
    <button type="submit" className="w-full px-6 py-3 rounded-2xl font-semibold bg-amber-700 text-white">
      Reserve Pickup
    </button>
  </div>
</form>
```

---

## TRUST SNIPPETS

### Snippet: Trust Badge Row (5 badges)
```tsx
<div className="flex flex-wrap gap-2 mt-4">
  {["USDA Organic","Cold-Pressed","Local CA Farm","USA Shipping Only","Secure Checkout"].map(b => (
    <span key={b} className="inline-flex px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-800">
      {b}
    </span>
  ))}
</div>
```

### Snippet: Testimonial Card
```tsx
<div className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
  <p className="text-slate-700 italic">"{quote}"</p>
  <p className="font-semibold mt-3 text-amber-900">{name}</p>
  <p className="text-sm text-slate-500">{location} • {product}</p>
</div>
```

---

## URGENCY SNIPPETS

### Snippet: 8-Hour Countdown Bar
```tsx
// useEffect countdown hook — resets every 8 hours
// Full implementation: app/page.tsx CF-P5 section
<div className="w-full bg-amber-900 text-white text-center py-2 text-sm">
  This Week's Batch: Only 47 Bottles Left — {formatTime(countdown)} — 
  <button onClick={scrollToOrder} className="ml-2 underline font-bold">Order Now</button>
</div>
```

---

## PRICING SNIPPETS

### Snippet: Pricing Card
```tsx
<div className="rounded-2xl border border-slate-200 bg-white p-6 relative">
  {badge && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-xs px-3 py-1 rounded-full">{badge}</span>}
  <h3 className="font-semibold">{title}</h3>
  <div className="mt-2 text-2xl font-bold">{price}</div>
  <p className="mt-2 text-slate-700">{note}</p>
  <button onClick={() => handleOrder(productKey)} className="mt-4 w-full px-4 py-3 rounded-xl font-semibold bg-amber-700 text-white">
    Order Now
  </button>
</div>
```
