# Diskoon Website

Official open-source landing page for **Diskoon (v1.0.0)** — *Your Mac's Cleanup Buddy*.

Built as a fast, zero-build static web project with an interactive macOS app preview, menu bar popover simulation, searchable module explorer, space-reclaim estimator, light/dark themes, and full mobile responsiveness.

> **Mac App Store Notice:** Diskoon is available today as a direct `.dmg` release for macOS 14+ (Apple Silicon & Intel) and is **coming soon to the Mac App Store**.

---

## Features

- **Interactive macOS App Preview** — Explore all 25 native cleanup, storage, and management screens plus a live Menu Bar popover preview directly in the browser.
- **25 Module Directory** — Filterable and searchable breakdown across Overview, Cleanup Tools, Storage, and Management modules.
- **Space Reclaim Estimator** — Interactive checklist to estimate reclaimable disk space across developer caches, Xcode derived data, downloads, and more.
- **Responsive & Accessible** — Works smoothly across desktop, tablet, and mobile viewports with a collapsible navigation menu and preview sidebar drawer.
- **Zero Build Step** — Pure HTML, Tailwind CSS (CDN), Lucide icons, and modular vanilla JavaScript. Deployable anywhere static files are hosted.

---

## Project Structure

```text
diskoon-website/
├── index.html          # Main landing page markup and download modal
├── assets/
│   └── icon.png        # Diskoon application icon
├── css/
│   └── styles.css      # Theme variables, grid glow, animations, and scrollbars
├── js/
│   ├── config.js       # App version (1.0.0) and DMG release download URL
│   ├── data.js         # Sidebar items, 25 modules, space estimator data, and FAQs
│   ├── preview.js      # Interactive macOS window, sidebar, and Menu Bar popover
│   └── app.js          # Theme toggle, mobile nav, search/filter, modal, and toast
└── README.md           # Project documentation
```
---

## License

This project is open source under the [MIT License](https://www.google.com/search?q=https%3A%2F%2Fopensource.org%2Flicenses%2FMIT).
