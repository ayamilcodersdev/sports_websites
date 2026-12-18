<div align="center">

# Rehmani Power Gym · Sadiqabad

**Unofficial fitness site concept · No dependencies · Seven independent pages**

![Static HTML](https://img.shields.io/badge/HTML-static-35413b)
![CSS](https://img.shields.io/badge/CSS-responsive-61742b)
![Reduced motion](https://img.shields.io/badge/motion-optional-dafe50)

</div>

> [!IMPORTANT]
> This is an independent Ayamil Coders portfolio demo, not an official or commissioned website. It does not accept real registrations, bookings, payments or submissions.

## Why this exists

The concept demonstrates how a neighborhood fitness business could make dependable public details, trip preparation and common questions easy to browse without implying unverifiable services or endorsements.

## Contents

| Page | What visitors can do |
|---|---|
| `index.html` | Find the business, understand the status of the information and move to the next useful step. |
| `about.html` | Check address and phone sources and understand what was left out. |
| `training.html` | Use generic gym-orientation guidance that is not presented as the gym’s offering. |
| `first-visit.html` | Make a checklist for confirming access, rates and what to bring. |
| `directions.html` | See the listed address and open the named location on Waze. |
| `contact.html` | Dial the public number and expand on-page FAQs. |

| `visit-planner.html` | Work through seven practical steps for a prospective visit. |

## Run locally

1. Download the project. Keep the HTML files and the `assets/` directory together.
2. Open `index.html` directly, or serve the directory from a local HTTP server:
   ```bash
   python3 -m http.server 8080
   ```
3. Visit `http://localhost:8080/`. Click each nav link, then switch to a mobile-width window and try the menu.
4. Scroll through the seven distinctly styled, full-width content sections on each page; then try keyboard navigation and reduced motion in system settings.

## File flow

```text
rehmani_power_gym/
├── index.html
├── about.html
├── training.html
├── first-visit.html
├── directions.html
├── contact.html
├── visit-planner.html
├── assets/
│   ├── barbell.svg
│   ├── site.css
│   └── site.js
└── README.md
```

## Design and accessibility

- **Athletic palette:** graphite background, neutral service cards and acid-lime indicators.
- **Original illustration:** self-contained SVG barbell, not a photo or a claimed gym logo.
- **Screen sizes:** flexible grid falls back to an accessible single-column flow.
- **Progressive enhancement:** Common answers remain visible in section bands; the nav stays usable without JS; card animation stops for reduced-motion preferences.
- **Privacy:** no web fonts, trackers, booking forms, or scripts from external services on any HTML page.

<details>
<summary><strong>Source policy and directions</strong></summary>

- [Branches.pk](https://branches.pk/branch-detail/Gym-And-Fitness-Centers-Rehmani-Power-Gym-Sadiqabad) lists the public telephone and street area.
- [Cybo](https://www.cybo.com/PK-biz/rehmani-power-gym) corroborates the telephone and street address.
- [Waze](https://www.waze.com/live-map/directions/rehmani-power-gym-sadiqabad-sadq-aabad?to=place.w.45941019.459541262.14519166) provides the navigation destination.
- Public listings have conflicting timing details, so hours are omitted. No official logo with authorization for reuse was verified. No verified logo, official media, current pricing, coach credentials, or exact capabilities are presented.
- A conspicuous banner and `noindex` directive are present across every demo page. The latter is not access control.

</details>

### Suggested repository topics

`static-site` · `html-css-javascript` · `responsive-design` · `fitness-website` · `accessibility` · `sadiqabad`

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).

## Build the local stylesheet

With Node.js 20+ and npm, run `npm ci` and `npm run build:css`. The pinned Tailwind v4 CLI compiles `assets/tailwind.css` into checked-in `assets/site.css`. Deployed pages use only the compiled local CSS, no CDN.
