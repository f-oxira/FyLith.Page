# FyLith — public website

The public GitHub Pages website for **FyLith** (pronounced *Fy-Lith*), a Discord bot
for staff operations, moderation, support and community management.

This repository contains **only the approved static website** — no bot source, tests,
runtime configuration, private docs, credentials or operational data. The bot repository
stays private and separate.

## Pages

Short, separate pages instead of one long scrolling page. Every page works without JavaScript.

| File | Page | Notes |
| --- | --- | --- |
| `index.html` | Home | Large hero heading and lede, full-width banner artwork, then overview + 4-tab showcase (Support, Staff, Moderation, Community) |
| `why.html` | Why FyLith | Four reasons, numbered |
| `capabilities.html` | Capabilities | Six groups of tools, plain two-column bullet lists (no boxed chips) |
| `how-it-works.html` | How it works | Three steps: set up for your server, configure workflows, use commands and panels |
| `privacy.html` | Privacy & control | Private destinations, per-server config, manager/operator boundaries, Discord permissions note |
| `compare.html` | Compare | Feature checklist with bots across the top and features down the side (tick / dash), plus a blunt one-row verdict per bot. Carl-bot, Dyno, Wick, FyLith. Vendor facts from their own docs/sites, date-stamped "checked November 2026" |
| `faq.html` | FAQ | Eight plain questions (`<details>` accordions, no JS required) |

Shared assets:

```
assets/
  css/styles.css      Flat, restrained design system (no gradients, glass, glow or icon sets)
  js/main.js          Only enhancement: ARIA tabs on the home showcase (works as plain sections without it)
  img/                Optimised banner/logo artwork, favicons, social card
  fonts/              Self-hosted Source Serif 4, IBM Plex Sans, IBM Plex Mono (SIL OFL 1.1, licences included)
robots.txt · sitemap.xml · .nojekyll
.github/workflows/deploy-pages.yml   Official GitHub Pages deployment
```

## Design & content rules

- Palette sampled from the supplied artwork, used flat: deep plum `#160C24`, blossom pink
  `#D889C8`, violet `#7541A6`, warm gold `#E9C76B`. Pink for links and accents, gold for
  focus rings and the primary action, violet only as a surface tint.
- Type: Source Serif 4 for headings, IBM Plex Sans for body, IBM Plex Mono for small
  operational labels (status line, step numbers). All fonts self-hosted.
- One content column (720px) on every page so all dividers and boxes line up; the masthead
  is slightly wider so the seven-link navigation fits on one line on desktop (below 900px
  the nav is a single swipeable row).
- Page-header rules and row rules never touch: the first row in a `.groups` list drops its
  top border so there is no double line under a page heading.
- No decorative icon sets, no gradient surfaces, no card grids of identical boxes, no
  scroll animations, no eyebrow labels above headings, no next/previous links, no "project
  status" banner.
- Artwork is used at its native aspect ratios (banner 16:9, logo 1:1) — never stretched,
  recoloured or cropped.
- Plain-language copy with truthful positioning: FyLith is **configurable per server**.
  Current release **v28.29-rc1**; staging/production certification has **not** been
  completed. No uptime, pricing, certification, customer or invite claims.
- No self-hosting material anywhere: the self-hosting page was removed and copy avoids
  the topic. No Guard row either — an unrelated/unclear bot was dropped rather than
  left as a placeholder.
- Comparison page: one checklist table (bots across the top, features down the side) and
  one blunt verdict per bot. Every competitor statement comes from the vendor's own
  site or docs (checked November 2026) and is date-stamped; a dash means "not listed by
  the vendor", not "cannot do it". FyLith's own limits (no automod or anti-nuke listed,
  v28.29-rc1, not production-certified) appear in its column and verdict. No prices.
- Reviewed by several independent review passes (copy/plain-language, accessibility,
  responsive layout, consistency/fact-check) before shipping; the fixes from those passes
  are folded into the pages and CSS.
- Static, fast, no trackers, analytics or third-party embeds.
- Accessible: one `h1` per page, current page marked with `aria-current="page"`, skip link,
  visible focus, keyboard-operable tabs and accordions, alt text, AA+ contrast, works
  without JavaScript.

## Owner confirmation items (not invented)

| Item | Current state |
| --- | --- |
| Public setup guide / documentation URL | Not shown anywhere. The FAQ states that setup documentation is not public yet; add a link once a verified public URL exists. |
| Public bot source / invite link | Intentionally **not linked** — the bot repository is private and no invite exists. The website is not linked from the footer either. |
| Canonical / Open Graph URLs | Assume `https://f-oxira.github.io/FyLith.Page/` — update each page's `<link rel="canonical">` if a custom domain is added. |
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
3. The `Deploy static site to GitHub Pages` workflow runs on every push to `main`, stages
   only `*.html`, `robots.txt`, `sitemap.xml` and `assets/` into `_site`, uploads the Pages
   artifact and deploys it.
4. Live URL: <https://f-oxira.github.io/FyLith.Page/>

Manual alternative (no Actions): **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
`.nojekyll` is included so files are served as-is.

## Before enabling Pages

- [ ] Inspect the repository contents and built output — confirm no private material.
- [ ] Confirm all public links and copy with the project owner.

## Fonts

Source Serif 4, IBM Plex Sans and IBM Plex Mono are self-hosted under the SIL Open Font
License 1.1. Licence texts are in `assets/fonts/`.
