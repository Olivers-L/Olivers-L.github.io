# Olivers Liepiņš — Robotic Portfolio

A **multi-page** personal portfolio with a robotic, terminal-inspired theme
(neon phosphor green on near-black). Plain HTML, CSS, and vanilla JavaScript —
**no build step, no frameworks, no dependencies.** Host the folder on any static
host.

## Structure

```
portfolio/
├── index.html        # Home — hero, typed intro, system summary
├── about.html        # Profile, education & certifications, skills
├── projects.html     # Project cards (SecureCrypt, Face Anonymizer, Monitoring tool)
├── contact.html      # Email + social links
├── tests.html        # Lightweight self-tests (see Testing)
├── styles/
│   └── styles.css    # Shared theme, layout, responsive + reduced-motion rules
├── scripts/
│   └── main.js       # Shared behaviour (typing, nav, reveal, back-to-top)
└── README.md
```

All four pages share the same navigation, footer, and chrome, so links never
break: the nav and footer on every page point to the other three pages.

## Quick start

Open `index.html` in a browser. To run the JavaScript and the test page
properly, serve the folder over HTTP rather than `file://`:

```bash
# from inside the portfolio/ folder
python -m http.server 8000
# then visit http://localhost:8000
```

## Editing content

Text is plain and easy to edit directly in the HTML:

- **Name / brand** — appears in each page's `<title>`, the nav brand, and footer.
- **Hero typing phrases** — edit the `PHRASES` array near the top of
  `scripts/main.js`.
- **About** — bio paragraphs and the education/certification timeline in
  `about.html`.
- **Projects** — the three `<article class="card">` blocks in `projects.html`
  (title, description, tech tags, and the GitHub link).
- **Contact** — the `mailto:` address and the LinkedIn / GitHub links in
  `contact.html`.

## Theme

Colours live as CSS custom properties at the top of `styles/styles.css` under
`:root` (e.g. `--green`, `--bg`, `--text`). Change them in one place to re-theme
every page. Body/muted text colours meet **WCAG AA** contrast against the dark
background.

## Behaviour & accessibility

- **Multi-page navigation** with the current page highlighted (`is-active`).
- **Terminal typing effect** on the home hero, with a static text fallback.
- **Entrance animations** on sections and cards (IntersectionObserver).
- **Back-to-top** button appears after scrolling.
- **Mobile nav** collapses behind a toggle under 680px.
- **Decorative HUD side rails** appear on wide screens (≥1320px).
- **`prefers-reduced-motion`** disables typing, scan-lines, and entrance
  animations.
- **Graceful degradation:** each JS feature is isolated so one failure can't
  break the page; with JS disabled, all content and links still work.
- Skip link, focus-visible outlines, breadcrumbs, and ARIA labels.

## Testing

Open `tests.html` over HTTP. It fetches every page and asset and checks:

1. All four pages load (HTTP OK).
2. Every page's nav has 4 links, none broken, one marked active.
3. Home has the hero typing target and static fallback.
4. Projects has 3 cards, each with a real (non-`#`) URL.
5. Contact has a `mailto:` with an address, plus LinkedIn and GitHub links.
6. No broken in-page anchors on any page.
7. `styles/styles.css` and `scripts/main.js` resolve (no 404).

A summary line reports `N / N passed`.

## Hosting

Static site — host anywhere:

- **GitHub Pages:** push the folder to a repo, enable Pages on the branch.
- **Netlify / Vercel / Cloudflare Pages:** drag-and-drop the folder, no build
  command needed.
- **Any web server / S3 bucket:** upload the files as-is.

Keep `index.html` at the root of whatever you deploy, with the `styles/` and
`scripts/` folders beside it.

## Responsive

Verified at 360px, 768px, 1024px, and 1440px widths.
