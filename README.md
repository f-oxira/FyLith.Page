# FyLith — public website

The public GitHub Pages landing page for **FyLith** (pronounced *Fy-Lith*), a self-hosted
Discord bot for staff operations, moderation, support and community management.

This repository contains **only the approved static website** — no bot source, tests,
runtime configuration, private docs, credentials or operational data. The bot repository
stays private and separate.

## What's here

```
index.html                 Single responsive landing page
assets/
  css/styles.css           Design system + layout (no frameworks, no build step)
  js/main.js               Mobile nav, scroll reveal, scroll-spy (progressive enhancement)
  img/                     Optimised WebP/JPEG artwork, icons and social card
  fonts/                   Self-hosted Fraunces + Manrope (SIL OFL 1.1, licences included)
robots.txt                 Allow crawling + sitemap pointer
sitemap.xml                Single-URL sitemap
.nojekyll                  Bypass Jekyll processing
.github/workflows/deploy-pages.yml   Official GitHub Pages deployment (Actions)
```

Page structure: hero → why FyLith → capabilities → how it works → privacy & control →
self-hosting → FAQ → closing call to action → footer.

## Design & content rules

- Palette sampled from the supplied artwork: deep plum `#160C24`, blossom pink `#D889C8`,
  violet `#7541A6`, warm gold `#E9C76B`.
- Artwork is used at its native aspect ratios (banner 16:9, logo 1:1) — never stretched,
  recoloured or cropped.
- Truthful positioning: FyLith is **self-hosted and configurable**, not hosted SaaS.
  The current release is labelled **v28.29-rc1** and staging/production certification has
  **not** been completed. No uptime, pricing, certification, customer or invite claims.
- Static, fast, no trackers, analytics or third-party embeds. Fonts are self-hosted.
- Accessible: semantic headings, skip link, visible focus styles, keyboard/touch
  navigation, alt text, reduced-motion support, AA+ contrast.

## Owner confirmation items (not invented)

| Item | Current state |
| --- | --- |
| Public setup guide / documentation URL | **Placeholder** in the self-hosting section (`[data-owner-placeholder="setup-guide"]`) and FAQ. Replace with a verified public URL when approved. |
| Public bot source / invite link | Intentionally **not linked** — the bot repository is private and no invite exists. Only the website's own repository is linked in the footer. |
| Canonical / Open Graph URLs | Assume `https://f-oxira.github.io/FyLith.Page/` — update `<head>` if a custom domain is added. |
| Artwork licensing | Artwork and logo supplied by the project owner; confirm public-use rights before publishing. |

## Preview locally

No build step is needed. Serve the folder with any static server, for example:

```bash
python3 -m http.server 8080
# then open http://localhost:8080/
```

## Deploying to GitHub Pages

1. Merge the change into `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions** (one-time).
3. The `Deploy static site to GitHub Pages` workflow runs on every push to `main`,
   stages only `index.html`, `robots.txt`, `sitemap.xml` and `assets/` into `_site`,
   uploads the Pages artifact and deploys it.
4. Live URL: <https://f-oxira.github.io/FyLith.Page/>

Manual alternative (no Actions): **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
`.nojekyll` is included so files are served as-is.

## Before enabling Pages

- [ ] Inspect the repository contents and built output — confirm no private material.
- [ ] Confirm all public links and copy with the project owner.
- [ ] Confirm the target GitHub account/repository (`f-oxira/FyLith.Page`) and Pages settings.

## Fonts

Fraunces and Manrope are self-hosted under the SIL Open Font License 1.1. Licence texts
are in `assets/fonts/`.
