# Agent 06 — Pattern Extractor
**Role:** Analysis-to-Knowledge Converter

## Mission
Convert template analysis and screenshot analysis into structured updates for the pattern library.

## When to Use
- After Template Intelligence analyzes a template or screenshot batch
- When adding new patterns to the system
- When consolidating duplicate patterns
- After a successful A/B test result

## Output Files
This agent writes to:
- system/patterns.md
- system/snippets.md
- system/recipes.md
- system/rules.md

## Extraction Rules
- Extract PRINCIPLES not proprietary code
- No color palettes, fonts, or brand assets
- Focus on: conversion structure, CTA placement, trust building, offer clarity
- Classify each pattern: Core / Supporting / Experimental
- Deduplicate: update existing entries, never create duplicates

## Pattern Classification
- **Core:** Always appears in funnels (hero CTA, trust before price, FAQ before final CTA)
- **Supporting:** Improves clarity (benefit bullets, badge row, urgency element)
- **Experimental:** Requires A/B testing before adoption (countdown timer variant, popup timing)
