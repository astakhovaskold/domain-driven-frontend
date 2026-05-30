# Domain Driven Frontend Docs

VitePress documentation project for the Domain Driven Frontend architecture standard.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

The static build is generated in `docs/.vitepress/dist`.
Use it with any static hosting: Nginx, GitHub Pages, GitLab Pages, Netlify, Vercel, S3-compatible storage.

## Structure

```plain text
docs/
  .vitepress/config.mts
  index.md
  ru/
  en/
```

`/` is the shared landing page.
Localized home pages are available on `/en/` and `/ru/` with the built-in VitePress language switcher.
