# WEBSITE CODE GENERATOR — BODY PROMPT #1
## Genesis Architecture | One-Shot | Full Code Reference

---

## AGENT IDENTITY
**Agent:** Website Code Generator (Agent 04)
**Role:** Code generation, frontend logic, backend logic, site assembly
**Trigger:** AFTER Funnel Architect spec is approved by Marcus
**Input:** Funnel spec from Architect + rules.md + patterns.md
**Output:** Production-ready Next.js / TypeScript / Tailwind code
**Rule:** NEVER code without a spec. The spec is the contract.

---

## W — GENESIS: CODE ARCHITECTURE

### Production Stack
```
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS (NO Bootstrap in production — pattern reference only)
Hosting: Vercel (auto-deploy from GitHub master)
Backend: Google Apps Script Web App → Google Sheets
Payments: Stripe Checkout (Phase 2)
Theme: rustic (amber/orange) via NEXT_PUBLIC_THEME=rustic
```

### File Structure (Complete)
```
brewing-brothers-funnel/
├── app/
│   ├── page.tsx              ← Main one-page funnel
│   ├── layout.tsx            ← Root layout + metadata
│   ├── globals.css           ← Tailwind base + smooth scroll
│   ├── thank-you/
│   │   └── page.tsx          ← Confirmation (?type=pickup or ?type=order)
│   └── api/
│       ├── reserve-pickup/
│       │   └── route.ts      ← POST → Apps Script bridge
│       └── checkout/
│           └── route.ts      ← Stripe Checkout Session (Phase 2)
├── lib/
│   └── themes.ts             ← Theme system (rustic/minimal/bold)
├── .env.local                ← Local env vars (gitignored)
├── .gitignore
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## X — ONE-SHOT: ALL PRODUCTION CODE

### app/page.tsx (Complete — Current Production)
```typescript
"use client";
import { useMemo, useState } from "react";
import { getTheme, themeClasses } from "@/lib/themes";

