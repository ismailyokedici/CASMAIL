// app.js — Entry point. Fetches meal data, sorts it, and kicks everything off.

(function () {
  // Expose meals globally so filter.js can access it without re-fetching
  window.allMeals = [];

  fetch('data/meals.json')
    .then(function (res) {
      if (!res.ok) throw new Error('Could not load meals.json — status ' + res.status);
      return res.json();
    })
    .then(function (data) {
      // Sort newest first
      window.allMeals = (data.meals || []).sort(function (a, b) {
        return b.date.localeCompare(a.date);
      });

      renderCards(window.allMeals);
      renderStats(window.allMeals);
      filter.init(window.allMeals);
      insertQrUrl();
    })
    .catch(function (err) {
      console.error('Failed to load meals:', err);
      document.getElementById('meal-grid').innerHTML =
        '<p style="color:var(--text-muted);padding:2rem 0">Could not load meals. ' +
        'Make sure you are serving the site via a local server (e.g. VS Code Live Server).</p>';
    });

  function insertQrUrl() {
    var el = document.getElementById('qr-url');
    if (!el) return;
    var url = window.location.href.replace(/\/$/, '').replace(/\/index\.html$/, '');
    el.textContent = url;
    // Wrap in a link if it looks like a real URL (not file://)
    if (url.startsWith('http')) {
      var a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.textContent = url;
      el.textContent = '';
      el.appendChild(a);
    }
  }
})();
