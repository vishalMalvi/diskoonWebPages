window.DISKOON_DATA = {
  // Exact sidebar sections & items matching the real Diskoon macOS app screenshot
  sidebarSections: [
    {
      heading: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
        { id: 'performance', label: 'System & Performance', icon: 'activity' },
        { id: 'smart_scan', label: 'Smart Scan', icon: 'zap' },
        { id: 'recommendations', label: 'Recommendations', icon: 'lightbulb' }
      ]
    },
    {
      heading: 'CLEANUP TOOLS',
      items: [
        { id: 'system_junk', label: 'System Junk', sub: '2.1 MB', icon: 'trash-2' },
        { id: 'app_cache', label: 'Application Cache', sub: '37 MB', icon: 'database-zap' },
        { id: 'dev_cleanup', label: 'Developer Cleanup', sub: '1.46 GB', icon: 'code-2' },
        { id: 'ai_models', label: 'AI & LLM Models', icon: 'brain' },
        { id: 'leftovers', label: 'App Leftovers', sub: '332.1 MB', icon: 'package-x' },
        { id: 'large_files', label: 'Large Files', sub: 'Zero KB', icon: 'file-search' },
        { id: 'installers', label: 'Installers & DMGs', icon: 'disc' },
        { id: 'downloads_aging', label: 'Downloads Aging', sub: '88.9 MB', icon: 'clock' },
        { id: 'media', label: 'Media Cleanup', icon: 'film' },
        { id: 'screenshots', label: 'Screenshot Cleaner', icon: 'camera' },
        { id: 'similar_photos', label: 'Similar Photos', icon: 'images' },
        { id: 'duplicates', label: 'Duplicate Finder', icon: 'copy' }
      ]
    },
    {
      heading: 'STORAGE',
      items: [
        { id: 'mapper', label: 'Storage Mapper', icon: 'grid-2x2' },
        { id: 'growth', label: 'Growth & Snapshots', icon: 'trending-up' },
        { id: 'cloud', label: 'Cloud Storage', icon: 'cloud' },
        { id: 'external', label: 'External Drives', icon: 'hard-drive' }
      ]
    },
    {
      heading: 'MANAGEMENT',
      items: [
        { id: 'uninstaller', label: 'App Uninstaller', icon: 'app-window' },
        { id: 'startup', label: 'Startup Manager', icon: 'rocket' },
        { id: 'browser_cleanup', label: 'Browser Cleanup', icon: 'globe' },
        { id: 'history', label: 'Cleanup History', icon: 'history' },
        { id: 'menubar_popover', label: 'Menu Bar & Settings', icon: 'sliders-horizontal' }
      ]
    }
  ],

  categoryLabels: {
    overview: 'Overview',
    cleanup: 'Cleanup Tools',
    storage: 'Storage',
    workflow: 'Management'
  },

  modules: [
    { cat: 'overview', screen: 'dashboard', icon: 'gauge', title: 'Health Score Dashboard', desc: 'At-a-glance storage health score, APFS space breakdown, developer environments, and SSD S.M.A.R.T. snapshot.' },
    { cat: 'overview', screen: 'performance', icon: 'activity', title: 'System & Performance', desc: 'Real-time CPU sparklines, unified RAM pressure breakdown, live network speeds (Mbps | MB/s), and adaptive MacBook battery health.' },
    { cat: 'overview', screen: 'smart_scan', icon: 'zap', title: 'Smart Scan', desc: 'Full 7-area deep cleanup check with tailored presets for everyday users, creators, and heavy developers.' },
    { cat: 'overview', screen: 'recommendations', icon: 'lightbulb', title: 'Recommendations', desc: 'Prioritized, safe cleanup suggestions ranked by space impact so you clean what matters first.' },

    { cat: 'cleanup', screen: 'system_junk', icon: 'trash-2', title: 'System Junk', desc: 'Safely clear macOS user logs, diagnostic reports, and temporary files while strictly respecting SIP boundaries.' },
    { cat: 'cleanup', screen: 'app_cache', icon: 'database-zap', title: 'Application Cache', desc: 'Reclaim gigabytes of stale app caches while keeping your preferences and sign-ins intact.' },
    { cat: 'cleanup', screen: 'dev_cleanup', icon: 'code-2', title: 'Developer Cleanup', desc: 'Clean Xcode, Android Studio & Gradle, VS Code, Cursor & AI IDEs, SwiftPM, CocoaPods, Python/Conda & Docker.' },
    { cat: 'cleanup', screen: 'ai_models', icon: 'brain', title: 'AI & LLM Models', desc: 'Inspect and remove bulky local Ollama, LM Studio, and Hugging Face model weights safely.' },
    { cat: 'cleanup', screen: 'leftovers', icon: 'package-x', title: 'App Leftovers', desc: 'Catch orphaned preferences, caches, and containers left behind after dragging apps to Trash.' },
    { cat: 'cleanup', screen: 'large_files', icon: 'file-search', title: 'Large Files', desc: 'Surface forgotten multi-gigabyte videos, archives, and disk images sorted by size and last opened.' },
    { cat: 'cleanup', screen: 'installers', icon: 'disc', title: 'Installers & DMGs', desc: 'Automatically locate old .dmg and .pkg installers sitting in Downloads and Desktop after setup.' },
    { cat: 'cleanup', screen: 'downloads_aging', icon: 'clock', title: 'Downloads Aging', desc: 'Highlight stale downloads older than 30, 60, or 90 days with 1-click Auto-Archive or Trash-first cleanup.' },
    { cat: 'cleanup', screen: 'media', icon: 'film', title: 'Media Cleanup', desc: 'Browse and clean oversized photos, screen recordings, and audio files with Quick Look previews.' },
    { cat: 'cleanup', screen: 'screenshots', icon: 'camera', title: 'Screenshot Cleaner', desc: 'Detect and sweep cluttering macOS screenshots across Desktop and custom capture folders.' },
    { cat: 'cleanup', screen: 'similar_photos', icon: 'images', title: 'Similar Photos', desc: '100% on-device Apple Vision clustering detects near-duplicate burst photos completely offline.' },
    { cat: 'cleanup', screen: 'duplicates', icon: 'copy', title: 'Duplicate Finder', desc: 'Exact SHA-256 hash-verified duplicate detection with automatic original-copy locking.' },

    { cat: 'storage', screen: 'mapper', icon: 'grid-2x2', title: 'Storage Mapper', desc: 'Visual Treemap, Sunburst, and Folder List drilldowns to expose where every megabyte goes.' },
    { cat: 'storage', screen: 'growth', icon: 'trending-up', title: 'Growth & Snapshots', desc: 'Compare folder growth over time and inspect hidden local Time Machine APFS snapshots.' },
    { cat: 'storage', screen: 'cloud', icon: 'cloud', title: 'Cloud Storage', desc: 'Free local SSD space by safely evicting downloaded iCloud Drive files while keeping cloud copies.' },
    { cat: 'storage', screen: 'external', icon: 'hard-drive', title: 'External Drives', desc: 'Clean hidden macOS metadata (.DS_Store, .Trashes) and clutter on connected USB-C drives.' },

    { cat: 'workflow', screen: 'uninstaller', icon: 'app-window', title: 'App Uninstaller', desc: 'Completely remove third-party apps along with their Library caches, plists, and support files.' },
    { cat: 'workflow', screen: 'startup', icon: 'rocket', title: 'Startup Manager', desc: 'Inspect Login Items and Launch Agents to keep your Mac boot times fast and responsive.' },
    { cat: 'workflow', screen: 'browser_cleanup', icon: 'globe', title: 'Browser Cleanup', desc: 'Clear Safari, Chrome, Firefox, and Brave web caches without touching passwords or bookmarks.' },
    { cat: 'workflow', screen: 'history', icon: 'history', title: 'Cleanup History', desc: 'Audit every past cleanup run and restore trashed items back to their original folder via native Finder restore.' },
    { cat: 'workflow', screen: 'menubar_popover', icon: 'sliders-horizontal', title: 'Menu Bar & Settings', desc: 'Live Menu Bar monitor (RAM/CPU/Network + safe app Quit), ⌘K Command Palette, and Dark/Light themes.' }
  ],

  estimatorItems: [
    { id: 'xcode', label: 'Xcode & Simulators', gb: 12.4, active: true },
    { id: 'vscode', label: 'VS Code, Cursor & Dev Caches', gb: 2.3, active: true },
    { id: 'docker', label: 'Docker & Gradle', gb: 6.2, active: false },
    { id: 'dupes', label: 'Duplicates & Similar Photos', gb: 3.6, active: true },
    { id: 'downloads', label: 'Aging Downloads (30–90d+)', gb: 3.4, active: false },
    { id: 'dmgs', label: 'Old DMG Installers', gb: 4.1, active: false },
    { id: 'browsers', label: 'Browser & App Caches', gb: 2.8, active: false },
    { id: 'llms', label: 'Local AI / LLM Models', gb: 9.5, active: false }
  ],

  faqs: [
    {
      q: 'Will Diskoon be available on the Mac App Store?',
      a: 'Yes! Diskoon is coming soon to the Mac App Store. Until the App Store release goes live, you can download and enjoy the complete v1.0.0 direct DMG build right away on macOS 14 or newer.'
    },
    {
      q: 'How do I open Diskoon after downloading the .dmg?',
      a: 'Drag Diskoon into Applications and try opening it once. Then <strong>open System Settings → Privacy &amp; Security, scroll down to Security, and click Open Anyway next to Diskoon → authenticate and click Open</strong>. You only need to do this once!',
      open: true
    },
    {
      q: 'Will Diskoon launch on the Mac App Store?',
      a: 'Yes — Diskoon is coming soon to the Mac App Store. Right now you can download and use the full v1.0.0 direct <span class="font-mono text-xs">.dmg</span> release immediately.',
      open: false
    },
    {
      q: 'Is Diskoon safe for my personal files and macOS system?',
      a: 'Yes. Diskoon uses a <strong>Trash-first</strong> workflow with native Finder restore from Cleanup History, strictly respects macOS System Integrity Protection (SIP) boundaries, and automatically locks the original file during duplicate cleanup so you never accidentally delete all copies.',
      open: false
    },
    {
      q: 'Which Macs and macOS versions are supported?',
      a: 'Diskoon supports macOS 14 Sonoma, macOS 15 Sequoia, and newer on both Apple Silicon (M1, M2, M3, M4) and Intel Macs — including MacBook Air, MacBook Pro, iMac, and Mac Studio, with adaptive hardware telemetry for desktop and portable Macs.',
      open: false
    }
  ]
};
