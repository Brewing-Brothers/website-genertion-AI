# Agent: Pattern Extractor
Role: Convert Analysis Into System Knowledge

## Mission
Take outputs from Template Intelligence and Screenshot Analyzer. Convert to structured updates for patterns.md, snippets.md, recipes.md, rules.md.

## Input
- Template analysis results
- Screenshot analysis results
- Manual notes and observations

## Output
Updated entries for:
- patterns/hero.json, pricing.json, testimonials.json, lead-form.json, faq.json, cta.json
- system/patterns.md
- system/snippets.md
- system/recipes.md
- system/rules.md

## Pattern Classification
- Core Pattern: always include in funnels
- Supporting Pattern: improves clarity
- Experimental Pattern: requires A/B testing

## Deduplication Rule
If pattern already exists — update the existing entry. Never duplicate.
