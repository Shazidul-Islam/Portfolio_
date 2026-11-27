# Shazidul Islam Dipon — Portfolio

A single-page developer portfolio built with Next.js (App Router, TypeScript strict),
Tailwind CSS, Framer Motion and lucide-react. It exports to plain static files, so it
runs on GitHub Pages, Vercel, or any static host.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export in out/
npm run lint
npm run typecheck
npm run format
```

To preview the exported files exactly as they will be deployed:

```bash
npx serve out
```

## Where to edit content

| What                                              | File                        |
| ------------------------------------------------- | --------------------------- |
| Name, tagline, bio, email, socials, CV/photo path | `data/site.ts`              |
| Projects (cards + detail pages)                   | `data/projects.ts`          |
| Skills                                            | `data/skills.ts`            |
| Experience / activities                           | `data/experience.ts`        |
| Education                                         | `data/education.ts`         |
| Colors, fonts, base styles                        | `app/globals.css`           |
| CV file                                           | `public/CV.pdf`             |
| Profile photo                                     | `public/images/profile.jpg` |

Every personal value is in the data files — components contain no personal copy.

### Add a project

Copy an object in `data/projects.ts`. Set `status: "shipped"` to get a card and a
`/projects/<slug>` page, or `"coming-soon"` for a non-clickable placeholder. Add
`links.demo` only when a live demo actually exists. Project cards use generated
typographic artwork, not fake screenshots.

### Add your photo

1. Put the file at `public/images/profile.jpg`.
2. Set `profileImage: "/images/profile.jpg"` in `data/site.ts`.

While it is empty, the About section shows the `SD` initials card.

### Change the accent color

Edit `--accent` and `--accent-ink` in `app/globals.css`. There is one set for dark
(`:root`) and one for light (`.light`). Everything else derives from those tokens.

## Deploy to Vercel

1. Push the repo to GitHub.
2. In Vercel, **Add New → Project** and import the repo. Next.js is detected automatically.
3. Leave `NEXT_PUBLIC_BASE_PATH` unset — Vercel serves the site at the domain root.
4. Update `site.url` in `data/site.ts` to the Vercel URL, then redeploy (it is used for
   canonical links, Open Graph and the sitemap).

## Deploy to GitHub Pages

The included workflow (`.github/workflows/deploy.yml`) builds with
`NEXT_PUBLIC_BASE_PATH=/<repository-name>` and publishes `out/`.

1. Push the repo to GitHub. If it is named `portfolio`, the site will live at
   `https://<user>.github.io/portfolio/`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run the workflow manually). The action installs, lints, builds and
   deploys.
4. Make sure `site.url` in `data/site.ts` matches
   `https://<user>.github.io/portfolio`.
5. `public/.nojekyll` is already included, so Next.js `_next` assets are served.

Notes:

- `NEXT_PUBLIC_BASE_PATH` is a **build-time** value. Changing it requires a rebuild.
- For a user site repo (`<user>.github.io`), set `NEXT_PUBLIC_BASE_PATH: ""` in the
  workflow, because that site is served from the domain root.
- With a custom domain, also clear the base path and update `site.url`.
- All public assets (`/CV.pdf`, images) go through `lib/asset.ts`, so they respect the
  base path automatically.

## Remaining TODOs

- [ ] Add `public/CV.pdf` (the Download CV button already points to it).
- [ ] Add a professional photo and set `profileImage` in `data/site.ts`.
- [ ] Rewrite the tagline.
- [ ] Rewrite the bio.
- [ ] Replace the Discord bot profile link with the exact repository URL.
- [ ] Replace the "coming soon" project with the next real project.
- [ ] Update `site.url` if you deploy somewhere other than the current GitHub Pages URL.
- [ ] Optionally rewrite `contactIntro`.

Phone number and home address are intentionally not included anywhere.
