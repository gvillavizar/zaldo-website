# Zaldo Website

Marketing site for [Zaldo](https://zal.do) — presupuesto personal por sobres.

The app lives at [app.zal.do](https://app.zal.do).

## Stack

- [Astro](https://astro.build)
- [Tailwind CSS v4](https://tailwindcss.com)

## Develop

Requires Node.js 22.12+.

```bash
nvm use 22
npm install
npm run dev
```

## Build

```bash
nvm use 22
npm run build
```

Output is `dist/`. For **zal.do**, copy the contents of `dist/` into the hosting account document root (`public_html`). Do not keep a `/zaldo-website/` prefix — assets must live at `/logo-mark.png` and `/_astro/...`.

GitHub Pages still builds with `base: /zaldo-website` via the deploy workflow.

## Brand

Colors and copy follow the Zaldo product brand (yellow `#F0A818`, ink `#0F172A`, canvas `#F1F5F9`, DM Sans).

Illustrations sourced from [unDraw](https://undraw.co/illustrations) and [Storyset](https://storyset.com/people) (recolored to brand accents).
