# Physical AI — Humanoid Robotics (Book)

This repository contains a Docusaurus site for the book "Physical AI — Humanoid Robotics" built using `Spec-Kit Plus` and optional AI helpers (Gemini/Claude) to help you rapidly expand outlines into full chapters.

Folder layout:
- `book-site/` — the Docusaurus site files
- `.specify/templates/` — Spec-Kit Plus templates for chapters and tasks
- `.github/workflows/deploy.yml` — CI workflow to build and deploy to GitHub Pages

Quick start (local):

```powershell
cd book-site
npm ci
npm run start
```

Generate docs from `.specify` templates (safe):

```powershell
cd book-site
npm run generate:specify
```

Use an AI CLI to expand content (Gemini or Claude): update `book-site/scripts/ai-generate.ps1`/`ai-generate.sh` with your CLI commands.

Deployment: the GitHub Actions workflow `deploy.yml` builds and deploys the `book-site/build` folder to the `gh-pages` branch when pushed to `main`.

If you don't yet have a GitHub repo, create one and push:

```powershell
git init
git add .
git commit -m "Initial book site scaffold"
git remote add origin https://github.com/<your-github-username>/<your-repo-name>.git
git branch -M main
git push -u origin main
```

Replace `<your-github-username>` and `<your-repo-name>` with your values.

- Edit `book-site/docusaurus.config.js` and replace `<your-github-username>` and `<your-repo-name>` with your actual info.
- If your repo uses a custom domain, set `cname` in the workflow and `docusaurus.config.js`.
Notes:
- Replace placeholder values in `book-site/docusaurus.config.js` with your GitHub username and repo name or set environment variables as described earlier.
- If your repo uses a custom domain, set `cname` in the workflow and `docusaurus.config.js`.
- Edit `book-site/docusaurus.config.js` and replace `<your-github-username>` and `<your-repo-name>` with your actual info.
- If your repo uses a custom domain, set `cname` in the workflow and `docusaurus.config.js`.
