// pattern_extractor/extractor.js
// Brewing Brothers — Pattern Extractor
// Reads template.meta.json files and extracts funnel patterns
// Usage: node extractor.js

const fs = require('fs');
const path = require('path');

const PATTERN_WEIGHTS = {
  hero: 5,
  pricing: 5,
  testimonials: 4,
  checkout: 5,
  cta: 4,
  faq: 3,
  features: 3,
  footer: 1
};

function extractPatterns(metaFiles) {
  const patternCounts = {};
  
  for (const meta of metaFiles) {
    for (const section of meta.sections_detected) {
      patternCounts[section] = (patternCounts[section] || 0) + 1;
    }
  }

  const patterns = Object.entries(patternCounts)
    .map(([section, count]) => ({
      section,
      frequency: count,
      weight: PATTERN_WEIGHTS[section] || 1,
      score: count * (PATTERN_WEIGHTS[section] || 1)
    }))
    .sort((a, b) => b.score - a.score);

  return patterns;
}

// Collect all template.meta.json files
const rawDir = path.join(__dirname, '../../templates-raw');
const patternsDir = path.join(__dirname, '../../patterns');

if (!fs.existsSync(rawDir)) {
  console.log('Run template_scanner first.');
  process.exit(0);
}

const metas = [];
for (const folder of fs.readdirSync(rawDir)) {
  const metaPath = path.join(rawDir, folder, 'template.meta.json');
  if (fs.existsSync(metaPath)) {
    metas.push(JSON.parse(fs.readFileSync(metaPath, 'utf8')));
  }
}

if (metas.length === 0) {
  console.log('No template.meta.json files found. Run scanner first.');
  process.exit(0);
}

const patterns = extractPatterns(metas);
console.log('Extracted patterns by frequency:');
patterns.forEach(p => console.log(`  ${p.section}: ${p.frequency} templates, score: ${p.score}`));

const outputPath = path.join(patternsDir, 'extracted_pattern_frequency.json');
fs.writeFileSync(outputPath, JSON.stringify({ patterns, extracted_from: metas.length + ' templates', updated: new Date().toISOString() }, null, 2));
console.log('\nSaved to patterns/extracted_pattern_frequency.json');
console.log('Next: run ai_page_generator/generator.js to build a page from patterns.');
