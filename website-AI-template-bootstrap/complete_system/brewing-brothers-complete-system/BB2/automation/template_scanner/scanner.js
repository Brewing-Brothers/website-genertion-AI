/**
 * Template Scanner — Brewing Brothers Website Creation System
 * Phase 5 component. Scans templates-raw/ and generates template.meta.json files.
 * 
 * Run: node automation/template_scanner/scanner.js
 */

const fs = require("fs");
const path = require("path");

const TEMPLATES_RAW = path.join(__dirname, "../../templates-raw");
const OUTPUT_DIR = path.join(__dirname, "../../templates-index");

const SECTION_PATTERNS = {
  hero:         [/hero/i, /banner/i, /jumbotron/i, /header.*section/i],
  features:     [/features/i, /benefits/i, /why-us/i, /services/i],
  pricing:      [/pricing/i, /plans/i, /packages/i, /order/i],
  testimonials: [/testimonial/i, /reviews/i, /social-proof/i, /customers/i],
  faq:          [/faq/i, /questions/i, /accordion/i],
  cta:          [/cta/i, /call-to-action/i, /buy-now/i, /order-now/i],
  footer:       [/footer/i, /copyright/i],
  checkout:     [/checkout/i, /cart/i, /payment/i, /stripe/i],
};

function detectSections(htmlContent) {
  const detected = [];
  for (const [section, patterns] of Object.entries(SECTION_PATTERNS)) {
    if (patterns.some(p => p.test(htmlContent))) {
      detected.push(section);
    }
  }
  return detected;
}

function scanTemplate(templateDir) {
  const files = fs.readdirSync(templateDir);
  const htmlFile = files.find(f => f.endsWith(".html") || f.endsWith(".htm"));
  if (!htmlFile) return null;

  const content = fs.readFileSync(path.join(templateDir, htmlFile), "utf8");
  const sections = detectSections(content);
  const templateId = path.basename(templateDir);

  return {
    id: templateId,
    framework: "html-css",
    entry_files: [htmlFile],
    sections_detected: sections,
    recommended_conversion: "nextjs-tailwind",
    ai_extract_patterns: true,
    scanned_at: new Date().toISOString(),
  };
}

function run() {
  if (!fs.existsSync(TEMPLATES_RAW)) {
    console.log("No templates-raw/ directory found. Add HTML templates first.");
    return;
  }

  const sourceDirs = fs.readdirSync(TEMPLATES_RAW);
  const results = [];

  for (const dir of sourceDirs) {
    const fullPath = path.join(TEMPLATES_RAW, dir);
    if (!fs.statSync(fullPath).isDirectory()) continue;

    // Handle subdirectories (html5up/landed, themewagon/finance, etc.)
    const subDirs = fs.readdirSync(fullPath).filter(f =>
      fs.statSync(path.join(fullPath, f)).isDirectory()
    );

    if (subDirs.length === 0) {
      const meta = scanTemplate(fullPath);
      if (meta) {
        const metaPath = path.join(fullPath, "template.meta.json");
        fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
        results.push({ source: dir, ...meta });
        console.log(`✅ Scanned: ${dir} → ${meta.sections_detected.length} sections detected`);
      }
    } else {
      for (const sub of subDirs) {
        const subPath = path.join(fullPath, sub);
        const meta = scanTemplate(subPath);
        if (meta) {
          meta.id = `${dir}-${sub}`;
          meta.source = dir;
          const metaPath = path.join(subPath, "template.meta.json");
          fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
          results.push(meta);
          console.log(`✅ Scanned: ${dir}/${sub} → ${meta.sections_detected.length} sections`);
        }
      }
    }
  }

  // Update templates_index.json
  const indexPath = path.join(OUTPUT_DIR, "templates_index.json");
  const existing = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  
  for (const result of results) {
    const exists = existing.templates.find(t => t.id === result.id);
    if (!exists) {
      existing.templates.push({
        id: result.id,
        source: result.source || "unknown",
        framework: result.framework,
        license: "check-source",
        conversion_target: "nextjs-tailwind",
        sections: result.sections_detected,
        brewing_brothers_fit: null,
        status: "SCANNED — needs manual scoring"
      });
    }
  }

  existing.last_updated = new Date().toISOString();
  fs.writeFileSync(indexPath, JSON.stringify(existing, null, 2));
  console.log(`\n📋 Updated templates_index.json with ${results.length} templates`);
  console.log("Next: Score them in system/template_scorecard.csv, then run pattern_extractor");
}

run();
