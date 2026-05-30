# Domain Driven Frontend

[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-5c73e7?logo=vitepress&logoColor=white)](https://vitepress.dev/)
![Docs](https://img.shields.io/badge/docs-architecture%20standard-c7463d)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20RU-c7463d)
![Site](https://img.shields.io/badge/site-static-c7463d)
![License](https://img.shields.io/badge/license-not%20specified-lightgrey)

![Domain Driven Frontend cover](docs/public/thumbnail.png)

Documentation repository for the **Domain Driven Frontend** architecture standard.

This project describes a domain-oriented approach to frontend architecture for enterprise applications. It focuses on domain isolation, explicit dependency rules, predictable project structure, testable business logic outside UI where possible, and a codebase that can scale from isolated slices to larger modules and micro-frontend boundaries.

The documentation is built with VitePress and published as a bilingual site:
- `/` shared landing page
- `/en/` English documentation
- `/ru/` Russian documentation

## What This Repository Contains

- architecture principles and decision rationale
- project structure conventions
- layers and slices rules
- API and CRUD naming guidance
- testing guidance
- slice structure examples
- notes on scaling toward micro-frontends

## Who This Is For

- frontend architects defining project standards
- tech leads aligning teams around one structure
- senior frontend engineers designing large application boundaries
- teams moving from feature-folder sprawl to domain-oriented architecture

## Tech Stack

- [VitePress](https://vitepress.dev/)
- static deployment to any standard hosting platform

## Run Locally

```bash
npm install
npm run dev
```

The local dev server starts VitePress for the `docs/` directory.

## Build

```bash
npm run build
npm run preview
```

The production build is generated in `docs/.vitepress/dist`.

## Deployment

The site is a static build and can be hosted on:

- Nginx
- GitHub Pages
- GitLab Pages
- Netlify
- Vercel
- S3-compatible storage

## Repository Structure

```text
docs/
  .vitepress/
  public/
  index.md
  en/
  ru/
deploy/
  nginx.conf
```

## Language Structure

- `/` is the shared landing page
- `/en/` is the primary English documentation entry
- `/ru/` is the Russian documentation entry
- the site uses the built-in VitePress language switcher

## Author

Askold Astakhov  
astakhovaskold@gmail.com  
https://aastakhov.com

## Contributing

If this repository becomes collaborative, add contribution rules here for:

- documentation style
- language synchronization between `en` and `ru`
- review process for architecture changes

## License

No license file is currently defined in this repository.
