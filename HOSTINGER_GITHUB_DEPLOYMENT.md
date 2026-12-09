# Hostinger GitHub Deployment Guide — Mizaan Group

**Repository:** https://github.com/bilalkazii/mizaan-group  
**Branch:** `main`  
**Deployment model:** Hostinger Node.js web app, built from the private GitHub repository  
**Application:** Next.js 16.4.6 (App Router), React 19, Tailwind CSS 4  
**Baseline commit:** `5d15626887a67cc73c0a4bef132fbe8c07baf6e2` (`5d15626`)  
**Last verified:** December 2026

This guide covers deployment from GitHub only. Do not use the static `public_html` deployment flow for this application.

---

## 1. Production configuration audit

| Item | Current configuration |
| --- | --- |
| Framework | Next.js `16.4.6` |
| React | `19.3.0` |
| Rendering mode | Next.js server mode |
| Production build | `next build --webpack` |
| Next config | `next.config.mjs` |
| CSS pipeline | Tailwind CSS v4 via `@tailwindcss/postcss` (`postcss.config.mjs`) |
| Package manager | npm with committed `package-lock.json` |
| Node requirement | `>=20.9.0` |
| Recommended Hostinger Node | **22.x LTS** |
| Output directory | `.next` |
| Static export | Not used |
| Remote | `origin` → `https://github.com/bilalkazii/mizaan-group.git` |

### `next.config.mjs`

```js
/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
```

The config exports a plain object. This matters for Hostinger, which wraps the config to add `output: "standalone"`.

### `postcss.config.mjs`

Tailwind CSS v4 is compiled by the official PostCSS plugin:

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

`@tailwindcss/postcss` must be installed as a devDependency and must match the installed `tailwindcss` version (`4.3.3`). The PostCSS pipeline runs under both the webpack and Turbopack builds, so it is the single source of truth for CSS compilation.

### Why webpack and how Tailwind compiles

`package.json` uses:

```json
"build": "next build --webpack"
```

Hostinger therefore runs a webpack production build rather than Turbopack. Under webpack, `turbopack.rules` CSS loaders are **not** applied. Tailwind is therefore integrated through PostCSS (`@tailwindcss/postcss`), which webpack does run.

A webpack build is only production-ready when the Tailwind PostCSS plugin is present. Without it, Next.js merely inlines Tailwind's raw source files: the `@layer utilities{@tailwind utilities}` directive is left unprocessed, the full default theme is emitted, and no utility classes are generated. The site then renders unstyled.

---

## 2. Compatibility verification

### Next.js 16 webpack build

Verified successfully:

- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm run build` → `next build --webpack`
- **27 routes generated**
- Tailwind utilities compiled by `@tailwindcss/postcss`: `.flex`, `.grid`, `.text-gold` and `.bg-ink` present, with no unprocessed `@tailwind utilities` directive

### Hostinger standalone output

Hostinger automatically applies `output: "standalone"` to Next.js projects before building. This was verified with the current webpack configuration:

- `.next/standalone/server.js` generated
- Standalone server started successfully
- **22/22 public URLs returned HTTP 200**
- Production CSS compiled with Tailwind utilities (utility classes present; responsive and layout utilities generated)

### Node.js 22

Verified with **Node v22.23.5**:

- Webpack production build succeeded
- All 27 routes generated
- Standalone server generated and started
- All eight business pages, legal pages and metadata routes returned HTTP 200

Hostinger supports Node 18, 20, 22 and 24. Use **Node 22 LTS** for this project. Node 18 is not compatible with the project's engine requirement.

---

## 3. Production environment variables

The application currently requires only one public environment variable.

| Variable | Required | Example | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `https://mizaangroup.com` | Canonical URL, Open Graph metadata and sitemap base URL |
| `NODE_ENV` | Automatic | `production` | Set by the Next.js production build |
| `PORT` | Automatic | Provided by Hostinger | Do not hardcode a port |

The code falls back to `https://mizaangroup.com` when `NEXT_PUBLIC_SITE_URL` is not set. Set the real production domain in Hostinger before the first deployment.

**Security notes:**

- No API keys, secrets or credentials are currently required.
- `.env*` files are ignored by Git and must not be committed.
- `NEXT_PUBLIC_*` values are exposed to the browser. Never place secrets in a `NEXT_PUBLIC_*` variable.
- Future server-side secrets must be added through Hostinger’s environment variable settings, not committed to the repository.

