// template_scanner/scanner.js
// Brewing Brothers — Template Scanner
// Scans raw HTML templates and generates template.meta.json files
// Usage: node scanner.js <path-to-template-folder>

const fs = require('fs');
const path = require('path');

const SECTION_PATTERNS = {
  hero: /<(h1|header|section[^>]*hero)/i,
  features: /<(section[^>]*(feature|benefit)|\.features|\.benefits)/i,
  pricing: /<(section[^>]*(pric|plan)|\.pricing|\.plans)/i,
  testimonials: /<(section[^>]*(testimonial|review)|\.testimonials|\.reviews)/i,
  faq: /<(section[^>]*faq|\.faq|accordion)/i,
  checkout: /<(form[^>]*(checkout|order|pay)|\.checkout|stripe)/i,
  cta: /<(button[^>]*(order|buy|get|start|reserve)|\.cta-)/i,
  footer: /<footer/i
};

function scanTemplate(templateDir) {
  const indexPath = path.join(templateDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.log(`No index.html found in ${templateDir}`);
    return null;
  }

  const html = fs.readFileSync(indexPath, 'utf8');
  const detected = [];

  for (const [section, pattern] of Object.entries(SECTION_PATTERNS)) {
    if (pattern.test(html)) detected.push(section);
  }

  const templateId = path.basename(templateDir);
  const meta = {
    template_id: templateId,
    source: 'unknown',
    framework: 'html-css',
    entry_files: ['index.html'],
    sections_detected: detected,
    recommended_conversion: 'nextjs-tailwind',
    ai_extract_patterns: true,
    scanned_at: new Date().toISOString()
  };

  const metaPath = path.join(templateDir, 'template.meta.json');
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
  console.log(`Scanned: ${templateId} — sections: ${detected.join(', ')}`);
  return meta;
}

// Main: scan all subdirectories of templates-raw/
const rawDir = path.join(__dirname, '../../templates-raw');
if (!fs.existsSync(rawDir)) {
  console.log('templates-raw/ folder not found. Create it and add templates.');
  process.exit(0);
}

const templates = fs.readdirSync(rawDir)
  .filter(f => fs.statSync(path.join(rawDir, f)).isDirectory())
  .map(d => scanTemplate(path.join(rawDir, d)))
  .filter(Boolean);

console.log(`\nScanned ${templates.length} templates.`);
console.log('Next: run pattern_extractor/extractor.js to extract patterns.');
