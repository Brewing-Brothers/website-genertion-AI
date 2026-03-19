/**
 * AI Page Generator — Brewing Brothers Website Creation System
 * Phase 6 component. Assembles funnel pages from patterns + recipes.
 * 
 * Run: node automation/ai_page_generator/generator.js <recipe_name>
 * Example: node generator.js product-funnel
 */

const fs = require("fs");
const path = require("path");

const RECIPES_DIR = path.join(__dirname, "../../recipes");
const PATTERNS_DIR = path.join(__dirname, "../../patterns");
const OUTPUT_DIR = path.join(__dirname, "../../app/funnels");

function loadRecipe(name) {
  const p = path.join(RECIPES_DIR, `${name}.json`);
  if (!fs.existsSync(p)) throw new Error(`Recipe not found: ${name}.json`);
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function loadPattern(name) {
  if (!name) return null;
  const p = path.join(PATTERNS_DIR, name);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null;
}

function generatePageStructure(recipe) {
  const sections = recipe.sections
    .filter(s => s.status === "LIVE" || s.status === "PARTIAL")
    .map(s => {
      const pattern = s.pattern ? loadPattern(s.pattern) : null;
      return {
        section: s.section,
        order: s.order,
        cf_pattern: s.cf_pattern,
        tailwind: pattern?.tailwind_structure || null,
        rules: pattern?.rules || [],
        status: s.status,
      };
    });

  return {
    recipe: recipe.name,
    generated_at: new Date().toISOString(),
    conversion_score: recipe.conversion_score_current,
    sections,
    missing: recipe.missing_for_score_5 || [],
  };
}

function generatePrompt(recipe) {
  const structure = generatePageStructure(recipe);
  return `
# AI Page Generator Output
Recipe: ${recipe.name}
Target: Next.js + TypeScript + Tailwind CSS (rustic amber theme)
Current conversion score: ${recipe.conversion_score_current}/5
Target: ${recipe.conversion_score_target}/5

## Section Order (all CF patterns applied):
${structure.sections.map(s => `${s.order}. ${s.section} [${s.cf_pattern}] — ${s.status}`).join("\n")}

## Missing for full score:
${structure.missing.map(m => `- ${m}`).join("\n")}

## Reference: app/page.tsx is the complete implementation.
## All patterns in patterns/*.json are the authoritative specs.

Paste this into the Website Code Generator agent (agents/02_Website_Code_Generator.md)
to generate or update the funnel page code.
`;
}

const recipeName = process.argv[2] || "product-funnel";
try {
  const recipe = loadRecipe(recipeName);
  const prompt = generatePrompt(recipe);
  console.log(prompt);

  // Also output JSON structure for programmatic use
  const structure = generatePageStructure(recipe);
  const outFile = path.join(__dirname, `${recipeName}-structure.json`);
  fs.writeFileSync(outFile, JSON.stringify(structure, null, 2));
  console.log(`\n✅ Structure saved to: automation/ai_page_generator/${recipeName}-structure.json`);
} catch (err) {
  console.error(`Error: ${err.message}`);
}
