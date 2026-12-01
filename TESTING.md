# First-release checks

Checks performed while assembling this source package:

- JavaScript syntax checked with `node --check`.
- Curriculum data loaded in Node.js: 22 modules, 6 lessons, 14 external learning resources.
- Every lesson ID referenced by a module resolves to an existing lesson.
- HTML entry file parsed successfully.
- Local HTTP server returned HTTP 200 for the site entry point.
- Static assets and GitHub Pages workflow files are present.

The embedded browser preview runner in this environment blocked local browser navigation, so full interactive click-through testing could not be completed here. Please run the site locally and verify the interactions in your browser before publishing. The website itself uses no external runtime dependencies.
