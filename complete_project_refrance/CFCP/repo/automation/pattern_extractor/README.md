# pattern_extractor
**Purpose:** Extract reusable UI patterns from scanned templates.

## Usage
```bash
cd automation/pattern_extractor
node extractor.js
```

## Input
- template.meta.json files from template_scanner output

## Output
- patterns/extracted_pattern_frequency.json
- Shows which sections appear most across all templates

## How It Works
1. Reads all template.meta.json files
2. Counts frequency of each section across templates
3. Weights by conversion importance
4. Outputs ranked pattern list

## Next Step
Use output to update system/patterns.md with the highest-frequency patterns.
