# Diskoon Website

Official open-source landing page for **Diskoon (v1.0.0)** — *Your Mac's Cleanup Buddy*.

Built as a fast, zero-build static web project with an interactive macOS app preview, menu bar popover simulation, searchable module explorer, space-reclaim estimator, light/dark themes, and full mobile responsiveness.

> **Mac App Store Notice:** Diskoon is available today as a direct `.dmg` release for macOS 14+ (Apple Silicon & Intel) and is **coming soon to the Mac App Store**.

## Features

* **Interactive macOS App Preview** — Explore all 25 native cleanup, storage, and management screens plus a live Menu Bar popover preview directly in the browser.

* **25 Module Directory** — Filterable and searchable breakdown across Overview, Cleanup Tools, Storage, and Management modules.

* **Space Reclaim Estimator** — Interactive checklist to estimate reclaimable disk space across developer caches, Xcode derived data, downloads, and more.

* **Responsive & Accessible** — Works smoothly across desktop, tablet, and mobile viewports with a collapsible navigation menu and preview sidebar drawer.

* **Zero Build Step** — Pure HTML, Tailwind CSS (CDN), Lucide icons, and modular vanilla JavaScript. Deployable anywhere static files are hosted.

## Project Structure

```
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

## Getting Started

### 1. Clone the repository

```
git clone <your-repository-url>
cd diskoon-website

```

### 2. Run locally

Because there is no build step, you can open `index.html` directly or serve the folder with any static HTTP server:

```
# Using Python 3
python3 -m http.server 8000

```

Then open [http://localhost:8000](https://www.google.com/search?q=https%3A%2F%2Fwww.google.com%2Fsearch%3Fq%3Dhttp%253A%252F%252Flocalhost%253A8000) in your browser.

## Configuration

To update the release version or `.dmg` download link, edit two places:

1. **`js/config.js`** — update `version`, `dmgFilename`, and `dmgUrl`:

   ```
   window.DISKOON_CONFIG = {
     version: '1.0.0',
     dmgFilename: 'Diskoon-1.0.0.dmg',
     dmgUrl: 'https://github.com/<owner>/<repo>/releases/download/v1.0.0/Diskoon-1.0.0.dmg',
     macOSRequirement: 'macOS 14+',
     macLabel: 'My Mac',
   };
   
   ```

2. **`index.html`** — update the fallback `href` and `download` attributes on `#directDmgBtn` in the download modal.

## Deployment

You can deploy this folder directly to any static hosting provider with zero configuration:

* **GitHub Pages:** Push to your repository and enable Pages from the root branch (or `/docs`).

* **Netlify / Vercel / Cloudflare Pages:** Connect the repository and set the publish directory to `.` (no build command needed).

## Contributing

Contributions, UI polish, accessibility improvements, and bug fixes are welcome!

1. Fork the repository.

2. Create a feature branch (`git checkout -b fix/mobile-spacing`).

3. Commit your changes (`git commit -m "Improve mobile spacing"`).

4. Push to your branch and open a Pull Request.

Please keep code modular across `css/` and `js/` without introducing unnecessary build dependencies.

## License

This project is open source under the [MIT License](https://www.google.com/search?q=https%3A%2F%2Fwww.google.com%2Fsearch%3Fq%3Dhttps%253A%252F%252Fopensource.org%252Flicenses%252FMIT).