# MKIRKUSPHOTOGRAPHY — Landing Page

Web Design final project (Option B: Landing Page) by Michael Kirkus.
Automotive and sports photography landing page with an interactive gallery.

- **Live site:** https://mkirk03.github.io/KirkusMichael-CMI-3315-Final-Project/
- **Figma file:** MKIRKUS Wireframes (wireframes, mockups, prototype)
- **Desktop prototype:** https://www.figma.com/proto/OfltLflUrBask5mEPWHeDp/MKIRKUS-Wireframes?node-id=23-753&t=1X15ImfKUmpOkkcJ-0&scaling=min-zoom&content-scaling=fixed&page-id=5%3A3&starting-point-node-id=23%3A753&show-proto-sidebar=1&fuid=1704266682521680761
- **Mobile prototype:** https://www.figma.com/proto/OfltLflUrBask5mEPWHeDp/MKIRKUS-Wireframes?node-id=23-1005&t=1X15ImfKUmpOkkcJ-0&scaling=min-zoom&content-scaling=fixed&page-id=5%3A3&starting-point-node-id=23%3A1005&show-proto-sidebar=1

## Folder structure

```
index.html          the page
css/
  variables.css     design tokens (colors, type scale, spacing) — CSS custom properties
  base.css          reset, typography, focus styles, skip link
  layout.css        page structure with CSS Grid + Flexbox (mobile-first)
  components.css    buttons, nav, cards, gallery tiles, lightbox
  animations.css    hero entrance, scroll reveals, filter animation, reduced-motion
js/main.js          mobile menu, scroll reveal, gallery filter, lightbox (no libraries)
images/             WebP photos in 4 sizes + og-image.jpg
design/             Figma exports (wireframes, mockups) + prototype links
favicon.svg  robots.txt  .nojekyll
```

## Requirement checklist

| Requirement | Where |
|---|---|
| Hero, clear CTAs, section-by-section story | Hero → Intro → Lanes → Gallery → About → Contact |
| Wireframes → mockups → prototype in Figma | `design/` + links above |
| CSS Grid and Flexbox | Grid: lanes, gallery, about. Flexbox: nav, hero, buttons, footer (`css/layout.css`) |
| CSS custom properties | `css/variables.css` |
| Smooth animation | `css/animations.css`, `js/main.js` (honors `prefers-reduced-motion`) |
| Responsive, mobile-first | `min-width` breakpoints at 48em and 64em |
| Accessibility | Semantic landmarks, skip link, alt text, focus rings, keyboard + screen-reader friendly lightbox, 4.5:1+ contrast |
| Performance | WebP + `srcset`, lazy loading, explicit image sizes, preloaded hero, system font stack, no libraries |
| Meta + Open Graph tags | `<head>` of `index.html` |

## Deploy to GitHub Pages

1. Create a new **public** repo on github.com (this one is `KirkusMichael-CMI-3315-Final-Project`).
2. Upload everything in this folder (drag the files into the repo page, or use git).
3. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. Wait about a minute. The site appears at `https://mkirk03.github.io/KirkusMichael-CMI-3315-Final-Project/`.
5. **Replace `mkirk03`** with your real username in `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD) and in this README, then commit.

## Run it locally

Open the folder in VS Code, install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.

## Test with Lighthouse

Open the live site in Chrome → DevTools (F12) → **Lighthouse** tab → run Mobile and Desktop. Targets: Accessibility 90+, Performance 85+.
