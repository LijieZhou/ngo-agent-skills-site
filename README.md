# NGO Agent Skills — Site

Companion showcase site for [`ngo-agent-skills`](https://github.com/LijieZhou/ngo-agent-skills), built as a static Next.js export from that repo's `registry.json`. Phase 1 only — a single-repo showcase, not yet a multi-org directory. See [`docs/WEBSITE_PLAN.md`](https://github.com/LijieZhou/ngo-agent-skills/blob/main/docs/WEBSITE_PLAN.md) in the skill repo for the full phased plan.

## Pages

- **Home** (`/`) — every skill, its topic(s), and evidence tier
- **Topics** (`/topics`, `/topics/[topic]`) — skills grouped by domain
- **Official** (`/official`) — skills maintained by this project's core team (see the page itself for what "official" does and doesn't mean right now)
- **Audits** (`/audits`) — evidence tier, source count, and last-reviewed staleness check per skill — not a security/malware scan, since these are markdown instructions, not executable packages
- **Docs** (`/docs`) — links out to the actual files in the skill repo (README, CONTRIBUTING, EVIDENCE, EXCLUSIONS) rather than duplicating their content

## Data source

`data/registry.json` is a **copy** of the skill repo's generated `registry.json`, not a live fetch — this site has no backend. Re-sync it whenever the skill repo's registry changes:

```bash
npm run sync-data   # copies ../ngo-agent-skills/registry.json into data/, if both repos are cloned as siblings
```

If the two repos aren't siblings on disk, just copy the file manually, or fetch it from GitHub:

```bash
curl -o data/registry.json https://raw.githubusercontent.com/LijieZhou/ngo-agent-skills/main/registry.json
```

Commit the updated `data/registry.json` and push — the GitHub Pages deploy workflow rebuilds automatically on every push to `main`.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build (static export)

```bash
npm run build    # outputs to ./out
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. Enable Pages once, in this repo's Settings → Pages → Source → "GitHub Actions" (a one-time manual step — Actions can't turn this on for you).

The workflow sets `NEXT_PUBLIC_BASE_PATH=/ngo-agent-skills-site` to match GitHub Pages' `https://<user>.github.io/<repo>/` URL structure. If you deploy to a custom domain or Vercel instead, remove that env var (root-relative paths) and adjust `next.config.mjs`'s `basePath` accordingly.

## Design notes

- Static export only — no database, no server. The whole site rebuilds from one JSON file.
- Kept in a separate repo from `ngo-agent-skills` deliberately: the skill library's design principle is "no dependencies, no build step" (that's what makes it installable as a Claude plugin or via `npx skills` with zero setup). A Next.js site has a real build step and `node_modules` — mixing it into the skill repo would contradict that.
- No install-count leaderboard: there's no telemetry backing one yet, and faking a ranking with two skills would mislead more than inform.
