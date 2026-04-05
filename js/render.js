// render.js — Builds meal cards from the meals array and injects them into #meal-grid

const TAG_LABELS = {
  breakfast:        'Breakfast',
  lunch:            'Lunch',
  dinner:           'Dinner',
  snack:            'Snack',
  'high-protein':   'High Protein',
  'quick-meal':     'Quick Meal',
  'budget-friendly':'Budget Friendly',
  'low-carb':       'Low Carb'
};

function formatDate(isoString) {
  const d = new Date(isoString + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function buildTagHTML(tags) {
  return tags
    .map(t => `<span class="tag tag--${t}">${TAG_LABELS[t] || t}</span>`)
    .join('');
}

function buildCardHTML(meal) {
  const photoHTML = meal.photo
    ? `<img class="card-photo" src="${meal.photo}" alt="${meal.name}" loading="lazy" onerror="this.outerHTML='<div class=\\'card-photo-placeholder\\'>🍽</div>'">`
    : `<div class="card-photo-placeholder">🍽</div>`;

  const n = meal.nutrition;

  return `
    ${photoHTML}
    <div class="card-body">
      <div class="card-meta">
        ${buildTagHTML(meal.tags)}
        <time class="card-date" datetime="${meal.date}">${formatDate(meal.date)}</time>
      </div>
      <h3 class="card-title">${meal.name}</h3>
      <p class="card-desc">${meal.description}</p>
      <ul class="nutrition">
        <li><span>Calories</span><strong>${n.calories} kcal</strong></li>
        <li><span>Protein</span><strong>${n.protein} g</strong></li>
        <li><span>Carbs</span><strong>${n.carbs} g</strong></li>
        <li><span>Fat</span><strong>${n.fat} g</strong></li>
      </ul>
    </div>
  `;
}

function renderCards(mealsArray) {
  const grid = document.getElementById('meal-grid');
  const noResults = document.getElementById('no-results');

  grid.innerHTML = '';

  if (!mealsArray || mealsArray.length === 0) {
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;

  mealsArray.forEach((meal, i) => {
    const article = document.createElement('article');
    article.className = 'meal-card';
    article.dataset.tags = meal.tags.join(' ');
    article.style.setProperty('--i', i);
    article.innerHTML = buildCardHTML(meal);
    grid.appendChild(article);
  });
}

function renderStats(mealsArray) {
  const container = document.getElementById('about-stats');
  if (!container || !mealsArray || mealsArray.length === 0) return;

  const count = mealsArray.length;
  const avgCalories = Math.round(
    mealsArray.reduce((sum, m) => sum + m.nutrition.calories, 0) / count
  );
  const avgProtein = Math.round(
    mealsArray.reduce((sum, m) => sum + m.nutrition.protein, 0) / count
  );

  container.innerHTML = `
    <div class="stat-item">
      <div class="stat-label">Meals cooked</div>
      <div class="stat-value">${count}</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">Avg. calories</div>
      <div class="stat-value">${avgCalories} <span class="stat-unit">kcal</span></div>
    </div>
    <div class="stat-item">
      <div class="stat-label">Avg. protein</div>
      <div class="stat-value">${avgProtein} <span class="stat-unit">g</span></div>
    </div>
  `;
}
