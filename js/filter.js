/**
 * INNOVAX SOLUTIONS — SECTOR SYSTEMS & INDUSTRY FILTERING
 * Real-time filter by category pills & live search box
 */

document.addEventListener('DOMContentLoaded', () => {
  initSectorFilter();
});

function initSectorFilter() {
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const searchInput = document.getElementById('system-search-input');
  const cards = document.querySelectorAll('[data-sector-card]');
  const resultsCount = document.getElementById('systems-count');
  const emptyState = document.getElementById('systems-empty-state');
  const clearBtn = document.getElementById('clear-filter-btn');

  if (cards.length === 0) return;

  let activeCategory = 'all';
  let searchQuery = '';

  const applyFilters = () => {
    let matchCount = 0;

    cards.forEach(card => {
      const category = card.getAttribute('data-category') || '';
      const textContent = (card.textContent || '').toLowerCase();

      const matchesCategory = (activeCategory === 'all' || category.toLowerCase() === activeCategory.toLowerCase());
      const matchesSearch = (!searchQuery || textContent.includes(searchQuery));

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        matchCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultsCount) {
      resultsCount.textContent = `${matchCount} System${matchCount === 1 ? '' : 's'}`;
    }

    if (emptyState) {
      emptyState.style.display = matchCount === 0 ? 'block' : 'none';
    }
  };

  // Button clicks
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter-btn');
      applyFilters();
    });
  });

  // Search input with debounce
  if (searchInput) {
    let debounceTimer = null;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = e.target.value.trim().toLowerCase();
        applyFilters();
      }, 150);
    });
  }

  // Clear filters
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach(b => {
        if (b.getAttribute('data-filter-btn') === 'all') b.classList.add('active');
        else b.classList.remove('active');
      });
      applyFilters();
    });
  }

  applyFilters();
}
