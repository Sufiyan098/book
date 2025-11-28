const fs = require('fs');
const path = require('path');

// This script reads markdown templates from `.specify/templates/` and copies them
// to the Docusaurus `docs/` folder. It also adds a frontmatter header if missing.

const SPECIFY_TEMPLATE_DIR = path.resolve(__dirname, '..', '..', '.specify', 'templates');
const DOCS_DIR = path.resolve(__dirname, '..', 'docs');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

ensureDir(DOCS_DIR);

function addFrontMatterIfMissing(content, title) {
  if (content.trim().startsWith('---')) return content; // already has frontmatter
  return `---\ntitle: "${title}"\n---\n\n${content}`;
}

try {
  const files = fs.readdirSync(SPECIFY_TEMPLATE_DIR).filter(f => f.endsWith('.md'));
  files.forEach((file, idx) => {
    const text = fs.readFileSync(path.join(SPECIFY_TEMPLATE_DIR, file), { encoding: 'utf8' });
    const title = (file.replace(/[-_0-9]+/g, ' ').replace(/\.md$/, '') || `Chapter ${idx+1}`).trim();
    const outText = addFrontMatterIfMissing(text, title);
    const outFilename = `spec-${idx + 1}-${file}`;
    fs.writeFileSync(path.join(DOCS_DIR, outFilename), outText);
    console.log('Generated', outFilename);
  });
  console.log('Done: generated docs from .specify templates.');
} catch (err) {
  console.error('Error generating docs from .specify:', err.message);
  process.exit(1);
}

/*
  Notes: You can extend this script to call out to Gemini/Claude CLI to expand
  each template into fully drafted markdown. Example (pseudocode):

  1) Use child_process to call `gemini` or `claude` CLI, pass a prompt with the template text
  2) Receive the generated output and write it to the docs folder

  Example CLI command (shell):
  gemini generate --prompt "Expand this outline into a full chapter..." --output file.md
  OR
  claude generate --prompt "..."

  This script is intentionally minimal — it provides a safe, non-destructive way
  to produce a first draft from your `.specify` content.
*/