---

## 4. Hostinger setup from GitHub

### Prerequisites

- A Hostinger plan with **Node.js web apps** hosting enabled.
- Access to hPanel for the domain.
- The GitHub repository is private: `bilalkazii/mizaan-group`.

### Create the Node.js application

1. Log in to **Hostinger hPanel**.
2. Open **Websites**.
3. Click **Add Website**.
4. Choose **Node.js Apps**.
5. Select **Import Git Repository**.
6. Connect GitHub if prompted.
7. Select `bilalkazii/mizaan-group`.
8. Select branch **`main`**.
9. Review the auto-detected framework and apply the settings below.

### Build settings

| Hostinger field | Value |
| --- | --- |
| Application type | **Next.js** |
| Root directory | `/` or empty |
| Branch | **main** |
| Node.js version | **22.x LTS** |
| Package manager | **npm** |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `.next` |
| Entry file | Leave blank |

Hostinger starts the generated standalone Next.js server automatically. If your hPanel version explicitly requires a start command, use:

```bash
npm run start -- -p $PORT
```

Do not hardcode port `3000`, and do not set a custom entry file.

### Environment variables

In the deployment configuration, add:

```text
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
```

Use the final live domain, for example:

```text
NEXT_PUBLIC_SITE_URL=https://mizaangroup.com
```

Save the environment variable before the first build.

### First deployment

1. Click **Deploy**.
2. Open the live build log.
3. Confirm the log shows:
   - `next build --webpack`
   - generation of 27 routes
   - successful build completion
   - no `package.json not found` error
   - no Next.js config loading error
4. Wait for the deployment to become active.

---

## 5. Local production commands

Run from the repository root:

```bash
cd "C:\Users\USER\Documents\mizaan group"

npm ci
npm run lint
npm run typecheck
npm run build
npm run start
```

### Build and start

```bash
# Reproducible dependency install
npm ci

# Production build (webpack)
npm run build

# Local production server
npm run start
```

The standard build writes to `.next`.

### Hostinger-style standalone verification

Hostinger adds standalone output automatically. To reproduce it locally without changing the committed config:

1. Temporarily add `output: "standalone"` to `next.config.mjs`.
2. Build and verify.
3. Revert the temporary edit before committing.

```bash
npm run build
node .next/standalone/server.js
```

The standalone server should expose:

```text
.next/standalone/server.js
```

Do not commit a standalone-specific config change unless the deployment strategy changes.

### Node 22 verification

```bash
npx --yes -p node@22 node --version
npx --yes -p node@22 node node_modules/next/dist/bin/next build --webpack
```

---

## 6. Post-deployment verification

Check these URLs after every deployment:

- `/`
- `/businesses`
- `/businesses/zara-constructions`
- `/businesses/vertex-engineering`
- `/businesses/care-it`
- `/businesses/mizaan-english-school`
- `/businesses/mizaan-tech`
- `/businesses/iv-kazi-collection`
- `/businesses/dulhania-collection`
- `/businesses/latur-plaza-silver-tower`
- `/about`
- `/leadership`
- `/impact`
- `/news`
- `/careers`
- `/contact`
- `/privacy`
- `/terms`
- `/robots.txt`
- `/sitemap.xml`
- `/manifest.webmanifest`
- `/icon.svg`
- `/opengraph-image`

Also verify:

- HTTPS is active.
- Images load from the Next.js image optimizer.
- The 404 page is branded.
- Page titles and Open Graph metadata resolve.
- No horizontal overflow on mobile.

---

## 7. Future commit deployment workflow

Hostinger can rebuild automatically when commits are pushed to the connected branch, or you can trigger a manual deployment in hPanel. Use this flow:

```bash
git switch main
git pull --ff-only origin main
git switch -c feature/short-description
```

