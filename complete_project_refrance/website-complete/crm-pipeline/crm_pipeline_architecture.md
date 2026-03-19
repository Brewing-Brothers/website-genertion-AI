# Brewing Brothers — CRM Pipeline Architecture
**All Phases | HubSpot Free CRM (Phase 2) → Full Pipeline (Phase 3+)**
**Updated:** March 2026

---

## PIPELINE OVERVIEW

Every pickup reservation moves through this pipeline:

```
New Lead → Contacted → Confirmed → Ready for Pickup → Completed → Follow-Up
```

---

## 6-STAGE PIPELINE DEFINITION

### Stage 1: New Lead
**Trigger:** Google Sheets row added via Apps Script
**Owner:** Spreadsheet + HubSpot (Phase 2)
**Action required:** Call or text customer within 24 hours
**SLA:** 24 hours max before auto-flagged

**HubSpot fields to populate:**
- Contact Name
- Email
- Phone
- Quantity requested
- Lead source (pickup form)
- Date submitted

### Stage 2: Contacted
**Trigger:** Owner calls/texts customer
**Action:** Log contact attempt in HubSpot
**Next:** Confirm date and time for pickup

**Notes to capture:**
- Preferred pickup time/day
- Any special requests
- Payment preference (cash/card)

### Stage 3: Confirmed
**Trigger:** Pickup date/time agreed
**Action:** Send confirmation text/email to customer
**Update:** Add confirmed date to HubSpot record

**Template text to customer:**
> "Hi [Name]! Your Brewing Brothers pickup is confirmed for [Day] at [Time], Orangevale CA.
> Bring your payment (cash or card). See you then! 🧃"

### Stage 4: Ready for Pickup
**Trigger:** Batch pressed, order prepared
**Action:** Send "ready" notification to customer
**Update:** Mark order as prepared in HubSpot

**Template text to customer:**
> "Hey [Name]! Your juice is freshly pressed and ready for pickup.
> See you [today/tomorrow] at [time]! 🍊"

### Stage 5: Completed
**Trigger:** Customer picks up and pays
**Action:** Mark as closed in HubSpot
**Action:** Log payment amount
**Next:** Trigger Day 0 post-pickup email (Sequence 2)

### Stage 6: Follow-Up
**Trigger:** Day 7 post-completion
**Action:** Check if customer wants to reorder
**Goal:** Start repeat purchase cycle

---

## HUBSPOT FREE CRM SETUP

### Step 1: Create Account
- Go to hubspot.com/crm
- Sign up with Google account: shamelessbrewingbrothers@gmail.com
- Select "Just me" / small business

### Step 2: Create Custom Pipeline
- Sales → Deals → Pipelines → Create Pipeline
- Name: "Pickup Reservations"
- Add all 6 stages above

### Step 3: Create Contact Properties
- Settings → Properties → Contacts
- Add: Quantity Ordered, Pickup Date, Payment Method, Source

### Step 4: Connect to Google Sheets (Manual for Phase 2)
- When a new row appears in Sheets, manually add to HubSpot (or use Zapier Phase 3+)
- Phase 3 option: Zapier free tier → Google Sheets → HubSpot

### Step 5: Set Up Reminders
- Deals → New Lead → Set follow-up task for +24 hours
- HubSpot tasks keep you from missing reservations

---

## ZOHO CRM ALTERNATIVE (if HubSpot too limited)

**Account:** zoho.com (Org ID: 917293406)
**Module map:** Leads → Contacts → Deals → Activities

**When to use Zoho instead of HubSpot:**
- Need more custom automation
- Need email integration within CRM
- HubSpot free limits hit

---

## CRM DATA MODEL (Google Sheets Columns)

### Reservations Tab
| Column | Type | Notes |
|--------|------|-------|
| Timestamp | DateTime | Auto-set by Apps Script |
| Name | Text | Required |
| Email | Email | Required |
| Phone | Phone | Required |
| Quantity | Text | "2 bottles", "6-pack", etc. |
| Source | Text | reserve-pickup, website, etc. |
| Status | Enum | New, Contacted, Confirmed, Ready, Completed, Follow-Up |
| Notes | Text | Owner notes, pickup time, payment info |

### Subscribers Tab
| Column | Type | Notes |
|--------|------|-------|
| Timestamp | DateTime | Auto-set |
| Email | Email | Required |
| Source | Text | popup-discount, etc. |
| DiscountSent | Boolean | TRUE after discount email sent |
| Status | Enum | Active, Unsubscribed |

---

## ZAPIER AUTOMATION (Phase 3 — Free Plan)

Free plan: 5 Zaps, 100 tasks/month

**Zap 1:** Google Sheets (new row) → HubSpot (create deal)
**Zap 2:** Google Sheets (status = Completed) → Brevo (trigger sequence)
**Zap 3:** MailerLite subscriber added → Google Sheets (log subscriber)

---

## PHASE ROLLOUT

| Phase | CRM Tool | Automation Level |
|-------|----------|-----------------|
| 1 | Google Sheets only | Manual |
| 2 | Google Sheets + HubSpot Free | Semi-manual |
| 3 | + Brevo + Zapier | Semi-automated |
| 4 | + MailerLite | Fully automated email |
| 5 | + Lead scoring | Intelligent |
