# czhi-heng.github.io

Personal portfolio of Zhi Heng Cheung, software engineer in Singapore. Live at **https://czhi-heng.github.io/**.

A static Next.js site, exported to plain HTML and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Stack

- Next.js 16 (App Router, `output: "export"`), React 19, TypeScript (strict)
- Tailwind CSS v4 with colour tokens (light and dark) in [`app/globals.css`](app/globals.css)
- No server, API routes or runtime secrets, so the whole site is static files in `out/`

## Where things are

| Path | What |
| --- | --- |
| [`data/`](data) | All content, typed: profile, projects, experience, education, skills, certifications |
| [`components/`](components) | One component per section. Client components: `ProjectList` (category filter) and `SectionNav` (menu that marks the section in view) |
| [`data/nav.ts`](data/nav.ts) | The sections listed in the menu |
| [`app/og.png/route.tsx`](app/og.png/route.tsx) | Open Graph image, rendered once at build time |
| [`app/sitemap.ts`](app/sitemap.ts), [`app/robots.ts`](app/robots.ts) | `sitemap.xml` and `robots.txt` |
| [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | Lint → build → `upload-pages-artifact` → `deploy-pages` |

To edit content, change a file in `data/` only. Text like `[METRIC?]` is a placeholder, and the page highlights it in yellow.

## Run locally

```bash
npm ci
npm run dev                         # http://localhost:3000
npm run build && npx serve out      # the exact files GitHub Pages will serve
```

## Deploy

Push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
