# Adhera website

React + TypeScript + Vite site for Adhera Carousel, a smart medication dispenser prototype.

## Run locally

Install Node.js 20.19+ (or 22.12+), then in this folder run:

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite. The address only works while `npm run dev` is running. To check a production build, run `npm run build`.

Homepage copy is in `src/content.ts`. Keep it within the claims rules in the MedCarousel M2 SPEC §16.6 (describe what the device does; no outcome, clinical or regulatory claims).

The 3D model in `public/models/adhera-carousel.glb` is generated from the M2 CAD; see `tools/carousel-model/README.md`. The logo is in `public/brand/`.

## Deploy

Push to `master`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and publishes it to https://mattjunior039.github.io/adhera-website/. There is no separate deploy branch.
