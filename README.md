# VYDE

Marketing website for VYDE, a video editor for Windows and macOS by Northstar Ride Ltd.

## Local development

Install dependencies with `pnpm install`, then run `pnpm dev`.

## Sevalla

- Source: this GitHub repository
- Branch: `main`
- Auto-deploy: enabled
- Build strategy: Nixpacks
- Build path: `.`
- Build command: `pnpm build`
- Web process start command: `pnpm start`
- Environment variable: `NODE_ENV=production`

The website currently contains no database, user accounts, uploads or production contact-form backend.
