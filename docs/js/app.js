(function () {
  const cfg = window.DISKOON_CONFIG;
  const data = window.DISKOON_DATA;

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function readStorage(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function writeStorage(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  // Toast helper exposed for preview.js
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toastText');
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('translate-y-4', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3000);
  }
  window.DISKOON_TOAST = showToast;

  // Theme Toggle
  const htmlEl = document.documentElement;
  const savedTheme = readStorage(cfg.themeStorageKey);
  if (savedTheme === 'light') {
    htmlEl.classList.remove('dark');
  } else {
    htmlEl.classList.add('dark');
  }
  document.getElementById('themeToggle').addEventListener('click', function () {
    const isDark = htmlEl.classList.toggle('dark');
    writeStorage(cfg.themeStorageKey, isDark ? 'dark' : 'light');
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn.addEventListener('click', function () {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Modules Directory (Search + Category Filter)
  let activeCat = 'all';
  const modulesGrid = document.getElementById('modulesGrid');
  const modulesEmpty = document.getElementById('modulesEmpty');
  const moduleSearch = document.getElementById('moduleSearch');

  function renderModules() {
    const q = moduleSearch.value.trim().toLowerCase();
    const filtered = data.modules.filter(function (m) {
      const matchCat = activeCat === 'all' || m.cat === activeCat;
      const matchQ = !q || m.title.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    modulesGrid.innerHTML = filtered.map(function (m) {
      return (
        '<button type="button" data-preview-module="' + m.screen + '" class="bento-card text-left rounded-2xl border border-slate-200/80 dark:border-white/[0.08] hover:border-brand/50 bg-white dark:bg-card p-5 flex flex-col justify-between cursor-pointer">' +
          '<div>' +
            '<div class="flex items-center justify-between gap-2 mb-3.5">' +
              '<span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/15 text-brand">' +
                '<i data-lucide="' + m.icon + '" class="h-5 w-5"></i>' +
              '</span>' +
              '<span class="rounded-full bg-slate-100 dark:bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">' + data.categoryLabels[m.cat] + '</span>' +
            '</div>' +
            '<h3 class="text-base font-bold text-slate-900 dark:text-white">' + m.title + '</h3>' +
            '<p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">' + m.desc + '</p>' +
          '</div>' +
          '<div class="mt-3 text-[11px] font-semibold text-brand flex items-center gap-1">Preview in App →</div>' +
        '</button>'
      );
    }).join('');

    modulesGrid.querySelectorAll('[data-preview-module]').forEach(function (card) {
      card.addEventListener('click', function () {
        window.DISKOON_PREVIEW.renderScreen(card.getAttribute('data-preview-module'));
        document.getElementById('preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    modulesEmpty.classList.toggle('hidden', filtered.length > 0);
    refreshIcons();
  }

  document.querySelectorAll('.cat-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCat = btn.getAttribute('data-cat');
      document.querySelectorAll('.cat-btn').forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('bg-brand', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('shadow-sm', active);
        b.classList.toggle('bg-white', !active);
        b.classList.toggle('dark:bg-card', !active);
        b.classList.toggle('text-slate-700', !active);
        b.classList.toggle('dark:text-slate-300', !active);
      });
      renderModules();
    });
  });

  moduleSearch.addEventListener('input', renderModules);
  document.getElementById('resetModuleSearch').addEventListener('click', function () {
    moduleSearch.value = '';
    document.querySelector('.cat-btn[data-cat="all"]').click();
  });

  // Space Estimator
  const MAX_GB = data.estimatorItems.reduce(function (s, i) { return s + i.gb; }, 0);
  const chipsWrap = document.getElementById('estimatorChips');

  function renderEstimator() {
    chipsWrap.innerHTML = data.estimatorItems.map(function (item) {
      const activeClasses = item.active
        ? 'border-brand bg-brand text-white shadow-sm'
        : 'border-slate-200 dark:border-white/12 bg-white dark:bg-obsidian/70 text-slate-700 dark:text-slate-200 hover:border-brand';
      return (
        '<button type="button" data-est-id="' + item.id + '" class="est-chip inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-all ' + activeClasses + '">' +
          '<span>' + item.label + '</span>' +
          '<span class="font-mono text-[11px] opacity-85">+' + item.gb.toFixed(1) + ' GB</span>' +
        '</button>'
      );
    }).join('');

    const selected = data.estimatorItems.filter(function (i) { return i.active; });
    const total = selected.reduce(function (s, i) { return s + i.gb; }, 0);
    const pct = Math.min(100, Math.max(4, (total / MAX_GB) * 100));

    document.getElementById('estimatorTotal').textContent = total.toFixed(1);
    document.getElementById('estimatorBar').style.width = pct.toFixed(1) + '%';
    document.getElementById('estimatorHint').textContent =
      selected.length === 0
        ? 'Select at least one category to estimate your cleanup.'
        : 'Across ' + selected.length + ' selected ' + (selected.length === 1 ? 'category' : 'categories') + ' • 100% Trash-reversible';
    document.getElementById('estimatorCtaText').textContent =
      total > 0 ? 'Reclaim ~' + total.toFixed(1) + ' GB Free' : 'Download Diskoon (.dmg)';

    chipsWrap.querySelectorAll('.est-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const id = chip.getAttribute('data-est-id');
        const found = data.estimatorItems.find(function (x) { return x.id === id; });
        if (found) {
          found.active = !found.active;
          renderEstimator();
        }
      });
    });
  }

  // FAQ Accordion
  function renderFaq() {
    const wrap = document.getElementById('faqList');
    if (!wrap) return;
    wrap.innerHTML = data.faqs.map(function (item) {
      return (
        '<div class="faq-item rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-card overflow-hidden">' +
          '<button type="button" class="faq-trigger flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-slate-900 dark:text-white" aria-expanded="' + String(item.open) + '">' +
            '<span>' + item.q + '</span>' +
            '<i data-lucide="chevron-down" class="faq-icon h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ' + (item.open ? 'rotate-180' : '') + '"></i>' +
          '</button>' +
          '<div class="faq-content ' + (item.open ? '' : 'hidden') + ' px-5 pb-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">' + item.a + '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const item = trigger.closest('.faq-item');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
        content.classList.toggle('hidden', expanded);
        icon.classList.toggle('rotate-180', !expanded);
      });
    });
  }

  // Download Modal
  const modal = document.getElementById('downloadModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const directDmgBtn = document.getElementById('directDmgBtn');
  const directDmgBtnText = document.getElementById('directDmgBtnText');
  const modalStatusBadge = document.getElementById('modalStatusBadge');
  const modalStatusDot = document.getElementById('modalStatusDot');
  const modalStatusLabel = document.getElementById('modalStatusLabel');
  const downloadModalTitle = document.getElementById('downloadModalTitle');
  const downloadModalDesc = document.getElementById('downloadModalDesc');

  directDmgBtn.href = cfg.dmgUrl;
  directDmgBtn.setAttribute('download', cfg.dmgFilename);

  let hasInitiatedDownload = false;

  function setModalState(downloaded) {
    if (!downloaded) {
      modalStatusBadge.className = 'inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-brand';
      modalStatusDot.className = 'h-1.5 w-1.5 rounded-full bg-brand';
      modalStatusLabel.textContent = 'Ready to Download • v' + cfg.version;
      downloadModalTitle.textContent = 'Download Diskoon for Mac';
      downloadModalDesc.textContent = 'Direct GitHub release for macOS 14 Sonoma, macOS 15 Sequoia & newer (Apple Silicon & Intel).';
      directDmgBtnText.textContent = 'Download ' + cfg.dmgFilename;
    } else {
      modalStatusBadge.className = 'inline-flex items-center gap-1.5 rounded-full bg-safe/15 px-2.5 py-0.5 text-[11px] font-semibold text-safe';
      modalStatusDot.className = 'h-1.5 w-1.5 rounded-full bg-safe';
      modalStatusLabel.textContent = 'Download Started • v' + cfg.version;
      downloadModalTitle.textContent = cfg.dmgFilename + ' is downloading';
      downloadModalDesc.textContent = 'Check your browser’s Downloads folder, then follow the quick steps below to install.';
      directDmgBtnText.textContent = 'Download Again (.dmg)';
    }
  }

  function openDownloadModal() {
    setModalState(hasInitiatedDownload);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeDownloadModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-download-trigger]').forEach(function (btn) {
    btn.addEventListener('click', openDownloadModal);
  });

  directDmgBtn.addEventListener('click', function () {
    hasInitiatedDownload = true;
    setModalState(true);
    showToast('Download started — check your Downloads folder.');
  });

  closeModalBtn.addEventListener('click', closeDownloadModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeDownloadModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeDownloadModal();
    }
  });

  // Boot
  window.DISKOON_PREVIEW.init();
  renderModules();
  renderEstimator();
  renderFaq();
  refreshIcons();
})();
