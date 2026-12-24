# Sarah & The Sax Development Rules

This repository contains the **Sarah & The Sax** static promotional website (`groomjohn/sats`), hosted via **GitHub Pages** at `https://groomjohn.github.io/sats/`:

- **Site Files**: `index.html`, `styles.css`, `script.js`, `favicon.ico`
- **Media Assets**: `images/`

## Session Git Sync (Multi-Machine Workflow)

Keep local copies synced with `origin/main`:

1. **At the Start of Each Session**:
   - Check `git status` and run `git pull --ff-only` before making changes so the local workspace has the latest commits from `origin/main`.
   - If the working tree has unexpected uncommitted changes or `git pull --ff-only` fails, stop and ask the user before modifying files.
2. **At the End of Each Session (When Changes Were Made)**:
   - After verifying changes locally, stage (`git add`), commit with a clear message, and `git push` to `origin/main` so GitHub Pages publishes the updates.

## GitHub Plugin Workflow

Use the installed Antigravity **GitHub plugin** (`github` skill / plugin `gh` launcher) for all GitHub operations on `groomjohn/sats`:

- **Use the plugin launcher directly**: Invoke the plugin's `gh` script directly (never bare system `gh`, never `gh auth login`, and never `gh auth setup-git`).
- **Keep `git` and `gh` separate**: Plain `git` commands (`git pull`, `git push`) use local git credentials — run them as their own commands, never chained on the same command line as `gh`.
- **Pages & Deploy Verification**: After pushing to `origin/main`, use the plugin to inspect GitHub Pages build/deploy runs (e.g. `gh run list -R groomjohn/sats --limit 5`).
- **PRs, Issues & Releases**: Use the plugin for reading PRs, issues, releases, and API queries. Only run mutating GitHub writes (creating/merging PRs, issues, comments, releases, or rerunning workflows) when explicitly requested.

## Required Workflow for Updates

- Verify desktop and mobile layouts, navigation links, and image/lightbox assets locally before pushing.
- Keep `.DS_Store` and other local OS artifacts ignored in `.gitignore`.
