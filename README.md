# Prabhleen Pawar — Personal Portfolio

Source for [21pawarpr.github.io](https://21pawarpr.github.io), built with React, TypeScript, Vite, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Pushes to `main` are built and deployed to GitHub Pages automatically via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repo's
**Settings → Pages**, set the source to **GitHub Actions**.

## Content

Resume, project, and profile content live in [`src/data/`](src/data) as plain
TypeScript objects — edit those files to update copy without touching
component code.
