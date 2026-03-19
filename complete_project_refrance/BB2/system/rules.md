# Brewing Brothers Engineering Rules
Version: 1.0 | Marcus Hale enforced

---

## CONVERSION RULES

Rule 1: One primary CTA per section. Never more.
Rule 2: Repeat CTA after every major section (hero → testimonials → pricing → faq → footer).
Rule 3: Testimonials ALWAYS before pricing. Proof before ask.
Rule 4: Place CTA above the fold — always.
Rule 5: Sticky mobile bar appears at 400px scroll. Mobile only (md:hidden on desktop).
Rule 6: Dark final CTA section creates visual contrast = natural stop.

## FORM RULES

Rule 7: Pickup form = 4 fields max (name, email, phone, quantity).
Rule 8: Email popup = 1 field only (email). Friction kills conversion.
Rule 9: Always show what happens after form submit.
Rule 10: Loading state on submit button. Specific error messages. Never generic.

## DEVELOPMENT RULES

Rule 11: Mobile-first design. Always test at 375px width first.
Rule 12: Branch = master (NOT main). All git commands use `git push origin master`.
Rule 13: Never commit .env.local — it is gitignored.
Rule 14: Env vars must be set in Vercel dashboard AND local .env.local.
Rule 15: After adding env vars to Vercel, always redeploy manually.

## ARCHITECTURE RULES

Rule 16: Templates = inspiration only. Never copy HTML into app/ directory.
Rule 17: Extract conversion principles, not proprietary code.
Rule 18: Patterns live in patterns/. Recipes in recipes/. Brain in system/.
Rule 19: No feature added unless it improves conversion.
Rule 20: Analyze top 10 templates only at a time — never 100+ at once.

## PHASE DISCIPLINE RULES (Marcus Hale)

Rule 21: Ship → Observe → Extract → Systemize → Automate. Never skip.
Rule 22: No optimization before live URL.
Rule 23: No automation before validation.
Rule 24: No Stripe until product prices confirmed with client.
Rule 25: No email list before Stripe live — nothing to sell to the list.
Rule 26: Conversion > complexity. Always.
Rule 27: Pattern library builds AFTER MVP ships, not before.

## APPS SCRIPT RULES

Rule 28: Deploy with "Execute as: Me" + "Who has access: Anyone". Any other setting breaks form submissions.
Rule 29: Bad Request 400 = URL parameter conflict, not permissions.
Rule 30: Apps Script deployed from communityoflight4change@gmail.com — single point of failure. Document this.
