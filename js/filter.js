// filter.js — Tag filtering and keyword search. Depends on render.js and window.allMeals.

var filter = (function () {
  var activeTag = 'all';
  var searchTerm = '';

  // All tags shown in the filter bar, in display order
  var FILTER_TAGS = [
    { slug: 'all',              label: 'All' },
    { slug: 'breakfast',        label: 'Breakfast' },
    { slug: 'lunch',            label: 'Lunch' },
    { slug: 'dinner',           label: 'Dinner' },
    { slug: 'snack',            label: 'Snack' },
    { slug: 'high-protein',     label: 'High Protein' },
    { slug: 'quick-meal',       label: 'Quick Meal' },
    { slug: 'budget-friendly',  label: 'Budget Friendly' },
    { slug: 'low-carb',         label: 'Low Carb' }
  ];

  function applyFilters() {
    var result = window.allMeals;

    if (activeTag !== 'all') {
      result = result.filter(function (meal) {
        return meal.tags.includes(activeTag);
      });
    }

    if (searchTerm.length > 0) {
      var term = searchTerm.toLowerCase();
      result = result.filter(function (meal) {
        return (
          meal.name.toLowerCase().includes(term) ||
          meal.description.toLowerCase().includes(term) ||
          meal.tags.some(function (t) { return t.includes(term); })
        );
      });
    }

    renderCards(result);
  }

  function debounce(fn, delay) {
    var timer;
    return function () {
      clearTimeout(timer);
      timer = setTimeout(fn, delay);
    };
  }

  function buildTagButtons() {
    var container = document.getElementById('tag-filters');
    if (!container) return;

    // Only show tags that actually appear in the data (except 'all')
    var usedTags = new Set();
    (window.allMeals || []).forEach(function (meal) {
      meal.tags.forEach(function (t) { usedTags.add(t); });
    });

    FILTER_TAGS.forEach(function (tagDef) {
      if (tagDef.slug !== 'all' && !usedTags.has(tagDef.slug)) return;

      var btn = document.createElement('button');
      btn.className = 'tag-btn' + (tagDef.slug === 'all' ? ' active' : '');
      btn.dataset.tag = tagDef.slug;
      btn.textContent = tagDef.label;
      btn.addEventListener('click', function () {
        activeTag = tagDef.slug;
        // Update active state on all buttons
        container.querySelectorAll('.tag-btn').forEach(function (b) {
          b.classList.toggle('active', b.dataset.tag === activeTag);
        });
        applyFilters();
      });
      container.appendChild(btn);
    });
  }

  function init() {
    buildTagButtons();

    var searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    var onInput = debounce(function () {
      searchTerm = searchInput.value.trim();
      applyFilters();
    }, 250);

    searchInput.addEventListener('input', onInput);
  }

  return { init: init };
})();
