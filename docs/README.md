# Diskoon Website (v1.0.0)

Static multi-file landing page for **Diskoon v1.0.0** — ready for GitHub Pages, Netlify, or Vercel.

## Project Structure

```text
diskoon-website/
├── index.html          # Main landing page markup
├── assets/
│   └── icon.png        # Diskoon app icon
├── css/
│   └── styles.css      # Theme, grid glow, animations, scrollbars
├── js/
│   ├── config.js       # Version (1.0.0) and GitHub DMG release URL
│   ├── data.js         # Sidebar items, 25 modules, space estimator, FAQ
│   ├── preview.js      # Interactive 1:1 macOS app & Menu Bar preview
│   └── app.js          # Theme toggle, mobile nav, search/filter, modal, toast
└── README.md
```

## Local Preview

Open `index.html` directly or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
