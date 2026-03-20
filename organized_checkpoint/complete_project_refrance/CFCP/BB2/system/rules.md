# Brewing Brothers — Engineering Rules
**Version:** 2.0 | **Updated:** March 2026

These rules govern all code generation, feature additions, and system decisions.

---

## CORE RULES

**Rule 1:** One primary CTA per page.
> Order Now = amber-700. Reserve Pickup = white/bordered.

**Rule 2:** Mobile-first design.
> Every component must work on 375px width before desktop.

**Rule 3:** Validate demand before automation.
> No email sequences before confirmed customers. No automation before validation.

**Rule 4:** Conversion > complexity.
> Every feature must tie directly to a sale or a pickup reservation.

**Rule 5:** Templates = inspiration only.
> Never copy HTML into app/. Extract principles, not code.

**Rule 6:** No features not tied to conversion.
> Phase 2 = Stripe only. Do not add analytics, CRM integrations, or popups until Stripe is live.

**Rule 7:** git push origin master (never main).
> The branch is master. Every push command must use `origin master`.

**Rule 8:** Stripe test mode first, always.
> Verify full purchase flow with card 4242 4242 4242 4242 before enabling live mode.

**Rule 9:** Never break the pickup form.
> The pickup form → Apps Script → Google Sheets flow is the only revenue-generating path until Stripe is live.
> Test after every deployment.

**Rule 10:** Ship → Observe → Extract → Systemize → Automate.
> This is the correct sequence. Always. Never skip phases.

---

## DEPLOYMENT RULES

- Always run `npm run dev` and test locally before pushing
- Always test the pickup form after every deployment
- Always verify env vars in Vercel after redeployment
- Never delete the APPS_SCRIPT_WEB_APP_URL env var
- Branch: master | Remote: origin | NEVER `origin main`

---

## PATTERN LIBRARY RULES

- Top 10 templates only — never analyze 100+ at once
- Extract principles, not proprietary code
- No aesthetic obsession before conversion clarity
- Update patterns.md after every new template analysis batch
- Deduplicate: update existing entries, don't create duplicates

---

## PHASE DISCIPLINE RULES

- No optimization before live URL
- No automation before validation
- No analytics before traffic
- No email sequences before customers
- No AB testing before 1000 visits
- Stripe comes before everything in Phase 2

---

## AGENT USAGE RULES

1. Marcus Hale — start every work session. Sets objective. Blocks expansion.
2. Funnel Architect — before any new section or copy changes
3. Website Code Generator — reads patterns.md + rules.md before writing code
4. Execution Sherpa — step-by-step for deployment and debugging
5. Template Intelligence — only after MVP is live and deployed
6. Conversion Optimizer — only after real traffic and data exist
