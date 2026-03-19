# ai_page_generator
**Purpose:** Assemble Next.js page scaffolds from recipe files.

## Usage
```bash
cd automation/ai_page_generator
node generator.js product-funnel
```

## Input
- recipes/*.json — defines section order and structure

## Output
- app/funnels/{recipe-name}-generated.tsx — page scaffold

## How It Works
1. Loads recipe (e.g., product-funnel.json)
2. Maps each section to a component template
3. Assembles JSX scaffold in correct order
4. Outputs scaffold file

## Important
This generates a SCAFFOLD — a starting point.
Copy into app/page.tsx and fill with real content, copy, and Tailwind classes.
Do NOT use scaffolds directly in production.