Make changes, then verify locally:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
```

Review and commit only intended files:

```bash
git status
git diff
git add path/to/changed-file
git commit -m "feat: concise description"
git push -u origin feature/short-description
```

Open a pull request into `main`, review the diff and build checks, then merge.

After merge:

1. Hostinger rebuilds the `main` branch automatically, or click **Deploy** in hPanel.
2. Watch the build log for 27 routes and a successful standalone build.
3. Run the post-deployment verification checklist.
4. Confirm the live commit matches the merged commit.

### Safe deployment rules

- Never commit `.env` files, credentials or API keys.
- Never commit `node_modules`, `.next`, build artifacts or deployment ZIPs.
- Keep `package-lock.json` synchronized when dependencies change.
- Do not use `git push --force`.
- Do not delete or rewrite the `main` branch.
- Do not edit Hostinger-generated config files in the repository.
- For urgent production fixes, use a short-lived branch and a pull request when possible.

---

## 8. Rollback instructions

### Fastest rollback — Hostinger deployment history

1. Open hPanel for the website.
2. Go to **Deployments**.
3. Locate the last known-good deployment.
4. Choose **Redeploy** or **Rollback**.
5. Wait for the deployment to become active.
6. Run the post-deployment verification checklist.

This does not change Git history and is the preferred first response.

### Git rollback — create a safe revert commit

Use this when the bad change must be reversed in the repository:

```bash
git switch main
git pull --ff-only origin main
git log --oneline -10
git revert <bad-commit-sha>
git push origin main
```

`git revert` creates a new commit that reverses the bad change. It does not rewrite history and does not require force pushing.

For multiple commits, revert the range:

```bash
git revert --no-commit <oldest-bad-sha>^..<newest-bad-sha>
git commit -m "revert: roll back production changes"
git push origin main
```

After the revert is pushed, wait for Hostinger to rebuild, then run the verification checklist.

### Emergency production rollback

If the site is down and a rebuild is slow:

1. Revert to the last known-good deployment in Hostinger’s deployment history.
2. Confirm the homepage and `/businesses` load.
3. Then prepare the Git revert for the permanent fix.

### Rollback restrictions

- Do not force push.
- Do not `git reset --hard` on `main` and push the result.
- Do not delete `main`.
- Do not rewrite published commit history.

---

## 9. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `package.json file not found` | Root directory points at a folder above/below the app, or a nested ZIP was used | Set root directory to `/` or the repository root. GitHub deployment must read `package.json` at the repository root. |
| Next config loading error | Duplicate or generated config file present | Keep only `next.config.mjs`. Delete generated `*.next.config.ts` files from the Hostinger app root and redeploy. |
| Build uses wrong runtime | Node 18 selected | Set Node.js version to **22.x LTS**. |
| CSS is missing or unstyled | Tailwind PostCSS plugin not running (missing `postcss.config.mjs` or `@tailwindcss/postcss`), so `@tailwind utilities` is left unprocessed and no utility classes are generated | Run `npm ci`; confirm `postcss.config.mjs` registers `@tailwindcss/postcss` and that `@tailwindcss/postcss` is installed at the same version as `tailwindcss`; confirm the built CSS contains `.flex{` and no literal `@tailwind utilities`. |
| `next-env.d.ts` missing locally | Generated file was cleaned | Run `npm run typecheck` or `npm run build`; Next regenerates it. |
| Standalone server missing | Config exports a function or Next version is too old | Keep `next.config.mjs` exporting an object. Hostinger adds `output: "standalone"` automatically. |
| App crashes after a green build | Port or environment mismatch | Use `$PORT` if a start command is required; verify `NEXT_PUBLIC_SITE_URL` in hPanel. |
| Images return 404 | Static deployment used instead of Node.js | Deploy as a Next.js Node.js app, not to `public_html` or static hosting. |
| Old content after deploy | Hostinger or CDN cache | Redeploy the latest commit and purge Hostinger cache if available. |

---

## 10. Current verified baseline

- Repository: `bilalkazii/mizaan-group` (private)
- Branch: `main`
- Commit: `5d15626887a67cc73c0a4bef132fbe8c07baf6e2`
- Build command: `next build --webpack`
- CSS pipeline: Tailwind CSS v4 via `@tailwindcss/postcss`
- Node verification: **v22.23.5**
- Routes: **27**
- Standalone output: verified
- Public route smoke test: **22/22 HTTP 200**
- Production CSS: compiled utilities verified (`.flex`, `.grid`, `.text-gold`, `.bg-ink`; no unprocessed `@tailwind utilities`)
- Tracked files: **99**
- Secrets or environment files committed: **none**

No Phase 2 work is covered by this guide.