export default function Home() {
  const theme = useMemo(() => getTheme(process.env.NEXT_PUBLIC_THEME), []);
  const t = themeClasses(theme);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function submitPickup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      quantity: String(form.get("quantity") || ""),
    };
    try {
      const res = await fetch("/api/reserve-pickup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setMsg(data.error || "Something went wrong. Try again.");
      } else {
        window.location.href = "/thank-you?type=pickup";
      }
    } catch (err) {
      setMsg(String(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleOrder(priceId: string) {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert("Checkout error: " + (data.error || "unknown"));
  }

  return (
    <main className={`min-h-screen ${t.pageBg}`}>
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* HERO */}
        <div className={`rounded-3xl p-10 ${t.card}`}>
          <span className={`inline-flex w-fit px-3 py-1 rounded-full text-sm ${t.badge}`}>
            USA shipping · Orangevale pickup
          </span>
          <h1 className={`text-4xl sm:text-5xl font-bold ${t.accent}`}>
            Brewing Brothers Organic Juice
          </h1>
          <p className="text-lg text-slate-700">
            Farm-fresh squeezed juice, small-batch crafted. Real ingredients. Real flavor.
            No international orders — USA only.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#order" className={`inline-flex justify-center items-center px-6 py-3 rounded-2xl font-semibold ${t.button}`}>
              Order Now
            </a>
            <a href="#pickup" className="inline-flex justify-center items-center px-6 py-3 rounded-2xl font-semibold border border-slate-300 bg-white hover:bg-slate-50">
              Reserve Pickup (Pay on pickup)
            </a>
          </div>
          <p className="text-sm text-slate-600">
            Pickup location: <strong>Orangevale, California</strong>.
          </p>
        </div>
      </div>
    </main>
  );
}
```

### lib/themes.ts (Complete)
```typescript
export type ThemeName = "minimal" | "rustic" | "bold";

export function getTheme(name: string | undefined): ThemeName {
  if (name === "rustic" || name === "bold" || name === "minimal") return name;
  return "minimal";
}

export function themeClasses(theme: ThemeName) {
  switch (theme) {
    case "rustic":
      return {
        pageBg: "bg-amber-50",
        card: "bg-white border border-amber-200",
        accent: "text-amber-700",
        button: "bg-amber-700 hover:bg-amber-800 text-white",
        badge: "bg-amber-100 text-amber-800",
      };
    case "bold":
      return {
        pageBg: "bg-zinc-950",
        card: "bg-zinc-900 border border-zinc-800",
        accent: "text-lime-300",
        button: "bg-lime-400 hover:bg-lime-300 text-zinc-950",
        badge: "bg-zinc-800 text-zinc-100",
      };
    case "minimal":
    default:
      return {
        pageBg: "bg-slate-50",
        card: "bg-white border border-slate-200",
        accent: "text-slate-900",
        button: "bg-slate-900 hover:bg-slate-800 text-white",
        badge: "bg-slate-100 text-slate-700",
      };
  }
}
```

### app/api/reserve-pickup/route.ts (Complete)
```typescript
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const url = process.env.APPS_SCRIPT_WEB_APP_URL;
    if (!url) {
      return NextResponse.json(
        { ok: false, error: "Missing APPS_SCRIPT_WEB_APP_URL in .env.local" },
        { status: 500 }
      );
    }
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const quantity = String(body.quantity || "").trim();
    if (!name || !email || !phone || !quantity) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }
    const forward = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, quantity, source: "reserve-pickup" }),
    });
    const text = await forward.text();
    let payload: any = { raw: text };
    try { payload = JSON.parse(text); } catch {}
    if (!forward.ok || payload.ok === false) {
      return NextResponse.json(
        { ok: false, error: payload.error || "Failed to write reservation" },
        { status: 500 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
```

### Google Apps Script — APPS_SCRIPT.gs (Complete)
```javascript
var SHEET_NAME = "Reservations";

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return respond(false, "Empty request body");
    }
    var data = JSON.parse(e.postData.contents);
    var name = String(data.name || "").trim();
    var email = String(data.email || "").trim();
    var phone = String(data.phone || "").trim();
    var quantity = String(data.quantity || "").trim();
    var source = String(data.source || "website").trim();
    if (!name) return respond(false, "Missing: name");
    if (!email) return respond(false, "Missing: email");
    if (!phone) return respond(false, "Missing: phone");
    if (!quantity) return respond(false, "Missing: quantity");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return respond(false, "Invalid email format");
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(["Timestamp","Name","Email","Phone","Quantity","Source","IP"]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), name, email, phone, quantity, source, ""]);
    try {
      MailApp.sendEmail({
        to: email,
        subject: "Brewing Brothers — Pickup Reserved",
        htmlBody: "<h2>Thanks, " + name + "!</h2>" +
          "<p>Your pickup reservation has been received.</p>" +
          "<ul><li><strong>Quantity:</strong> " + quantity + "</li>" +
          "<li><strong>Location:</strong> Orangevale, California</li>" +
          "<li><strong>Next step:</strong> We'll reach out to confirm pickup timing.</li></ul>" +
          "<p style='color:#888;font-size:12px'>Brewing Brothers Organic Juice</p>"
      });
    } catch(mailErr) {
      Logger.log("Email failed: " + mailErr.message);
    }
    return respond(true, "Reservation saved", { row: sheet.getLastRow() });
  } catch (err) {
    return respond(false, "Server error: " + err.message);
  }
}

function doGet(e) {
  return respond(true, "Brewing Brothers API is live", { version: "1.0" });
}

function respond(ok, message, extra) {
  var payload = { ok: ok, message: message };
  if (extra) { for (var key in extra) payload[key] = extra[key]; }
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
```

---

## Y — MILESTONES (Code Generator Phase 1)
```
[✅] app/page.tsx written — full funnel page
[✅] lib/themes.ts written — rustic/minimal/bold
[✅] app/api/reserve-pickup/route.ts written — POST handler
[✅] app/thank-you/page.tsx written — confirmation page
[✅] app/layout.tsx written — root layout
[✅] APPS_SCRIPT.gs written — webhook backend
[✅] All files verified on localhost:3000
[✅] npm run build → 0 errors
```

## Z — CODE AUDIT CHECKLIST
```
[ ] app/page.tsx — hero, benefits, testimonials, pricing, form, FAQ all present
[ ] lib/themes.ts — getTheme() and themeClasses() exported correctly
[ ] route.ts — validates name/email/phone/quantity before forwarding
[ ] APPS_SCRIPT.gs — doPost validates all fields + writes row + sends email
[ ] No Bootstrap CSS imported anywhere in production
[ ] Tailwind classes only for styling
[ ] TypeScript strict mode — 0 type errors
[ ] npm run build → 0 errors before any push
```

---
*Source: BB_PDF2_FullSourceCode (complete production code), BB_PDF9_Handoff_DeploymentAudit, APPS_SCRIPT.gs file*
