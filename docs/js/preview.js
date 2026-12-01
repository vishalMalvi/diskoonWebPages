(function () {
  const cfg = window.DISKOON_CONFIG;
  const data = window.DISKOON_DATA;

  let activeScreen = 'dashboard';
  let showMacBookBattery = false;
  let activeMediaFilter = 'all';
  let netUnitMbps = true;
  let topAppMetric = 'ram';
  let quitApps = new Set();
  let dlAgeFilter = 30;
  let dlArchivedCount = 0;

  const dlItems = [
    { id: 'd1', name: 'Xcode_Beta_Archive.zip', kind: 'Archive', days: 98, mb: 44.2, status: 'active' },
    { id: 'd2', name: 'Screen Recording 2026-08-14.mov', kind: 'Video', days: 74, mb: 26.8, status: 'active' },
    { id: 'd3', name: 'Q3_Design_Review_Deck.pdf', kind: 'PDF', days: 46, mb: 12.5, status: 'active' },
    { id: 'd4', name: 'Screenshot 2026-10-12.png', kind: 'Screenshot', days: 38, mb: 5.4, status: 'active' }
  ];

  const menuBarApps = [
    { id: 'firefox', name: 'Firefox', dot: 'bg-brand', ram: '4.09 GB', cpu: '14.2%' },
    { id: 'chrome', name: 'Google Chrome', dot: 'bg-cyanAccent', ram: '1.33 GB', cpu: '8.6%' },
    { id: 'brave', name: 'Brave Browser', dot: 'bg-safe', ram: '1.21 GB', cpu: '4.1%' },
    { id: 'xcode', name: 'Xcode', dot: 'bg-amberAccent', ram: '928.4 MB', cpu: '11.4%' }
  ];

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function listScreen(title, subtitle, badgeText, badgeCls, rows, actionLabel) {
    return `
      <div class="space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-sm font-bold text-white">${title}</div>
            <div class="text-[11px] text-slate-400">${subtitle}</div>
          </div>
          <span class="text-[10.5px] font-mono px-2.5 py-1 rounded-lg font-semibold ${badgeCls}">${badgeText}</span>
        </div>

        <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2 text-xs">
          ${rows.map(function (r) {
            return `
              <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 py-2 border-b border-white/[0.06] last:border-0">
                <div class="min-w-0 flex-1">
                  <div class="font-semibold text-white truncate">${r.name}</div>
                  <div class="text-[10px] font-mono text-slate-400 truncate">${r.meta}</div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  ${r.tag ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-md ${r.tagCls || 'bg-white/5 text-slate-300'}">${r.tag}</span>` : ''}
                  <span class="font-mono font-bold text-white">${r.size}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
          <span class="text-[11px] text-safe flex items-center gap-1.5"><i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Trash-First • Native Finder Restore</span>
          <button type="button" data-demo-action="${actionLabel}" class="brand-gradient text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-lg">${actionLabel}</button>
        </div>
      </div>
    `;
  }

  const screens = {
    dashboard: function () {
      return `
        <div class="space-y-3.5">
          <!-- Hero Storage Health Card (Exact Match to Screenshot) -->
          <div class="p-3.5 sm:p-4 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
                  <svg class="w-full h-full -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#262B36" stroke-width="6"></circle>
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#35C98A" stroke-width="6" stroke-linecap="round" stroke-dasharray="163" stroke-dashoffset="16"></circle>
                  </svg>
                  <div class="absolute text-center leading-none">
                    <div class="text-xs sm:text-sm font-bold text-white">90</div>
                    <div class="text-[7px] font-bold text-slate-400">SCORE</div>
                  </div>
                </div>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-xs sm:text-sm text-white">My Mac • Macintosh HD</span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-safe/15 text-safe">Healthy</span>
                  </div>
                  <div class="text-[11px] text-slate-400 mt-0.5">186.84 GB of 245.11 GB used (76.2%) • 58.27 GB available</div>
                </div>
              </div>
              <button type="button" data-jump-screen="smart_scan" class="brand-gradient w-full sm:w-auto text-center text-white text-[11px] font-semibold px-3.5 py-2 rounded-lg shrink-0">⚡ Review Cleanup</button>
            </div>
            <div class="mt-3.5 h-2.5 rounded-full bg-[#262B36] p-0.5 flex gap-0.5 overflow-hidden">
              <div class="h-full bg-cyanAccent rounded-l-full" style="width:5%"></div>
              <div class="h-full bg-brand" style="width:5%"></div>
              <div class="h-full bg-roseAccent" style="width:3%"></div>
              <div class="h-full bg-safe" style="width:1.5%"></div>
              <div class="h-full bg-amberAccent rounded-r-full" style="width:62%"></div>
            </div>
            <div class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-400">
              <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-cyanAccent"></span>Applications (9.86 GB)</span>
              <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-brand"></span>Developer (9.71 GB)</span>
              <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-roseAccent"></span>Media (4.73 GB)</span>
              <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-safe"></span>Documents (1.02 GB)</span>
              <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-amberAccent"></span>macOS &amp; System Data (161.52 GB)</span>
            </div>
          </div>

          <!-- 4 Live Pulse Cards -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">Available Space</div>
              <div class="text-base font-bold font-mono text-white mt-0.5">58.27 GB</div>
              <div class="text-[10px] text-safe">24% free • APFS</div>
            </div>
            <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">Memory (RAM)</div>
              <div class="text-base font-bold font-mono text-white mt-0.5">81%</div>
              <div class="text-[10px] text-cyanAccent">12.89 GB of 16 GB</div>
            </div>
            <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">CPU Activity</div>
              <div class="text-base font-bold font-mono text-white mt-0.5">21%</div>
              <div class="text-[10px] text-brand">8 cores • Nominal</div>
            </div>
            <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">Total Freed</div>
              <div class="text-base font-bold font-mono text-white mt-0.5">35.2 MB</div>
              <div class="text-[10px] text-amberAccent">1 cleanup run(s)</div>
            </div>
          </div>

          <!-- 6 Quick Actions -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            ${[
              { title: 'Smart Scan', sub: 'Full 7-area deep cleanup check', jump: 'smart_scan' },
              { title: 'Developer Cleanup', sub: 'Xcode, VS Code, Docker & caches', jump: 'dev_cleanup' },
              { title: 'Duplicates', sub: 'Categorized SHA-256 duplicate finder', jump: 'duplicates' },
              { title: 'Screenshots', sub: 'Detect & clean screen captures', jump: 'screenshots' },
              { title: 'Large Files', sub: 'Find oversized videos & archives', jump: 'large_files' },
              { title: 'System & Performance', sub: 'Live CPU, RAM, SSD & thermal stats', jump: 'performance' }
            ].map(function (q) {
              return `
                <button type="button" data-jump-screen="${q.jump}" class="p-2.5 rounded-xl bg-[#1B1F27] hover:bg-[#232833] border border-white/[0.07] text-left transition-colors">
                  <div class="text-[11px] font-semibold text-white">${q.title}</div>
                  <div class="text-[10px] text-slate-400 mt-0.5">${q.sub}</div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Developer Environments Card (Matches Screenshot) -->
          <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold tracking-wider">
              <span class="text-brand">DEVELOPER ENVIRONMENTS <span class="ml-1 px-1.5 py-0.5 rounded bg-brand/15 font-mono">844.1 MB</span></span>
              <button type="button" data-jump-screen="dev_cleanup" class="text-brand font-semibold">Manage →</button>
            </div>
            ${[
              { name: 'Android Studio & Gradle', sz: '307.8 MB', pct: 100 },
              { name: 'Xcode', sz: '289.6 MB', pct: 94 },
              { name: 'VS Code, Cursor & AI IDEs', sz: '246.6 MB', pct: 80 },
              { name: 'SwiftPM, CocoaPods & Carthage', sz: '119 KB', pct: 3 }
            ].map(function (env) {
              return `
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-[10.5px]">
                    <span class="text-slate-200 font-medium">${env.name}</span>
                    <span class="font-mono text-slate-400">${env.sz}</span>
                  </div>
                  <div class="h-1 rounded-full bg-[#262B36] overflow-hidden">
                    <div class="h-full bg-brand rounded-full" style="width:${env.pct}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- System & SSD Snapshot Strip -->
          <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
            <div class="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold tracking-wider text-cyanAccent mb-2">
              <span>SYSTEM &amp; SSD SNAPSHOT • APPLE SSD AP0256Q</span>
              <button type="button" data-jump-screen="performance" class="text-brand font-semibold">Full Telemetry →</button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div class="p-2 rounded-lg bg-[#232833] border-l-2 border-safe"><div class="text-[9.5px] text-slate-400">SSD S.M.A.R.T.</div><div class="font-bold text-white">Verified</div></div>
              <div class="p-2 rounded-lg bg-[#232833] border-l-2 border-brand"><div class="text-[9.5px] text-slate-400">Purgeable Space</div><div class="font-bold font-mono text-white">6.53 GB</div></div>
              <div class="p-2 rounded-lg bg-[#232833] border-l-2 border-safe"><div class="text-[9.5px] text-slate-400">Thermal State</div><div class="font-bold text-white">Nominal</div></div>
              <div class="p-2 rounded-lg bg-[#232833] border-l-2 border-cyanAccent"><div class="text-[9.5px] text-slate-400">System Uptime</div><div class="font-bold text-white">Up 6h 3m</div></div>
            </div>
          </div>
        </div>
      `;
    },

    performance: function () {
      const dlSpeed = netUnitMbps ? '48.6 Mbps' : '6.08 MB/s';
      const ulSpeed = netUnitMbps ? '12.4 Mbps' : '1.55 MB/s';
      return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-bold text-white">System &amp; Performance</div>
              <div class="text-[11px] text-slate-400">Live CPU, memory pressure, network throughput, thermal envelope, and APFS SSD health.</div>
            </div>
            <button type="button" id="toggleBatteryPreview" class="px-3 py-1.5 rounded-lg bg-[#1B1F27] border border-white/10 text-[11px] font-semibold text-safe hover:border-safe/40">
              ${showMacBookBattery ? 'MacBook Mode (Battery Shown)' : 'Desktop Mac Mode (Click for MacBook)'}
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-3">
              <div class="flex items-center gap-3.5">
                <div class="relative w-14 h-14 flex items-center justify-center shrink-0">
                  <svg class="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#262B36" stroke-width="6"></circle>
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#35C98A" stroke-width="6" stroke-linecap="round" stroke-dasharray="163" stroke-dashoffset="14"></circle>
                  </svg>
                  <div class="absolute text-center leading-none">
                    <div class="text-sm font-bold text-white">90</div>
                    <div class="text-[7.5px] text-slate-400">Vitality</div>
                  </div>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-white">Apple Silicon Mac</span>
                    <span class="text-[9.5px] px-2 py-0.5 rounded-full bg-safe/15 text-safe font-semibold">● Live</span>
                  </div>
                  <div class="text-[10.5px] text-slate-400 mt-0.5">Apple Silicon (arm64) • macOS 15+</div>
                  <div class="text-[10.5px] text-cyanAccent mt-1">8 Cores • Up 6h 3m • <span class="text-safe">Optimal</span></div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 text-[10.5px]">
                <div class="p-2 rounded-lg bg-[#232833]"><div class="text-[9.5px] text-slate-400">Load Avg (1m / 5m / 15m)</div><div class="font-mono font-bold text-white">1.88 • 2.23 • 2.14</div></div>
                <div class="p-2 rounded-lg bg-[#232833]"><div class="text-[9.5px] text-slate-400">Physical RAM</div><div class="font-mono font-bold text-white">16 GB</div></div>
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-cyanAccent">CPU Load &amp; Live Activity</span>
                <span class="text-sm font-bold font-mono text-white">21%</span>
              </div>
              <div class="h-2 rounded-full bg-[#262B36] flex overflow-hidden">
                <div class="bg-cyanAccent" style="width:14%"></div>
                <div class="bg-brand" style="width:7%"></div>
              </div>
              <div class="text-[10px] text-slate-400">● User 14% &nbsp; ● System 7% &nbsp; ● Idle 79%</div>
              <div class="flex items-end gap-1 h-9 pt-1">
                ${[10,12,11,14,12,11,13,12,15,11,14,13,12,16,24,21,19,21].map(function (v) { return `<div class="flex-1 rounded-full bg-cyanAccent/85" style="height:${Math.max(16, v * 3)}%"></div>`; }).join('')}
              </div>
              <div class="flex justify-between text-[10px] text-slate-400 font-mono"><span>48s Rolling Activity</span><span>Avg 11% • Peak 28%</span></div>
            </div>

            <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-cyanAccent">Memory (RAM)</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full bg-amberAccent/15 text-amberAccent font-semibold">Pressure: Moderate • 81%</span>
              </div>
              <div class="text-sm font-bold font-mono text-white">12.89 GB / 16 GB</div>
              <div class="h-2 rounded-full bg-[#262B36] flex gap-0.5 overflow-hidden">
                <div class="bg-cyanAccent" style="width:50%"></div>
                <div class="bg-brand" style="width:13%"></div>
                <div class="bg-amberAccent" style="width:18%"></div>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px]">
                <div class="p-1.5 rounded-md bg-[#232833]"><div class="text-slate-400">App</div><div class="font-mono font-bold">8.20 GB</div></div>
                <div class="p-1.5 rounded-md bg-[#232833]"><div class="text-slate-400">Wired</div><div class="font-mono font-bold">2.04 GB</div></div>
                <div class="p-1.5 rounded-md bg-[#232833]"><div class="text-slate-400">Comp.</div><div class="font-mono font-bold">2.65 GB</div></div>
                <div class="p-1.5 rounded-md bg-[#232833]"><div class="text-slate-400">Free</div><div class="font-mono font-bold text-safe">3.11 GB</div></div>
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-safe">Live Network Throughput</span>
                <div class="inline-flex rounded-lg bg-[#14171D] p-0.5 border border-white/10 text-[9.5px] font-semibold">
                  <button type="button" data-net-unit="mbps" class="px-2 py-0.5 rounded-md ${netUnitMbps ? 'bg-brand text-white' : 'text-slate-400'}">Mbps</button>
                  <button type="button" data-net-unit="mbs" class="px-2 py-0.5 rounded-md ${!netUnitMbps ? 'bg-brand text-white' : 'text-slate-400'}">MB/s</button>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="p-2.5 rounded-lg bg-[#232833]">
                  <div class="text-[9.5px] text-slate-400">Download</div>
                  <div class="font-mono font-bold text-safe mt-0.5">↓ ${dlSpeed}</div>
                </div>
                <div class="p-2.5 rounded-lg bg-[#232833]">
                  <div class="text-[9.5px] text-slate-400">Upload</div>
                  <div class="font-mono font-bold text-cyanAccent mt-0.5">↑ ${ulSpeed}</div>
                </div>
              </div>
              <div class="flex items-center justify-between text-[10px] text-slate-400">
                <span>SSD S.M.A.R.T.: <strong class="text-safe">Verified</strong></span>
                <span>TRIM: <strong class="text-white">Enabled</strong></span>
              </div>
            </div>
          </div>

          ${showMacBookBattery ? `
            <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-safe/30 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="text-xs font-bold text-safe">Battery Health &amp; Optimization (MacBook Only)</div>
                <div class="text-[11px] text-slate-400 mt-0.5">96% Max Capacity • 118 / 1,000 rated cycles • 5,420 / 5,640 mAh • 31.2°C • Charging 67W</div>
              </div>
              <span class="text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-safe/15 text-safe">Condition: Normal</span>
            </div>
          ` : ''}
        </div>
      `;
    },

    smart_scan: function () {
      return listScreen(
        'Smart Scan',
        'Full 7-area deep cleanup check across your Mac with Trash-first protection.',
        '7 Areas Ready',
        'bg-brand/15 text-brand',
        [
          { name: 'System Junk & Logs', meta: 'User logs, diagnostic reports & temp files', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '2.1 MB' },
          { name: 'Application Cache', meta: 'Rebuildable browser & app web caches', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '37.0 MB' },
          { name: 'Developer Cleanup', meta: 'Xcode, Android Studio, Gradle, VS Code & Cursor', tag: 'Dev Suite', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '1.46 GB' },
          { name: 'App Leftovers & Aging Downloads', meta: 'Orphaned containers & 30d+ Downloads', tag: 'Review', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '421.0 MB' }
        ],
        'Run Smart Scan'
      );
    },

    recommendations: function () {
      return listScreen(
        'Recommendations',
        'Highest-impact safe cleanup suggestions ranked automatically for your Mac.',
        '4 Suggestions',
        'bg-safe/15 text-safe',
        [
          { name: 'Clean Developer Caches', meta: 'Android Studio, Xcode DerivedData & IDE caches', tag: 'High Impact', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '1.46 GB' },
          { name: 'Sweep App Leftovers', meta: 'Orphaned support files from uninstalled apps', tag: '100% Safe', tagCls: 'bg-safe/15 text-safe', size: '332.1 MB' },
          { name: 'Archive Aging Downloads', meta: 'Files in ~/Downloads older than 30 days', tag: 'Zero Loss', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '88.9 MB' },
          { name: 'Clear Application Cache', meta: 'Rebuildable app caches in ~/Library/Caches', tag: 'Safe', tagCls: 'bg-brand/15 text-brand', size: '37.0 MB' }
        ],
        'Apply Safe Picks'
      );
    },

    system_junk: function () {
      return listScreen(
        'System Junk',
        'User-level logs, crash reports, and temporary files (SIP boundaries strictly respected).',
        '2.1 MB Found',
        'bg-safe/15 text-safe',
        [
          { name: '~/Library/Logs', meta: 'App & system diagnostic log files', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '1.2 MB' },
          { name: 'DiagnosticReports', meta: 'Historical .ips crash & spin reports', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '640 KB' },
          { name: 'Temporary Build Items', meta: 'Stale user temporary files', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '260 KB' }
        ],
        'Clean System Junk'
      );
    },

    app_cache: function () {
      return listScreen(
        'Application Cache',
        'Reclaim stale app caches without signing you out or losing settings.',
        '37 MB Found',
        'bg-cyanAccent/15 text-cyanAccent',
        [
          { name: 'Google Chrome & Safari Cache', meta: 'Cached web assets & media tiles', tag: 'Browser', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '18.4 MB' },
          { name: 'Slack & Discord Media Cache', meta: 'Downloaded channel images & previews', tag: 'Chat Apps', tagCls: 'bg-brand/15 text-brand', size: '11.2 MB' },
          { name: 'Spotify & Creative Caches', meta: 'Temporary audio & canvas render caches', tag: 'Media', tagCls: 'bg-safe/15 text-safe', size: '7.4 MB' }
        ],
        'Clear Selected Caches'
      );
    },

    dev_cleanup: function () {
      return listScreen(
        'Developer Cleanup',
        'Reclaim gigabytes across Xcode, Android Studio, Gradle, VS Code, Cursor, SwiftPM, Python & Docker.',
        '1.46 GB Found',
        'bg-brand/15 text-brand',
        [
          { name: 'Android Studio & Gradle', meta: '~/.gradle/caches & Android build artifacts', tag: 'Android', tagCls: 'bg-safe/15 text-safe', size: '307.8 MB' },
          { name: 'Xcode DerivedData & Previews', meta: '~/Library/Developer/Xcode/DerivedData', tag: 'Xcode', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '289.6 MB' },
          { name: 'VS Code, Cursor & AI IDEs', meta: 'Editor caches, extensions & workspace caches', tag: 'IDEs', tagCls: 'bg-brand/15 text-brand', size: '246.6 MB' },
          { name: 'Docker, Node & Project Build Folders', meta: 'Untouched node_modules, .venv, target & images', tag: 'Build Cache', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '616.0 MB' }
        ],
        'Clean Developer Data'
      );
    },

    ai_models: function () {
      return listScreen(
        'AI & LLM Models',
        'Inspect bulky local model weights across Ollama, LM Studio, and Hugging Face.',
        'Local Model Scan',
        'bg-roseAccent/15 text-roseAccent',
        [
          { name: 'llama3.1:8b-instruct-q4_K_M', meta: '~/.ollama/models/blobs • Last used 41d ago', tag: 'Ollama', tagCls: 'bg-brand/15 text-brand', size: '4.92 GB' },
          { name: 'qwen2.5-coder-7b.gguf', meta: '~/.cache/lm-studio/models • Last used 18d ago', tag: 'LM Studio', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '4.18 GB' },
          { name: 'whisper-small-mlx', meta: '~/.cache/huggingface/hub • Cached shards', tag: 'Hugging Face', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '442.0 MB' }
        ],
        'Move Unused to Trash'
      );
    },

    leftovers: function () {
      return listScreen(
        'App Leftovers',
        'Orphaned Library files left behind after uninstalling apps.',
        '332.1 MB Found',
        'bg-safe/15 text-safe',
        [
          { name: 'OldVideoEditor Support Files', meta: '~/Library/Application Support (App removed)', tag: 'Orphaned', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '186.2 MB' },
          { name: 'LegacyVPN Helper Container', meta: '~/Library/Containers (App removed)', tag: 'Orphaned', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '104.5 MB' },
          { name: 'TrialDesignApp Saved State', meta: '~/Library/Saved Application State', tag: 'Orphaned', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '41.4 MB' }
        ],
        'Sweep Leftovers'
      );
    },

    large_files: function () {
      return listScreen(
        'Large Files',
        'Find oversized videos, archives, and disk images with custom MB/GB thresholds.',
        'Custom Threshold',
        'bg-amberAccent/15 text-amberAccent',
        [
          { name: 'WWDC_Keynote_4K_Cut.mov', meta: '~/Movies • Last opened 94 days ago', tag: 'Video', tagCls: 'bg-danger/15 text-danger', size: '5.42 GB' },
          { name: 'macOS_Installer_Archive.zip', meta: '~/Downloads • Last opened 120 days ago', tag: 'Archive', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '3.68 GB' },
          { name: 'Dataset_Backup.tar.gz', meta: '~/Documents • Last opened 63 days ago', tag: 'Archive', tagCls: 'bg-brand/15 text-brand', size: '2.10 GB' }
        ],
        'Review in Finder'
      );
    },

    installers: function () {
      return listScreen(
        'Installers & DMGs',
        'Spot forgotten .dmg, .pkg, and .zip installers sitting in Downloads and Desktop.',
        'Installer Hunter',
        'bg-cyanAccent/15 text-cyanAccent',
        [
          { name: 'Docker-AppleSilicon.dmg', meta: '~/Downloads • Installed in /Applications', tag: 'Installed', tagCls: 'bg-safe/15 text-safe', size: '1.48 GB' },
          { name: 'Xcode_CommandLineTools.pkg', meta: '~/Downloads • Older installer package', tag: 'PKG', tagCls: 'bg-brand/15 text-brand', size: '1.12 GB' },
          { name: 'Blender-arm64.dmg', meta: '~/Downloads • Installed in /Applications', tag: 'Installed', tagCls: 'bg-safe/15 text-safe', size: '842.0 MB' }
        ],
        'Trash Old Installers'
      );
    },

    downloads_aging: function () {
      const visible = dlItems.filter(function (d) { return d.status === 'active' && d.days >= dlAgeFilter; });
      const totalMB = visible.reduce(function (acc, d) { return acc + d.mb; }, 0);
      return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-bold text-white">Downloads Aging</div>
              <div class="text-[11px] text-slate-400">Spot stale files in <span class="font-mono text-amberAccent">~/Downloads</span> and auto-archive them into <span class="font-mono text-slate-300">Archive/YYYY-MM</span>.</div>
            </div>
            <div class="flex items-center gap-1.5">
              ${[30, 60, 90].map(function (d) {
                return `<button type="button" data-dl-age="${d}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold ${dlAgeFilter === d ? 'bg-amberAccent text-slate-950' : 'bg-[#1B1F27] text-slate-300 border border-white/10'}">${d}d+</button>`;
              }).join('')}
            </div>
          </div>

          <div class="space-y-2">
            ${visible.length === 0
              ? `<div class="p-6 rounded-xl bg-[#1B1F27] border border-white/[0.07] text-center text-xs text-safe">Downloads folder is tidy! ${dlArchivedCount > 0 ? '(' + dlArchivedCount + ' archived to ~/Downloads/Archive/2026-12)' : ''} <button type="button" id="resetDownloadsBtn" class="underline text-brand ml-1">Reset Demo</button></div>`
              : visible.map(function (d) {
                  return `
                    <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07] flex items-center justify-between gap-3 text-xs">
                      <div class="min-w-0">
                        <div class="font-semibold text-white truncate">${d.name}</div>
                        <div class="text-[10px] font-mono text-slate-400 mt-0.5">${d.kind} • ${d.days} days old</div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        <span class="font-mono text-slate-300">${d.mb.toFixed(1)} MB</span>
                        <button type="button" data-archive-dl="${d.id}" class="px-2.5 py-1 rounded-lg bg-amberAccent/15 hover:bg-amberAccent/25 text-amberAccent text-[10px] font-semibold">Archive</button>
                      </div>
                    </div>
                  `;
                }).join('')
            }
          </div>

          <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs text-slate-300">Stale in view: <strong class="font-mono text-amberAccent">${totalMB.toFixed(1)} MB</strong></div>
            <button type="button" id="autoArchive60Btn" class="px-3.5 py-2 rounded-xl bg-amberAccent text-slate-950 font-bold text-xs hover:brightness-110 transition-all">
              Auto-Archive 60d+
            </button>
          </div>
        </div>
      `;
    },

    media: function () {
      const items = [
        { name: 'ProductLaunch_Hero.jpg', type: 'photos', meta: 'JPG • 4032 × 3024', size: '7.8 MB' },
        { name: 'AppDemo_Recording.mov', type: 'videos', meta: 'MOV • 1080p 60fps', size: '39.9 MB' },
        { name: 'Sunset_Landscape.png', type: 'photos', meta: 'PNG • 5184 × 3456', size: '6.4 MB' },
        { name: 'Podcast_Intro_Mix.m4a', type: 'audio', meta: 'M4A • 256 kbps', size: '5.8 MB' }
      ];
      const filtered = activeMediaFilter === 'all' ? items : items.filter(function (i) { return i.type === activeMediaFilter; });
      return `
        <div class="space-y-3.5">
          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="p-2.5 sm:p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">Photos</div>
              <div class="text-sm sm:text-base font-bold font-mono text-roseAccent mt-0.5">109.1 MB</div>
            </div>
            <div class="p-2.5 sm:p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">Videos</div>
              <div class="text-sm sm:text-base font-bold font-mono text-danger mt-0.5">39.9 MB</div>
            </div>
            <div class="p-2.5 sm:p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07]">
              <div class="text-[10px] text-slate-400">Audio</div>
              <div class="text-sm sm:text-base font-bold font-mono text-safe mt-0.5">5.8 MB</div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            ${[
              { k: 'all', l: 'All' },
              { k: 'photos', l: 'Photos' },
              { k: 'videos', l: 'Videos' },
              { k: 'audio', l: 'Audio' }
            ].map(function (tab) {
              return `<button type="button" data-media-filter="${tab.k}" class="px-3 py-1 rounded-lg text-[11px] font-semibold ${activeMediaFilter === tab.k ? 'bg-brand text-white' : 'bg-[#1B1F27] text-slate-300 border border-white/10'}">${tab.l}</button>`;
            }).join('')}
          </div>

          <div class="space-y-2">
            ${filtered.map(function (item) {
              return `
                <div class="p-2.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] flex items-center justify-between gap-3 text-xs">
                  <div class="min-w-0">
                    <div class="font-semibold text-white truncate">${item.name}</div>
                    <div class="text-[10px] font-mono text-slate-400">${item.meta}</div>
                  </div>
                  <span class="font-mono font-bold text-white shrink-0">${item.size}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    },

    screenshots: function () {
      return listScreen(
        'Screenshot Cleaner',
        'Detect and clean macOS screenshots cluttering Desktop and Screenshots folders.',
        '64 Captures Found',
        'bg-roseAccent/15 text-roseAccent',
        [
          { name: 'Screenshot 2026-11-28 at 4.12 PM.png', meta: '~/Desktop • 2880 × 1800 Retina PNG', tag: 'Desktop', tagCls: 'bg-brand/15 text-brand', size: '4.2 MB' },
          { name: 'Screenshot 2026-11-19 at 11.04 AM.png', meta: '~/Desktop • 2560 × 1440 PNG', tag: 'Desktop', tagCls: 'bg-brand/15 text-brand', size: '3.1 MB' },
          { name: 'Screen Shot 2026-10-08.png', meta: '~/Pictures/Screenshots • Older than 30d', tag: '30d+ Old', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '2.8 MB' }
        ],
        'Clean Screenshots'
      );
    },

    similar_photos: function () {
      return listScreen(
        'Similar Photos',
        '100% on-device Apple Vision clustering catches burst shots and near-duplicates.',
        'Apple Vision AI',
        'bg-brand/15 text-brand',
        [
          { name: 'Burst Group #1 (6 photos)', meta: '98.4% visual match • Sharpest shot locked', tag: 'Keep Best', tagCls: 'bg-safe/15 text-safe', size: '34.2 MB' },
          { name: 'UI Screenshot Retakes (9 shots)', meta: '96.1% visual match • Latest kept', tag: 'Keep Best', tagCls: 'bg-safe/15 text-safe', size: '28.6 MB' },
          { name: 'Trip Sunset Series (5 photos)', meta: '94.8% visual match • Highest res locked', tag: 'Keep Best', tagCls: 'bg-safe/15 text-safe', size: '41.5 MB' }
        ],
        'Clean Similar Shots'
      );
    },

    duplicates: function () {
      return listScreen(
        'Duplicate Finder',
        'Exact SHA-256 hash verification with automatic original-copy lock protection.',
        '3.64 GB Exact Dupes',
        'bg-safe/15 text-safe',
        [
          { name: 'Client_Presentation_Final.key (3 copies)', meta: 'SHA-256 verified • Original locked in Documents', tag: 'Original Locked', tagCls: 'bg-safe/15 text-safe', size: '1.42 GB' },
          { name: 'Design_Assets_Kit.zip (2 copies)', meta: 'SHA-256 verified • Duplicate in Downloads', tag: 'Original Locked', tagCls: 'bg-safe/15 text-safe', size: '1.28 GB' },
          { name: 'Invoice_Archive.pdf (4 copies)', meta: 'SHA-256 verified • Duplicates in Desktop', tag: 'Original Locked', tagCls: 'bg-safe/15 text-safe', size: '940.0 MB' }
        ],
        'Trash Exact Duplicates'
      );
    },

    mapper: function () {
      return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-bold text-white">Storage Mapper</div>
              <div class="text-[11px] text-slate-400">Interactive Treemap, Sunburst &amp; Folder Explorer — click any folder to drill down.</div>
            </div>
            <div class="flex items-center gap-1.5 text-[10.5px]">
              <span class="px-2.5 py-1 rounded-lg bg-cyanAccent text-white font-semibold">Treemap</span>
              <span class="px-2.5 py-1 rounded-lg bg-[#1B1F27] text-slate-300 border border-white/10">Sunburst</span>
              <span class="px-2.5 py-1 rounded-lg bg-[#1B1F27] text-slate-300 border border-white/10">Folder List</span>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
            <div class="p-2.5 rounded-xl bg-[#1B1F27] border border-white/[0.07]"><div class="text-slate-400 text-[10px]">Volume Total</div><div class="font-mono font-bold text-white">245.11 GB</div></div>
            <div class="p-2.5 rounded-xl bg-[#1B1F27] border border-white/[0.07]"><div class="text-slate-400 text-[10px]">Volume Used</div><div class="font-mono font-bold text-white">186.84 GB</div></div>
            <div class="p-2.5 rounded-xl bg-[#1B1F27] border border-white/[0.07]"><div class="text-slate-400 text-[10px]">Available</div><div class="font-mono font-bold text-safe">58.27 GB</div></div>
            <div class="p-2.5 rounded-xl bg-[#1B1F27] border border-white/[0.07]"><div class="text-slate-400 text-[10px]">Applications</div><div class="font-mono font-bold text-brand">9.86 GB</div></div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-[1fr_195px] gap-3">
            <div class="grid grid-cols-12 gap-1.5 h-48 sm:h-56">
              <div class="col-span-5 rounded-xl bg-teal-600/85 p-3"><div class="text-xs font-bold text-white">Applications</div><div class="text-[10px] font-mono text-white/80">9.86 GB</div></div>
              <div class="col-span-4 rounded-xl bg-indigo-500/85 p-3"><div class="text-xs font-bold text-white">Developer</div><div class="text-[10px] font-mono text-white/80">9.71 GB</div></div>
              <div class="col-span-3 grid grid-rows-3 gap-1.5">
                <div class="row-span-2 rounded-xl bg-amber-600/85 p-2.5"><div class="text-xs font-bold text-white">Media</div><div class="text-[10px] font-mono text-white/80">4.73 GB</div></div>
                <div class="rounded-lg bg-emerald-600/85 p-1.5"><div class="text-[9.5px] font-bold text-white truncate">Docs</div><div class="text-[9px] font-mono text-white/80">1.02 GB</div></div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2 text-[11px]">
              <div class="font-bold text-slate-300 flex justify-between"><span>Home Folder</span><span class="text-slate-500 font-mono">17 items</span></div>
              ${[
                { name: 'Applications', sz: '9.86 GB', dot: 'bg-teal-400' },
                { name: 'Developer', sz: '9.71 GB', dot: 'bg-indigo-400' },
                { name: 'Media', sz: '4.73 GB', dot: 'bg-amber-400' },
                { name: 'Documents', sz: '1.02 GB', dot: 'bg-emerald-400' },
                { name: 'Downloads', sz: '88.9 MB', dot: 'bg-rose-400' }
              ].map(function (f) {
                return `
                  <div class="flex items-center justify-between py-1 border-b border-white/[0.05] last:border-0">
                    <span class="flex items-center gap-1.5 text-slate-200"><span class="w-2 h-2 rounded-full ${f.dot}"></span>${f.name}</span>
                    <span class="font-mono text-slate-400 text-[10px]">${f.sz}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    },

    growth: function () {
      return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-bold text-white">Growth &amp; Snapshots</div>
              <div class="text-[11px] text-slate-400">See which folders grew since your last baseline and inspect local APFS snapshots.</div>
            </div>
            <span class="text-[10.5px] font-mono px-2.5 py-1 rounded-lg bg-brand/15 text-brand font-semibold">Baseline Saved</span>
          </div>

          <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2 text-xs">
            <div class="text-[10px] font-bold tracking-wider text-brand mb-1">WHAT GREW RECENTLY?</div>
            ${[
              { name: 'Xcode & Developer', sz: '9.71 GB', diff: '+124.6 MB', cls: 'bg-amberAccent/15 text-amberAccent' },
              { name: 'Library Caches', sz: '128.6 MB', diff: '+72.2 MB', cls: 'bg-amberAccent/15 text-amberAccent' },
              { name: 'Downloads', sz: '88.9 MB', diff: '+12.8 MB', cls: 'bg-amberAccent/15 text-amberAccent' },
              { name: 'Applications', sz: '9.86 GB', diff: 'Stable', cls: 'bg-white/5 text-slate-400' }
            ].map(function (row) {
              return `
                <div class="flex items-center justify-between py-1.5 border-b border-white/[0.06] last:border-0">
                  <span class="font-medium text-white">${row.name}</span>
                  <div class="flex items-center gap-3">
                    <span class="font-mono text-slate-400 text-[11px]">${row.sz}</span>
                    <span class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md ${row.cls} w-20 text-center">${row.diff}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.07] space-y-2">
            <div class="flex items-center justify-between text-xs font-bold text-white">
              <span>Local APFS &amp; Time Machine Snapshots</span>
              <span class="text-[10.5px] text-cyanAccent font-mono">0 found</span>
            </div>
            <div class="p-2.5 rounded-lg bg-safe/10 border border-safe/25 text-[11px] text-safe font-medium">
              ✓ No hidden local Time Machine / APFS snapshots are currently occupying space.
            </div>
          </div>
        </div>
      `;
    },

    cloud: function () {
      return listScreen(
        'Cloud Storage',
        'Free local SSD space by evicting downloaded iCloud Drive files while keeping cloud copies safe.',
        'Cloud Safe',
        'bg-cyanAccent/15 text-cyanAccent',
        [
          { name: 'iCloud Drive / Video Projects', meta: 'Synced to iCloud • Local copy evictable', tag: 'Cloud Copy OK', tagCls: 'bg-safe/15 text-safe', size: '4.62 GB' },
          { name: 'iCloud Drive / Archive Docs', meta: 'Synced to iCloud • Last opened 88d ago', tag: 'Cloud Copy OK', tagCls: 'bg-safe/15 text-safe', size: '1.35 GB' }
        ],
        'Evict Local Copies'
      );
    },

    external: function () {
      return listScreen(
        'External Drives',
        'Remove hidden .DS_Store, ._AppleDouble, and .Trashes clutter on USB-C drives before ejecting.',
        '1 Drive Mounted',
        'bg-safe/15 text-safe',
        [
          { name: 'SanDisk Extreme 1TB (APFS)', meta: '412 GB free • 84 hidden metadata files', tag: 'USB-C 10Gbps', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '248.4 MB' },
          { name: 'External .Trashes Folder', meta: 'Deleted items still occupying external SSD space', tag: 'Reclaimable', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '1.86 GB' }
        ],
        'Clean & Prepare Eject'
      );
    },

    uninstaller: function () {
      return listScreen(
        'App Uninstaller',
        'Remove third-party apps completely along with their ~/Library caches, plists, and support files.',
        '64 Apps Indexed',
        'bg-brand/15 text-brand',
        [
          { name: 'Docker Desktop.app', meta: 'App bundle + 4 support folders & caches', tag: 'Complete Bundle', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '2.94 GB' },
          { name: 'Android Studio.app', meta: 'App bundle + Library caches & preferences', tag: 'Complete Bundle', tagCls: 'bg-brand/15 text-brand', size: '2.48 GB' }
        ],
        'Uninstall Selected'
      );
    },

    startup: function () {
      return listScreen(
        'Startup Manager',
        'Audit Login Items and LaunchAgents to keep your Mac boot times snappy.',
        '5 Startup Items',
        'bg-amberAccent/15 text-amberAccent',
        [
          { name: 'Adobe Creative Cloud Helper', meta: '~/Library/LaunchAgents • Runs at login', tag: 'Enabled', tagCls: 'bg-amberAccent/15 text-amberAccent', size: '184 MB RAM' },
          { name: 'Dropbox Updater Agent', meta: '~/Library/LaunchAgents • Background sync', tag: 'Enabled', tagCls: 'bg-cyanAccent/15 text-cyanAccent', size: '92 MB RAM' }
        ],
        'Optimize Startup'
      );
    },

    browser_cleanup: function () {
      return listScreen(
        'Browser Cleanup',
        'Clear Safari, Chrome, Firefox, and Brave caches while keeping passwords, bookmarks & logins untouched.',
        '4 Browsers Ready',
        'bg-cyanAccent/15 text-cyanAccent',
        [
          { name: 'Google Chrome Cache', meta: 'Web cache & code cache (passwords safe)', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '412.0 MB' },
          { name: 'Firefox Web Cache', meta: 'Cached images & scripts (bookmarks safe)', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '268.4 MB' },
          { name: 'Brave & Safari Caches', meta: 'Service workers & media cache', tag: 'Safe', tagCls: 'bg-safe/15 text-safe', size: '194.2 MB' }
        ],
        'Clean Browser Caches'
      );
    },

    history: function () {
      return listScreen(
        'Cleanup History',
        'Audit past cleanup runs and restore trashed items back to their original folder via native Finder restore.',
        'Native Finder Restore',
        'bg-safe/15 text-safe',
        [
          { name: 'Developer Cleanup Run #1', meta: 'Today • 1 item moved to Trash', tag: 'Restore', tagCls: 'bg-brand/15 text-brand', size: '35.2 MB' },
          { name: 'Smart Scan Sweep', meta: 'Last week • 42 items moved to Trash', tag: 'Restore', tagCls: 'bg-brand/15 text-brand', size: '1.24 GB' }
        ],
        'Restore via Finder'
      );
    },

    menubar_popover: function () {
      const visibleApps = menuBarApps.filter(function (a) { return !quitApps.has(a.id); });
      const dlSpeed = netUnitMbps ? '8.1 Kbps' : '1.0 KB/s';
      const ulSpeed = netUnitMbps ? '8.1 Kbps' : '1.0 KB/s';
      return `
        <div class="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5 items-start">
          <!-- Authentic Diskoon Menu Bar Popover -->
          <div class="mx-auto w-full max-w-[300px] rounded-2xl bg-[#161921] border border-white/15 p-3.5 space-y-2.5 popover-shadow">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <img src="${cfg.iconPath}" alt="Diskoon" class="w-7 h-7 rounded-full border border-white/15" />
                <div class="leading-tight">
                  <div class="text-xs font-bold text-white">Diskoon</div>
                  <div class="text-[10px] text-slate-400">My Mac</div>
                </div>
              </div>
              <span class="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white">
                <span class="w-1.5 h-1.5 rounded-full bg-safe"></span> Score 90
              </span>
            </div>

            <div class="p-2.5 rounded-xl bg-[#1E222B] border border-white/[0.07]">
              <div class="flex items-center justify-between text-[10.5px]">
                <span class="font-semibold text-cyanAccent">Macintosh HD</span>
                <span class="font-mono font-semibold text-slate-200">76% used</span>
              </div>
              <div class="mt-1 flex items-baseline justify-between">
                <div><span class="text-base font-extrabold font-mono text-white">58.27 GB</span> <span class="text-[10px] text-slate-400">available</span></div>
                <span class="text-[9.5px] font-mono text-slate-400">186.84 / 245.11 GB</span>
              </div>
              <div class="mt-2 h-1.5 rounded-full bg-[#2B303C] overflow-hidden"><div class="h-full bg-brand rounded-full" style="width:76%"></div></div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div class="p-2.5 rounded-xl bg-[#1E222B] border border-white/[0.07]">
                <div class="text-[10px] text-slate-400 font-semibold">Memory</div>
                <div class="text-sm font-bold font-mono text-white mt-0.5">12.19 GB</div>
                <div class="text-[9.5px] text-slate-400">of 16 GB (76%)</div>
              </div>
              <div class="p-2.5 rounded-xl bg-[#1E222B] border border-white/[0.07]">
                <div class="text-[10px] text-slate-400 font-semibold">CPU Load</div>
                <div class="text-sm font-bold font-mono text-white mt-0.5">19%</div>
                <div class="text-[9.5px] text-slate-400">8 cores • Nominal</div>
              </div>
            </div>

            <div class="p-2.5 rounded-xl bg-[#1E222B] border border-white/[0.07] flex items-center justify-between gap-2">
              <div class="flex items-center gap-3 text-[10px]">
                <div><div class="text-slate-400">Download</div><div class="font-mono font-bold text-white"><span class="text-safe">↓</span> ${dlSpeed}</div></div>
                <div><div class="text-slate-400">Upload</div><div class="font-mono font-bold text-white"><span class="text-cyanAccent">↑</span> ${ulSpeed}</div></div>
              </div>
              <div class="inline-flex rounded-lg bg-[#14171D] p-0.5 border border-white/10 text-[9.5px] font-semibold shrink-0">
                <button type="button" data-net-unit="mbps" class="px-2 py-0.5 rounded-md ${netUnitMbps ? 'bg-brand text-white' : 'text-slate-400'}">Mbps</button>
                <button type="button" data-net-unit="mbs" class="px-2 py-0.5 rounded-md ${!netUnitMbps ? 'bg-brand text-white' : 'text-slate-400'}">MB/s</button>
              </div>
            </div>

            <div class="p-2.5 rounded-xl bg-[#1E222B] border border-white/[0.07] space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-[10.5px] font-bold text-white">Top Resource Apps</span>
                <div class="inline-flex rounded-lg bg-[#14171D] p-0.5 border border-white/10 text-[9.5px] font-semibold">
                  <button type="button" data-app-metric="ram" class="px-2 py-0.5 rounded-md ${topAppMetric === 'ram' ? 'bg-brand text-white' : 'text-slate-400'}">RAM</button>
                  <button type="button" data-app-metric="cpu" class="px-2 py-0.5 rounded-md ${topAppMetric === 'cpu' ? 'bg-brand text-white' : 'text-slate-400'}">CPU</button>
                </div>
              </div>
              <div class="space-y-1.5 text-[10.5px]">
                ${visibleApps.length === 0
                  ? `<div class="py-2 text-center text-[10px] text-safe">All sample apps closed! <button type="button" id="resetMenuAppsBtn" class="underline text-brand ml-1">Reset</button></div>`
                  : visibleApps.map(function (app) {
                      return `
                        <div class="flex items-center justify-between gap-2">
                          <span class="flex items-center gap-1.5 text-slate-200 truncate"><span class="w-1.5 h-1.5 rounded-full ${app.dot}"></span>${app.name}</span>
                          <div class="flex items-center gap-2 shrink-0">
                            <span class="font-mono text-slate-400 text-[10px]">${topAppMetric === 'ram' ? app.ram : app.cpu}</span>
                            <button type="button" data-quit-app="${app.id}" class="px-1.5 py-0.5 rounded bg-danger/15 hover:bg-danger/30 text-danger text-[9.5px] font-semibold">Quit</button>
                          </div>
                        </div>
                      `;
                    }).join('')
                }
              </div>
            </div>

            <button type="button" id="popoverQuickCleanBtn" class="w-full brand-gradient text-white text-[11px] font-semibold py-2 rounded-xl">✨ Quick Clean Junk</button>
          </div>

          <div class="space-y-3">
            <h3 class="text-sm sm:text-base font-bold text-white">Live Menu Bar Companion</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Monitor Macintosh HD free space, RAM, CPU, and live <strong class="text-white">Mbps / MB/s</strong> network speeds right from your macOS Menu Bar. Switch between <strong class="text-white">RAM</strong> and <strong class="text-white">CPU</strong> to spot heavy apps and safely <strong class="text-white">Quit</strong> them in one click.
            </p>
            <div class="p-3.5 rounded-xl bg-[#1B1F27] border border-white/[0.08] space-y-1.5 text-[11px] text-slate-300">
              <div>• Instant <span class="font-mono text-brand">Mbps | MB/s</span> speed toggle</div>
              <div>• Live Top Resource Apps with safe Quit</div>
              <div>• 1-click Quick Clean Junk &amp; Downloads Aging shortcut</div>
            </div>
          </div>
        </div>
      `;
    }
  };

  function buildSidebar() {
    const nav = document.getElementById('mockSidebarNav');
    if (!nav) return;
    nav.innerHTML =
      `<div class="flex items-center justify-between px-2 py-1">
        <div class="flex items-center gap-2">
          <img src="${cfg.iconPath}" alt="Diskoon" class="w-6 h-6 rounded-md" />
          <span class="text-xs font-bold tracking-wide text-white">Diskoon</span>
        </div>
      </div>` +
      data.sidebarSections.map(function (sec) {
        return `
          <div>
            <div class="px-2 mb-1 text-[9px] font-bold tracking-wider text-slate-500">${sec.heading}</div>
            <div class="space-y-0.5">
              ${sec.items.map(function (item) {
                return `
                  <button type="button" data-screen="${item.id}" class="sidebar-btn w-full flex items-start gap-2 px-2.5 py-1.5 rounded-lg text-slate-400 hover:bg-white/5 text-left transition-colors">
                    <i data-lucide="${item.icon}" class="w-3.5 h-3.5 shrink-0 mt-0.5"></i>
                    <span class="min-w-0 leading-tight">
                      <span class="block truncate">${item.label}</span>
                      ${item.sub ? `<span class="block text-[9.5px] font-mono text-slate-500 mt-0.5">${item.sub}</span>` : ''}
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
  }

  function findScreenLabel(id) {
    for (let i = 0; i < data.sidebarSections.length; i++) {
      const items = data.sidebarSections[i].items;
      for (let j = 0; j < items.length; j++) {
        if (items[j].id === id) return items[j].label;
      }
    }
    return 'Diskoon';
  }

  function renderScreen(key) {
    activeScreen = key;
    const container = document.getElementById('mockScreenContainer');
    if (!container || !screens[key]) return;
    container.innerHTML = screens[key]();

    const titleEl = document.getElementById('windowTitleText');
    if (titleEl) titleEl.textContent = findScreenLabel(key);

    document.querySelectorAll('.screen-tab').forEach(function (btn) {
      const active = btn.getAttribute('data-screen') === key;
      btn.className = active
        ? 'screen-tab shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all bg-brand text-white shadow-md shadow-brand/25 flex items-center gap-1.5'
        : 'screen-tab shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all bg-white dark:bg-card text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-brand/40 flex items-center gap-1.5';
    });

    document.querySelectorAll('.sidebar-btn').forEach(function (btn) {
      const active = btn.getAttribute('data-screen') === key;
      btn.classList.toggle('bg-brand/20', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('font-semibold', active);
      btn.classList.toggle('text-slate-400', !active);
    });

    bindScreenEvents(container);
    refreshIcons();
  }

  function bindScreenEvents(container) {
    const toast = window.DISKOON_TOAST || function () {};

    container.querySelectorAll('[data-jump-screen]').forEach(function (el) {
      el.addEventListener('click', function () {
        renderScreen(el.getAttribute('data-jump-screen'));
      });
    });

    container.querySelectorAll('[data-demo-action]').forEach(function (el) {
      el.addEventListener('click', function () {
        toast(el.getAttribute('data-demo-action') + ' — ready inside Diskoon for macOS!');
      });
    });

    const batToggle = document.getElementById('toggleBatteryPreview');
    if (batToggle) {
      batToggle.addEventListener('click', function () {
        showMacBookBattery = !showMacBookBattery;
        renderScreen('performance');
      });
    }

    container.querySelectorAll('[data-media-filter]').forEach(function (el) {
      el.addEventListener('click', function () {
        activeMediaFilter = el.getAttribute('data-media-filter');
        renderScreen('media');
      });
    });

    container.querySelectorAll('[data-net-unit]').forEach(function (el) {
      el.addEventListener('click', function () {
        netUnitMbps = el.getAttribute('data-net-unit') === 'mbps';
        renderScreen(activeScreen);
      });
    });

    container.querySelectorAll('[data-app-metric]').forEach(function (el) {
      el.addEventListener('click', function () {
        topAppMetric = el.getAttribute('data-app-metric');
        renderScreen('menubar_popover');
      });
    });

    container.querySelectorAll('[data-quit-app]').forEach(function (el) {
      el.addEventListener('click', function () {
        const id = el.getAttribute('data-quit-app');
        const app = menuBarApps.find(function (a) { return a.id === id; });
        quitApps.add(id);
        renderScreen('menubar_popover');
        if (app) toast('Gracefully quit ' + app.name + ' (freed ' + app.ram + ')');
      });
    });

    const resetMenuBtn = document.getElementById('resetMenuAppsBtn');
    if (resetMenuBtn) {
      resetMenuBtn.addEventListener('click', function () {
        quitApps.clear();
        renderScreen('menubar_popover');
      });
    }

    const popQuickClean = document.getElementById('popoverQuickCleanBtn');
    if (popQuickClean) {
      popQuickClean.addEventListener('click', function () {
        toast('Quick Clean moved junk safely to Trash!');
      });
    }

    container.querySelectorAll('[data-dl-age]').forEach(function (el) {
      el.addEventListener('click', function () {
        dlAgeFilter = Number(el.getAttribute('data-dl-age'));
        renderScreen('downloads_aging');
      });
    });

    container.querySelectorAll('[data-archive-dl]').forEach(function (el) {
      el.addEventListener('click', function () {
        const item = dlItems.find(function (d) { return d.id === el.getAttribute('data-archive-dl'); });
        if (item) {
          item.status = 'archived';
          dlArchivedCount += 1;
          renderScreen('downloads_aging');
          toast('Archived ' + item.name + ' → ~/Downloads/Archive/2026-12');
        }
      });
    });

    const autoArchive60Btn = document.getElementById('autoArchive60Btn');
    if (autoArchive60Btn) {
      autoArchive60Btn.addEventListener('click', function () {
        const targets = dlItems.filter(function (d) { return d.status === 'active' && d.days >= 60; });
        if (targets.length === 0) {
          toast('No remaining 60d+ files to archive.');
          return;
        }
        targets.forEach(function (d) { d.status = 'archived'; dlArchivedCount += 1; });
        renderScreen('downloads_aging');
        toast('Auto-archived ' + targets.length + ' files to ~/Downloads/Archive/2026-12');
      });
    }

    const resetDlBtn = document.getElementById('resetDownloadsBtn');
    if (resetDlBtn) {
      resetDlBtn.addEventListener('click', function () {
        dlItems.forEach(function (d) { d.status = 'active'; });
        dlArchivedCount = 0;
        renderScreen('downloads_aging');
      });
    }
  }

  function initPreview() {
    buildSidebar();
    const mockSidebar = document.getElementById('mockSidebar');
    const toggleBtn = document.getElementById('toggleMockSidebarBtn');

    if (toggleBtn && mockSidebar) {
      toggleBtn.addEventListener('click', function () {
        mockSidebar.classList.toggle('hidden');
        mockSidebar.classList.toggle('flex');
      });
    }

    document.querySelectorAll('[data-screen]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderScreen(btn.getAttribute('data-screen'));
        if (window.innerWidth < 768 && mockSidebar) {
          mockSidebar.classList.add('hidden');
          mockSidebar.classList.remove('flex');
        }
      });
    });

    const scanBtn = document.getElementById('mockScanBtn');
    if (scanBtn) {
      scanBtn.addEventListener('click', function () {
        renderScreen('smart_scan');
        if (window.DISKOON_TOAST) window.DISKOON_TOAST('Smart Scan ready inside Diskoon!');
      });
    }

    const cmdKBtn = document.getElementById('cmdKBtn');
    if (cmdKBtn) {
      cmdKBtn.addEventListener('click', function () {
        renderScreen('menubar_popover');
        if (window.DISKOON_TOAST) window.DISKOON_TOAST('Press ⌘K inside Diskoon to jump to any module.');
      });
    }

    const cpuSamples = [18, 21, 24, 19, 22, 20];
    let sampleIdx = 0;
    setInterval(function () {
      sampleIdx = (sampleIdx + 1) % cpuSamples.length;
      const el = document.getElementById('liveToolbarTelemetry');
      if (el) el.textContent = 'CPU ' + cpuSamples[sampleIdx] + '% • RAM 81% • 58.27 GB Free';
    }, 3200);

    renderScreen('dashboard');
  }

  window.DISKOON_PREVIEW = {
    init: initPreview,
    renderScreen: renderScreen
  };
})();
