/**
 * Pattern Extractor — Brewing Brothers Website Creation System
 * Phase 5 component. Reads scored templates and extracts patterns to patterns/ JSON files.
 * 
 * Run: node automation/pattern_extractor/extractor.js
 * 
 * Note: This is the automation shell. Pattern extraction runs through Claude
 * using the agents/03_Template_Intelligence.md and agents/04_Screenshot_Analyzer.md prompts.
 * This script handles file I/O and pattern deduplication.
 */

const fs = require("fs");
const path = require("path");

const PATTERNS_DIR = path.join(__dirname, "../../patterns");
const SYSTEM_DIR = path.join(__dirname, "../../system");

function loadPattern(patternFile) {
  const p = path.join(PATTERNS_DIR, patternFile);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null;
}

function mergePattern(existing, newData) {
  return {
    ...existing,
    ...newData,
    rules: [...new Set([...(existing.rules || []), ...(newData.rules || [])])],
    sources: [...new Set([...(existing.sources || []), ...(newData.sources || [])])],
    version: String(parseFloat(existing.version || "1.0") + 0.1).substring(0, 3),
    updated_at: new Date().toISOString(),
  };
}

function updatePattern(patternName, newData) {
  const filename = `${patternName}.json`;
  const existing = loadPattern(filename);
  
  if (existing) {
    const merged = mergePattern(existing, newData);
    fs.writeFileSync(path.join(PATTERNS_DIR, filename), JSON.stringify(merged, null, 2));
    console.log(`✅ Updated: patterns/${filename}`);
  } else {
    newData.created_at = new Date().toISOString();
    fs.writeFileSync(path.join(PATTERNS_DIR, filename), JSON.stringify(newData, null, 2));
    console.log(`✅ Created: patterns/${filename}`);
  }
}

function listPatterns() {
  const files = fs.readdirSync(PATTERNS_DIR).filter(f => f.endsWith(".json"));
  console.log("\n📂 Current patterns:");
  for (const f of files) {
    const p = JSON.parse(fs.readFileSync(path.join(PATTERNS_DIR, f), "utf8"));
    console.log(`  ${f} — status: ${p.status} | fit: ${p.brewing_brothers_fit}/5`);
  }
}

// CLI interface
const args = process.argv.slice(2);
if (args[0] === "list") {
  listPatterns();
} else if (args[0] === "update" && args[1] && args[2]) {
  const data = JSON.parse(args[2]);
  updatePattern(args[1], data);
} else {
  console.log("Pattern Extractor — Brewing Brothers");
  console.log("Usage:");
  console.log("  node extractor.js list                    — List all patterns");
  console.log("  node extractor.js update <name> <json>   — Update a pattern");
  console.log("\nFor full pattern extraction, use Claude with agents/03_Template_Intelligence.md");
  listPatterns();
}
