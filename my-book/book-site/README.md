# Book Site (Docusaurus)

This folder contains the Docusaurus project for "Physical AI — Humanoid Robotics". The site is structured as a book with foundational chapters on sensors, actuators, control, and software architecture, plus a focus on safety and case studies.

Local usage instructions:

```powershell
cd book-site
npm ci
npm run start    # Runs dev server at http://localhost:3000
npm run build
npm run serve    # Serves the build for local verification
```

- Edit `book-site/scripts/generate-from-specify.js` to attach your Gemini or Claude CLI call and parse results. The script currently copies `.specify` templates into `book-site/docs`.
A note about AI-assisted generation:
 - Create outlines and prompts in `.specify/templates/` — these are used as structured prompts for AI expansion.
 - The `generate-from-specify.js` script copies these outline files into `book-site/docs`. To use AI generators, add CLI calls to `ai-generate.ps1`/`ai-generate.sh`.
- Edit `book-site/scripts/generate-from-specify.js` to attach your Gemini or Claude CLI call and parse results. The script currently copies `.specify` templates into `book-site/docs`.
- For Gemini, you might call `gemcli --prompt '...'` and write output to a docs file.

Deployment to GitHub Pages:
- Replace `<your-github-username>` and `<your-repo-name>` in `docusaurus.config.js`.
- Push to the `main` branch. The GitHub Action workflow will build and deploy the site automatically to `gh-pages` branch.
