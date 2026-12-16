# Developer Portfolio

A single-page developer portfolio built with plain HTML, CSS, and JavaScript. No framework and no build step — the code is split into focused files so it is easy to read, edit, and extend.

## Project structure

```text
.
├── index.html                  # Page markup and all content
├── assets/
│   └── favicon.svg             # Browser tab icon
├── css/
│   ├── main.css                # Imports every stylesheet
│   ├── base.css                # Design tokens, reset, shared layout
│   ├── components.css          # Nav, buttons, helper robot
│   └── sections/
│       ├── hero.css            # Day / dusk / night sky
│       ├── about.css           # ID card and stack chips
│       ├── services.css        # Service tiles and process steps
│       ├── stack.css           # Toolbox bento grid
│       ├── work.css            # Project posters
│       ├── now.css             # Heatmap and current work
│       ├── experience.css      # Timeline
│       ├── resume.css          # Résumé preview
│       └── contact.css         # Contact panel and footer
├── js/
│   ├── theme-init.js           # Applies saved theme before paint
│   ├── utils.js                # Shared DOM and math helpers
│   ├── drag.js                 # Pointer drag utility
│   ├── reveal.js               # Scroll-reveal animation
│   ├── theme.js                # Light/dark toggle
│   ├── hero.js                 # Stars and sky scroll progress
│   ├── about.js                # ID card flip and draggable chips
│   ├── projects.js             # Draggable, flippable posters
│   ├── timeline.js             # Timeline progress rail
│   ├── robot.js                # Draggable helper robot
│   ├── heatmap.js              # Placeholder contribution heatmap
│   └── clock.js                # Live local clock
├── package.json                # Optional local dev server
└── README.md
```

## Run it locally

**Option 1 — no setup:** open `index.html` directly in your browser. Everything is linked with relative paths, and no build step is required.

**Option 2 — local server (recommended):**

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Where to edit

| What | File |
| --- | --- |
| Bio, projects, jobs, links, all text | `index.html` |
| Colors, fonts, spacing tokens | `css/base.css` |
| Navigation, buttons, robot | `css/components.css` |
| Individual section design | `css/sections/*.css` |
| Interactions and animations | `js/*.js` |

Places that still need your content are marked with `EDIT:` in `index.html`.

### Add a project

Copy one whole `<article class="poster ...">` block inside `.posters` and update:

- the number (`01`, `02`, …)
- the project name and tagline
- the tech chips
- the back-side description
- `--glow` (accent color) and `--tilt` (rotation)

### Add a job or degree

Copy one `<li class="tl-item ...">` block inside `#timeline` and update the title, organization, dates, and bullets.

### Add your résumé

1. Put the PDF in `assets/` (for example `assets/resume.pdf`).
2. Point the **Download PDF** link at it:

```html
<a class="btn btn--red" href="assets/resume.pdf" download>Download PDF</a>
```

### Replace the favicon

Edit `assets/favicon.svg`, or point the `<link rel="icon">` in `index.html` at a different image.

## Theme

The light/dark toggle stores the choice in `localStorage` under the key `theme`. `js/theme-init.js` runs in the `<head>` so the saved theme is applied before the page paints.

## Deploy

The site is fully static. Deploy the folder to any static host:

- **Netlify / Vercel / Cloudflare Pages:** publish directory `.`, no build command.
- **GitHub Pages:** push the folder to a repository and enable Pages on the branch/root.

## Notes

- The contribution heatmap is placeholder data generated on each page load. Replace it with real data or an image when ready.
- The project uses Google Fonts (Anton and Inter) over the network. Self-host them in `assets/fonts/` if you need the site to work fully offline.
