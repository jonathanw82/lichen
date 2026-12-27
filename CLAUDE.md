# CLAUDE.md

Lichen marketing site (www.lichengrow.com). It's static HTML/CSS/JS with no build step and no framework.
The product itself (Django/React/daemon) lives in `~/Aura`.

## Deploy
- GitHub Pages via `.github/workflows/jekyll-gh-pages.yml`, triggered by a push to `main`. `CNAME` → `www.lichengrow.com`.
- Keep `sitemap.xml` in sync when you add or rename a page. `robots.txt` allows everything.
- Preview locally with `python3 -m http.server 8080` from the repo root. Check at phone width (360/390px) and desktop.

## Structure (easy to get wrong)
- **Pages live at the repo root**: `index.html`, `solutions.html`. Nav links are root-relative (`/solutions.html`, `/#contact`).
- `lichen-website/` holds **shared assets only**: `style.css`, `site.js` (the phone menu and screenshot viewer), `particles.js` (unused), `assets/images/`, `emailjs-template.html`.
  Reference them with absolute paths (`/lichen-website/style.css`). Never put copies of the HTML pages in it.

## Positioning & style
- The audience is **commercial glasshouse and polytunnel growers**. Don't write home or hobby-grower copy. Cover both glasshouses and polytunnels.
- **It must look natural, not AI-made** (owner, 27-12-2026): real photos only (no AI-made or AI-upscaled ones), plain growers' words, no long dashes,
  no capital-letter labels above headings, no icon tiles, no one-phrase-in-orange headings.
- Vertical farming gets a light mention only (a fourth picture on the home page, a short section and one question on Solutions), saying it is still being
  built until it has run on real equipment.
- Palette: deep teal `#0b3d3f` / `#135c5e` with a warm amber `#f2994a` accent. Use the existing CSS variables in `style.css`.
- Nothing from another company's server may hold a page up: fonts load without blocking, EmailJS only when someone starts on the form,
  and the video is `preload="none"`. Choosing a menu link must close the phone menu.
- When `style.css` or `site.js` changes, raise the `?v=` number in both pages.
- No horizontal scroll on mobile. The nav must fit at 360px.

## Claims
- Only say what the app does (check `~/Aura`). Staff rights are a fixed list, not something a customer ticks.
- Plug-ins are staff messaging (ready), advanced lighting and vertical farms (no status label on any of them, owner 27-12-2026; both say "talk to us". Don't say they are finished or in use on farms until they are). Staff logins are part of Lichen itself.

## Images
- Process supplied photos with PIL: `.convert('RGB')`, `.thumbnail((1600,1600))`, then save as JPEG at quality 82–85 into
  `lichen-website/assets/images/`. The front page photo is wider
  (`glasshouse-2400.jpg`), because it fills the screen. Never enlarge a small photo. Keep files small, because the site has no build pipeline to optimise them.
- App screenshots should be real Lichen UI captures, not mockups.
