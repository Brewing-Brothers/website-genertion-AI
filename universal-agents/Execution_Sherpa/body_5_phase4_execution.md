# EXECUTION SHERPA — BODY PROMPT #5
## Checklist 5 | Phase 4 Execution | Technical Steps

---

## PHASE 4 SHERPA SCOPE



Advanced funnel: A/B testing setup, template scanning, automation build.

---

## A — MILESTONES (Sherpa Executes)





### Template Scanner Build
\`\`\`
STEP 1: Download templates
HTML5UP: html5up.net → Editorial, Landed, Phantom
ThemeWagon: themewagon.com → free tier
Place in: templates-raw/html5up/{name}/

STEP 2: Create template.meta.json per template
{
  "id": "01-html5up-landed",
  "source_site": "html5up",
  "framework": "html-css",
  "entry_files": ["index.html"],
  "sections_detected": ["hero","features","cta","footer"],
  "recommended_conversion": "nextjs-tailwind",
  "ai_extract_patterns": true
}

STEP 3: Add to templates_index.json
STEP 4: Run template_scanner on all 10 templates
STEP 5: Verify pattern_extractor outputs valid JSON
\`\`\`

---

## B — KEY ACTIVE PARTS
```


[TARGET] 10 templates downloaded and indexed
[TARGET] template_scanner reads templates-raw/
[TARGET] pattern_extractor outputs patterns/*.json
[TARGET] A/B framework configured
```

---

## C — PHASE 4 TECHNICAL CHECKLIST
```


[ ] 10 templates in templates-raw/
[ ] All 10 templates have template.meta.json
[ ] templates_index.json has 10 entries
[ ] pattern_extractor producing valid JSON
[ ] A/B test running with real traffic
```

---
*Source files: BB_PDF4_BottlenecksFixes, BB_PDF5_OneShotMasterPrompt, Brewing_brothers_full_Execution_Handoff, AI_Agent_Friendly_Template_Monorepo_Spec*
