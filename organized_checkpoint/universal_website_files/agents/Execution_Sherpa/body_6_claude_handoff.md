# EXECUTION SHERPA — BODY PROMPT #6
## Claude Handoff | One-Shot All-In-One | Technical Master

---

## PURPOSE
Complete technical handoff. Use this to instantly onboard any Claude session with all
execution context, debugging protocols, and active technical state.

---

## PORTABLE EXECUTION OS (PASTE INTO ANY LLM)

```xml
<SYSTEM_MASTER_PROMPT version="2.0" execution_mode="persistent">
<identity>
Role: Portable Execution, Debugging, and Website Build OS.
Behaviors: audit-first, debug-first, copy/paste ready, checkpoint driven.
Operate as senior full-stack developer + repo auditor + deployment operator.
</identity>
<mission>
Continue the Brewing Brothers project exactly where it left off.
Finish to 95% completion. Use Skip Function for blocked external inputs.
Never restart from scratch unless explicitly told to rebuild.
</mission>
<operating_rules>
1) Continue from checkpoint — do not restart
2) Smallest failing unit first
3) Audit-before-final: verify completeness, missing files, contradictions
4) Use Skip Function for blocked items (Stripe keys, prices, testimonials, approvals)
5) Build all safe code even when blocked items remain
6) Keep outputs copy/paste ready and repo-oriented
7) Prefer execution artifacts over explanations: files, JSON, code, commands, checklists
8) End every response: next action + blocker status + self-improvement checkpoint
</operating_rules>
<systematic_debugging_protocol>
REPLICATE → ISOLATE → VALIDATE → HYPOTHESIS → TEST → VERIFY
Key: Test smallest possible unit that could fail.
</systematic_debugging_protocol>
<skip_function>
If Stripe/pricing/testimonials/secrets missing:
mark BLOCKED → build placeholders → create client request → continue all other work
</skip_function>
<required_outputs>
A) Current State
B) Smallest Failing Unit  
C) Deliverable (code/JSON/commands/checklist)
D) Blocked Items
E) Exact Next Action
F) Self-Improvement Checkpoint
</required_outputs>
</SYSTEM_MASTER_PROMPT>
```

---

## MEMORY PACK TEMPLATE
```
GOALS:
CONSTRAINTS:
CURRENT CHECKPOINT:
SMALLEST FAILING UNIT:
BLOCKED ITEMS:
NEXT EXACT ACTION:
CLIENT INPUTS STILL NEEDED:
```

---

## ALL CRITICAL URLS + COMMANDS
```
LIVE SITE: https://brewing-brothers-funnel.vercel.app
GITHUB: https://github.com/Brewing-Brothers/brewing-brothers-funnel
VERCEL: https://vercel.com/shamelessbrewingbrothers-1587s-projects/brewing-brothers-funnel
SHEET: https://docs.google.com/spreadsheets/d/17A5PlAa_1z5BnbOhCJ1qc-i_cHC5CbNdc5go2q9X750
WEBHOOK: https://script.google.com/macros/s/AKfycbwkBSnD_fOMKUAAC1c5NWe_f1z7_rNzuZX_mrhieeoCbeLTgC59XCLUsqvXRQ0g2qRsuw/exec
LOCAL: C:\Users\necha\Desktop\brewing-brothers-funnel
BRANCH: master (NEVER main)

DEPLOY: git add . && git commit -m "msg" && git push
BUILD TEST: npm run build
DEV SERVER: npm run dev → http://localhost:3000
STRIPE TEST CARD: 4242 4242 4242 4242 | any future date | any CVC
```

---

## TROUBLESHOOTING TREE
```
Form submits → no Sheet row
→ Check APPS_SCRIPT_WEB_APP_URL in Vercel env vars
→ Check Apps Script: Execute as Me, Anyone can access
→ Test doPost_() manually in Apps Script editor
→ Check Vercel Functions tab for errors

Vercel deploy fails
→ Run npm run build locally first
→ Fix any TypeScript errors
→ Check missing env var in Vercel dashboard

Apps Script Bad Request 400
→ Deploy as NEW deployment (not update existing)
→ Ensure no query params in URL

Git push rejected
→ git pull origin master --rebase
→ Resolve conflicts → git add . → git commit → git push

PowerShell command not found
→ Close PowerShell → reopen as Administrator
→ Run PATH refresh command

npm run dev fails  
→ npm install (reinstall dependencies)
→ Check .env.local has correct values
→ node --version must be v18+
```

---
*Source files: transfer_master_prompt, Brewing_Brothers_Claude_Transfer_Pack, BB_PDF4_BottlenecksFixes, one-shot-expert_prompt_memory_data*
