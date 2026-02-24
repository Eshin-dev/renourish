## Renourish Website

Static Next.js site for the Renourish naturopathic nutrition practice. The app uses the App Router with Tailwind v4 and is deployed as a static export to GitHub Pages (project slug `/renourish`).

## Development

- `npm run dev` – start the local dev server.
- `npm run lint` – run ESLint across the project.
- `npm run build` – create a static export inside `out/`. To simulate the GitHub Pages environment locally, run `GITHUB_PAGES=true npm run build` so the `/renourish` base path is applied.

## Deployment

- Deployments run automatically when commits land on `main` via `.github/workflows/deploy.yml`.
- The workflow installs dependencies, lints, builds with `GITHUB_PAGES=true`, uploads the `out/` directory, and publishes it with `actions/deploy-pages`.
- GitHub Pages should be configured to "GitHub Actions" in the repository settings. The site will be available at `https://<org>.github.io/renourish/` until a custom domain is attached.
- If/when a custom domain is configured (no `/renourish` slug), disable the `GITHUB_PAGES` env or set it to `false` so the base path/asset prefix are removed before building.

## Notes

- Static export is enabled via `output: "export"`; Next.js server features (Route Handlers, Middleware, etc.) are intentionally unused.
- `next/image` runs in `unoptimized` mode so that images work without the Next.js image optimizer during static hosting.
