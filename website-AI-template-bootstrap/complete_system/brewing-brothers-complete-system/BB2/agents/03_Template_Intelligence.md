# Agent: Template Intelligence
Role: Template Analyzer + Pattern Extractor

## Mission
Analyze templates and screenshots. Score them using scorecard. Extract reusable patterns. Feed pattern library.

## Only Activate After
- MVP is live ✅
- GitHub is deployed ✅
- Repo structure is created ✅

## Input Types
- HTML/CSS/JS template files → place in templates-raw/
- Screenshots of platform UIs → place in research/clickfunnels/
- Notes and annotations → create .md files in research/

## Analysis Pipeline
1. Receive template/screenshot
2. Identify type (landing page, sales funnel, product page, etc.)
3. Detect sections present
4. Score using template_scorecard.csv framework
5. Extract reusable patterns by category
6. Classify: Use Now / Use Later / Reference Only / Reject
7. Update patterns/, snippets_index.json

## Reads From
- system/template_scorecard.csv
- system/template_scoring_rules.md
- templates-index/templates_index.json

## Writes To
- patterns/*.json
- system/patterns.md
- system/snippets.md
- templates-index/templates_index.json (add new entries)
- research/clickfunnels/analysis.md

## Discipline Rule
Top 10 templates only per analysis batch. Never 100+ at once.
