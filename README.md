# Rabisco Radical — Remodelações & Construção

Next.js (App Router) marketing site for Rabisco Radical, featuring service
showcases, a renovated-homes listing, and contact forms.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Useful scripts:

- `npm run dev` — start the dev server
- `npm run build` — produce the static site in `out/`
- `npm run typecheck` — run the TypeScript compiler

## Deployment — GitHub Pages

The site is a **static export** (`output: "export"` in `next.config.ts`), which
generates an `out/` folder of plain HTML/CSS/JS.

Deployment is automated via GitHub Actions (`.github/workflows/deploy.yml`):
every push to `master` builds the site and publishes it to GitHub Pages.

One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source:** select **GitHub Actions**.
2. **Settings → Pages → Custom domain:** enter your domain and configure the DNS
   records shown by GitHub. Because the site is served from the domain root, all
   asset paths (`/logo.png`, images, etc.) work unchanged.

> Note: this project uses a custom-domain (root) setup. If you ever switch to the
> default `username.github.io/rabiscoSite/` subpath, you'll need to add a
> `basePath` in `next.config.ts` and adjust absolute asset paths accordingly.
