# orlovmyk.github.io

Personal site of Mykyta Orlov: a static Vite + TypeScript page with a green phosphor vector-wireframe look.

All text and links live in `src/content.ts`.

## Development

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build into dist/
npm run preview  # preview the production build
```

## Deploy

Pushes to `main` are built and published by `.github/workflows/deploy-pages.yml`.
Enable it once under Settings → Pages → Source: GitHub Actions.
