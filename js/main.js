/**
 * INNOVAX SOLUTIONS — CORE INTERACTIVE CONTROLS
 * Hydrates layout, manages sticky header + scroll progress, mega menus,
 * mobile drawer, interactive tabs/switchers, and module explorers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Ensure shared header/footer exist before attaching event listeners
  if (window.InnovaxComponents && typeof window.InnovaxComponents.hydrateLayout === 'function') {
    window.InnovaxComponents.hydrateLayout();
  }

  initStickyHeaderAndProgress();
  initMegaMenus();
  initMobileDrawer();
  initBackToTop();
  initTabsAndSwitchers();
  initModuleExplorer();
  initCopyButtons();
});

/* --- 1. Sticky Header & Top Scroll Progress Bar --- */
function initStickyHeaderAndProgress() {
  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const quickNav = document.getElementById('floating-quick-nav');

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (quickNav) {
      quickNav.classList.toggle('is-visible', scrollY > 360);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --- 2. Back to Top Button --- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --- 3. Mega Menus (Hover + Click + Keyboard Esc) --- */
function initMegaMenus() {
  const navItems = document.querySelectorAll('.nav-item[data-menu-trigger]');
  if (!navItems.length) return;

  let closeTimer = null;

  const closeAll = () => {
    navItems.forEach(item => {
      item.classList.remove('is-open');
      const trigger = item.querySelector('.nav-link');
      const wrapper = item.querySelector('.mega-menu-wrapper, .dropdown-menu-single');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (wrapper) wrapper.classList.remove('is-active');
    });
  };

  navItems.forEach(item => {
    const trigger = item.querySelector('.nav-link');
    const menuWrapper = item.querySelector('.mega-menu-wrapper, .dropdown-menu-single');
    if (!trigger || !menuWrapper) return;

    const openMenu = () => {
      clearTimeout(closeTimer);
      closeAll();
      item.classList.add('is-open');
      menuWrapper.classList.add('is-active');
      trigger.setAttribute('aria-expanded', 'true');
    };

    const scheduleClose = (delay = 180) => {
      closeTimer = setTimeout(() => {
        item.classList.remove('is-open');
        menuWrapper.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
      }, delay);
    };

    item.addEventListener('mouseenter', openMenu);
    item.addEventListener('mouseleave', () => scheduleClose(200));
    menuWrapper.addEventListener('mouseenter', openMenu);
    menuWrapper.addEventListener('mouseleave', () => scheduleClose(150));

    // Toggle on click on desktop so users can also pin/close with a click
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 1080) return;
      if (e.ctrlKey || e.metaKey) return;
      // Allow direct navigation when already open; open menu on first click
      if (!item.classList.contains('is-open')) {
        e.preventDefault();
        openMenu();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item') && !e.target.closest('.mega-menu-wrapper')) {
      closeAll();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/* --- 4. Mobile Navigation Drawer --- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-overlay');
  const closeBtn = document.getElementById('mobile-close');

  if (!drawer || !overlay) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('is-open', isOpen);
    overlay.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(isOpen));
  };

  if (toggleBtn) toggleBtn.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  overlay.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* --- 5. Generic Interactive Tabs & Preview Switchers --- */
function initTabsAndSwitchers() {
  // Tab groups using [data-tab-group] -> [data-tab-target] & [data-tab-panel]
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = group.querySelectorAll('[data-tab-panel]');
    if (!buttons.length || !panels.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');

        buttons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        panels.forEach(panel => {
          const match = panel.getAttribute('data-tab-panel') === target;
          panel.classList.toggle('active', match);
          panel.hidden = !match;
        });
      });
    });
  });

  // Expandable / clickable cards with [data-expand-card]
  document.querySelectorAll('[data-expand-card]').forEach(card => {
    card.addEventListener('click', (e) => {
      // Do not hijack clicks on inner links or buttons
      if (e.target.closest('a, button')) return;
      const wasExpanded = card.classList.contains('is-expanded');

      // Collapse siblings inside the same grid for tidy scanning
      const container = card.parentElement;
      if (container) {
        container.querySelectorAll('[data-expand-card].is-expanded').forEach(other => {
          if (other !== card) other.classList.remove('is-expanded');
        });
      }

      card.classList.toggle('is-expanded', !wasExpanded);
    });
  });
}

/* --- 6. EMS Hub Interactive 20-Module Explorer --- */
function initModuleExplorer() {
  const explorer = document.getElementById('module-explorer');
  if (!explorer) return;

  const filterBtns = explorer.querySelectorAll('[data-module-filter]');
  const searchInput = document.getElementById('module-search-input');
  const cards = explorer.querySelectorAll('[data-module-card]');
  const countEl = document.getElementById('module-visible-count');
  const emptyEl = document.getElementById('module-empty-state');

  let activeTier = 'all';
  let query = '';

  const apply = () => {
    let visible = 0;
    cards.forEach(card => {
      const tier = (card.getAttribute('data-tier') || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const matchTier = activeTier === 'all' || tier === activeTier;
      const matchQuery = !query || text.includes(query);

      const show = matchTier && matchQuery;
      card.style.display = show ? 'flex' : 'none';
      if (show) visible++;
    });

    if (countEl) {
      countEl.textContent = `${visible} of ${cards.length} modules shown`;
    }
    if (emptyEl) {
      emptyEl.style.display = visible === 0 ? 'block' : 'none';
    }
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTier = btn.getAttribute('data-module-filter').toLowerCase();
      apply();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      apply();
    });
  }

  apply();
}

/* --- 7. Copy-to-Clipboard Helpers (Trial Credentials, etc.) --- */
function initCopyButtons() {
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(targetEl.textContent.trim());
        btn.textContent = 'Copied ✓';
      } catch {
        btn.textContent = 'Selected';
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  });
}


document.querySelectorAll('.ems-gateway-card').forEach(function (card) {
  card.addEventListener('click', function (e) {
    if (e.target.closest('a')) return; // let the Explore button navigate
    if (window.matchMedia('(hover: none)').matches) {
      card.classList.toggle('is-open');
    }
  });
});