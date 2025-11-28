# Contributing to the Book

Guidelines for adding or generating new chapters:

1. Create the file in `book-site/docs/` — the title should be in a frontmatter header.
2. Update `sidebars.js` to include the new doc in the correct category, or let `generate-from-specify.js` do it for you.
3. Run `npm run build` locally to verify that the build succeeds.
4. Commit and push to `main`. The `deploy.yml` workflow will publish the site.

If you're using AI to generate content:
- Add the template to `.specify/templates/` and run `npm run generate:ai` after installing CLI tools and setting environment variables for the AI service.
- Edit the generated file as needed — the AI output is a starting point, always review the content for accuracy and clarity.
