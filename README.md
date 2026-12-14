# Keenu Capital website

The marketing page for Keenu Capital (financing by BZ Finance Limited). Astro, built to static
files and served from S3 behind CloudFront.

```sh
nvm use            # Node 24
npm ci
npm run dev        # http://localhost:4321
npm run build      # type-checks, then writes dist/
npm run preview
```

## Where things live

- `src/pages/index.astro`: the page, assembled from `src/components/`.
- `src/data/company.ts`: the lender's regulated details (licence, address, board, complaints). Edit them here only.
- `src/data/content.ts`: feature tiles, steps and reasons.
- `src/styles/site.css`: the approved design's CSS, unchanged.
- `src/scripts/`: the fluted glass, the WebGL orb, reveal-on-scroll, the About panel and the complaints dialog.

## Before launch

The domain is not decided yet. When it is, change it in two places and in `public/robots.txt`:
`site` in `astro.config.mjs` and `SITE.url` in `src/config/site.ts`.
