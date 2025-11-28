# Hackathon Guide — Generate your book quickly

Quick checklist to produce a book using Spec-Kit Plus + Docusaurus + AI (Gemini/Claude):

1. Configure Docusaurus `url`, `baseUrl`, and GitHub values. You can either edit `book-site/docusaurus.config.js` directly or set environment variables before running commands:
   - `DOCUSAURUS_URL` (e.g., https://youruser.github.io)
   - `DOCUSAURUS_BASE_URL` (e.g., /your-repo/)
   - `GITHUB_ORG` and `GITHUB_REPO` (for metadata)

   Example (PowerShell):
   ```powershell
   $env:DOCUSAURUS_URL = 'https://youruser.github.io'
   $env:DOCUSAURUS_BASE_URL = '/your-repo/'
   $env:GITHUB_ORG = 'youruser'
   $env:GITHUB_REPO = 'your-repo'
   ```

2. Create or update `.specify/templates` content - these are small outlines and templates for chapters.

3. Generate docs from templates (safe fallback):

```powershell
cd book-site
npm ci
npm run generate:specify
```

4. Optionally generate AI-expanded chapters using Gemini or Claude (example prompt):


Prompt template for Gemini/Claude (adapt for robotics):

> Expand this book chapter outline into a full, readable chapter for a book about Physical AI & Humanoid Robotics. Include real-world examples, short code snippets, diagrams (described in text), and best practices for systems that operate in the physical world. Keep the tone friendly, accessible, and practical for readers.

Use `book-site/scripts/ai-generate.ps1` or `book-site/scripts/ai-generate.sh` to hook into actual CLI commands:

```powershell
cd book-site
npm run generate:ai
```

5. Preview locally and iterate:

```powershell
npm run start
```

6. Push to GitHub and let the GitHub Actions workflow deploy the site to GitHub Pages.

7. Example layout to populate `.specify/templates/` for this book (Physical AI):
   - `chapter-01-basics.md`
   - `chapter-02-sensors.md`
   - `chapter-03-actuators.md`
   - `chapter-04-locomotion.md`
   - `chapter-05-control-planning.md`
   - `chapter-06-architecture.md`
   - `chapter-07-safety-ethics.md`
   - `chapter-08-case-studies.md`

Use the included templates and the `chapter-prompt.prompt.md` to expand these into full chapters.

Notes:
- The `generate-from-specify.js` script is intentionally minimal — replace the AI CLI footsteps with your own account/CLI commands (Gemini, Claude, etc.) to expand templates into more detailed chapters.
- If you need to keep drafts private, avoid generating full content on branches that will publish until you are confident.
