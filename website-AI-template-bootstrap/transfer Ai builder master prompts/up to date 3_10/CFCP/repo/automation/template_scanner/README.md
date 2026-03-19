# template_scanner
**Purpose:** Scan raw HTML templates and generate template.meta.json metadata files.

## Usage
```bash
cd automation/template_scanner
node scanner.js
```

## Input
- templates-raw/ folder containing HTML template subdirectories

## Output
- template.meta.json inside each scanned template folder
- Contains: template_id, sections_detected, recommended_conversion

## How It Works
1. Reads each template's index.html
2. Detects sections using regex patterns (hero, pricing, testimonials, faq, etc.)
3. Outputs structured metadata JSON
4. Use output to feed pattern_extractor

## Discipline Rule
Run on TOP 10 templates only. Never run on 100+.
