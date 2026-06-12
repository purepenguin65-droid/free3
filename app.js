const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const suggestions = document.getElementById("suggestions");
const quickTags = document.getElementById("quickTags");
const regionGrid = document.getElementById("regionGrid");
const welcome = document.getElementById("welcome");
const results = document.getElementById("results");
const noResults = document.getElementById("noResults");
const noResultsText = document.getElementById("noResultsText");
const backBtn = document.getElementById("backBtn");
const regionName = document.getElementById("regionName");
const regionDesc = document.getElementById("regionDesc");
const attractionsList = document.getElementById("attractionsList");
const extrasList = document.getElementById("extrasList");
const extrasPanel = document.getElementById("extrasPanel");
const selectionBar = document.getElementById("selectionBar");
const selectionCount = document.getElementById("selectionCount");
const buildRouteBtn = document.getElementById("buildRouteBtn");
const clearSelectionBtn = document.getElementById("clearSelectionBtn");
const routePanel = document.getElementById("routePanel");
const routeTitle = document.getElementById("routeTitle");
const routeSummary = document.getElementById("routeSummary");
const routeDays = document.getElementById("routeDays");
const routeEmpty = document.getElementById("routeEmpty");

const POPULAR = ["서울", "부산", "제주", "경주", "전주", "강릉"];

let currentRegionKey = null;
let selectedPlaces = new Set();
let selectedRestaurantKeys = new Set();
let expandedPanels = new Set();
let routeBuilt = false;

function placeKey(type, id) {
  return `${type}-${id}`;
}

function mkRestKey(pk, idx) {
  return `${pk}-${idx}`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "★".repeat(full);
  if (half) stars += "½";
  return stars;
}

function hideAllViews() {
  welcome.hidden = true;
  results.hidden = true;
  noResults.hidden = true;
}

function resetSelection() {
  selectedPlaces = new Set();
  selectedRestaurantKeys = new Set();
  expandedPanels = new Set();
  routeBuilt = false;
}

function showWelcome() {
  hideAllViews();
  welcome.hidden = false;
  currentRegionKey = null;
  resetSelection();
}

function updateSelectionBar() {
  const main = [...selectedPlaces].filter((k) => k.startsWith("a-")).length;
  const extra = [...selectedPlaces].filter((k) => k.startsWith("e-")).length;
  const rCount = selectedRestaurantKeys.size;
  selectionCount.textContent = `명소 ${main} · 기타 ${extra} · 맛집 ${rCount}곳 선택`;
  buildRouteBtn.disabled = selectedPlaces.size === 0;
  selectionBar.hidden = false;
}

function togglePlace(pk) {
  if (selectedPlaces.has(pk)) {
    selectedPlaces.delete(pk);
    [...selectedRestaurantKeys].forEach((k) => {
      if (k.startsWith(`${pk}-`)) selectedRestaurantKeys.delete(k);
    });
    expandedPanels.delete(pk);
  } else {
    selectedPlaces.add(pk);
    expandedPanels.add(pk);
  }
  routeBuilt = false;
  renderRegionContent();
}

function toggleRestaurant(pk, idx) {
  const rk = mkRestKey(pk, idx);
  if (selectedRestaurantKeys.has(rk)) {
    selectedRestaurantKeys.delete(rk);
  } else {
    selectedRestaurantKeys.add(rk);
    selectedPlaces.add(pk);
    expandedPanels.add(pk);
  }
  routeBuilt = false;
  renderRegionContent();
}

function renderPlaceItem(place, pk, badgeLabel, badgeClass) {
  const checked = selectedPlaces.has(pk);
  const expanded = checked || expandedPanels.has(pk);
  const address = getPlaceMeta(currentRegionKey, place.name).address;

  return `
    <li class="attraction-select-item ${checked ? "selected" : ""}">
      <div class="attraction-select-row">
        <label class="select-check">
          <input type="checkbox" class="place-check" data-pk="${pk}" ${checked ? "checked" : ""} />
        </label>
        <div class="rank-badge ${badgeClass}">${badgeLabel}</div>
        <div class="attraction-body">
          <div class="attraction-top">
            <h4>${place.name}</h4>
            <span class="category-tag">${place.category}</span>
          </div>
          <p class="attraction-desc">${place.description}</p>
          <div class="attraction-meta">
            <span class="meta-item">⏱ ${place.duration}</span>
            ${address ? `<span class="meta-item">📍 ${address}</span>` : ""}
          </div>
        </div>
        <button type="button" class="toggle-restaurants-btn" data-pk="${pk}" aria-expanded="${expanded}">
          맛집 ${place.restaurants.length}
        </button>
      </div>
      <div class="restaurant-select-panel" data-panel="${pk}" ${expanded ? "" : "hidden"}>
        <p class="restaurant-select-hint">맛집을 선택하면 동선에 포함됩니다</p>
        <ul class="restaurant-select-list">
          ${place.restaurants
            .map(
              (r, i) => `
            <li>
              <label class="restaurant-select-item ${selectedRestaurantKeys.has(mkRestKey(pk, i)) ? "selected" : ""}">
                <input type="checkbox" class="restaurant-check" data-pk="${pk}" data-idx="${i}"
                  ${selectedRestaurantKeys.has(mkRestKey(pk, i)) ? "checked" : ""} />
                <div class="restaurant-select-body">
                  <div class="restaurant-top">
                    <strong>${r.name}</strong>
                    <span class="rating">${renderStars(r.rating)} ${r.rating}</span>
                  </div>
                  <span class="restaurant-cuisine">${r.cuisine} · ${r.specialty}</span>
                  <span class="restaurant-distance">📍 ${getPlaceMeta(currentRegionKey, r.name).address || r.distance}</span>
                </div>
              </label>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    </li>
  `;
}

function bindPlaceListEvents(container) {
  container.querySelectorAll(".place-check").forEach((cb) => {
    cb.addEventListener("change", () => togglePlace(cb.dataset.pk));
  });

  container.querySelectorAll(".restaurant-check").forEach((cb) => {
    cb.addEventListener("change", () => toggleRestaurant(cb.dataset.pk, Number(cb.dataset.idx)));
  });

  container.querySelectorAll(".toggle-restaurants-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pk = btn.dataset.pk;
      if (expandedPanels.has(pk)) expandedPanels.delete(pk);
      else expandedPanels.add(pk);
      renderRegionContent();
    });
  });
}

function renderRegionContent() {
  if (!currentRegionKey) return;
  const region = REGIONS[currentRegionKey];

  attractionsList.innerHTML = region.attractions
    .map((a) => renderPlaceItem(a, placeKey("a", a.rank), a.rank, ""))
    .join("");
  bindPlaceListEvents(attractionsList);

  const extras = region.extras || [];
  if (extras.length > 0) {
    extrasPanel.hidden = false;
    extrasList.innerHTML = extras
      .map((e, i) => renderPlaceItem(e, placeKey("e", i), "+", "extra-badge"))
      .join("");
    bindPlaceListEvents(extrasList);
  } else {
    extrasPanel.hidden = true;
  }

  updateSelectionBar();

  if (routeBuilt) {
    renderBuiltRoute();
  } else {
    routePanel.hidden = true;
    routeEmpty.hidden = false;
  }
}

function showRegion(regionKey) {
  const region = REGIONS[regionKey];
  if (!region) return;

  if (currentRegionKey !== regionKey) {
    resetSelection();
  }

  currentRegionKey = regionKey;
  hideAllViews();
  results.hidden = false;

  regionName.textContent = region.name;
  regionDesc.textContent = region.description;

  renderRegionContent();
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderBuiltRoute() {
  const route = buildRouteFromSelection(currentRegionKey, selectedPlaces, selectedRestaurantKeys);
  routeEmpty.hidden = true;

  if (!route) {
    routePanel.hidden = true;
    routeEmpty.hidden = false;
    return;
  }

  routePanel.hidden = false;
  routeTitle.textContent = route.title;
  routeSummary.textContent = route.summary;

  routeDays.innerHTML = route.days
    .map(
      (day) => `
      <div class="route-day">
        <h4 class="route-day-label">${day.label}</h4>
        <ol class="route-steps">
          ${day.steps
            .map((step) => {
              const icon = step.type === "restaurant" ? "🍽 " : step.type === "extra" ? "✦ " : "";
              return `
            <li class="route-step ${step.type === "restaurant" ? "route-step-food" : ""} ${step.type === "extra" ? "route-step-extra" : ""}">
              <div class="route-step-time">${step.time}</div>
              <div class="route-step-body">
                <div class="route-step-header">
                  <strong>${icon}${step.place}</strong>
                  ${step.address ? `<span class="route-step-address">📍 ${step.address}</span>` : ""}
                </div>
                <p>${step.note}</p>
                ${step.duration !== "—" ? `<span class="route-step-duration">⏱ ${step.duration}</span>` : ""}
              </div>
            </li>
          `;
            })
            .join("")}
        </ol>
      </div>
    `
    )
    .join("");
}

function buildRoute() {
  if (selectedPlaces.size === 0) return;
  routeBuilt = true;
  renderBuiltRoute();
  routePanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showNoResults(query) {
  hideAllViews();
  noResults.hidden = false;
  noResultsText.textContent = `"${query}"에 해당하는 지역을 찾지 못했어요.`;
}

function selectRegion(name) {
  const key = findRegionKey(name);
  if (!key) return;
  searchInput.value = REGIONS[key].name;
  clearBtn.hidden = false;
  hideSuggestions();
  showRegion(key);
}

function hideSuggestions() {
  suggestions.hidden = true;
  suggestions.innerHTML = "";
}

function updateSuggestions(query) {
  const matches = searchRegions(query);
  if (!query.trim() || matches.length === 0) {
    hideSuggestions();
    return;
  }

  suggestions.innerHTML = matches
    .slice(0, 6)
    .map(
      (r) => `
      <li>
        <button type="button" data-region="${r.name}">
          <strong>${r.name}</strong>
          <span>${r.description}</span>
        </button>
      </li>
    `
    )
    .join("");
  suggestions.hidden = false;

  suggestions.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => selectRegion(btn.dataset.region));
  });
}

function handleSearch() {
  const query = searchInput.value.trim();
  clearBtn.hidden = !query;

  if (!query) {
    showWelcome();
    hideSuggestions();
    return;
  }

  updateSuggestions(query);

  const matches = searchRegions(query);
  if (matches.length === 1) {
    showRegion(findRegionKey(matches[0].name));
  } else if (matches.length > 1) {
    showWelcome();
  } else {
    showNoResults(query);
    hideSuggestions();
  }
}

function initQuickTags() {
  quickTags.innerHTML = POPULAR.map(
    (name) => `<button type="button" class="quick-tag" data-region="${name}">${name}</button>`
  ).join("");

  quickTags.querySelectorAll(".quick-tag").forEach((btn) => {
    btn.addEventListener("click", () => selectRegion(btn.dataset.region));
  });
}

function initRegionGrid() {
  regionGrid.innerHTML = getAllRegionNames()
    .map(
      (name) => `
      <button type="button" class="region-card" data-region="${name}">
        <span class="region-card-name">${name}</span>
        <span class="region-card-desc">${REGIONS[name].description.slice(0, 28)}...</span>
      </button>
    `
    )
    .join("");

  regionGrid.querySelectorAll(".region-card").forEach((btn) => {
    btn.addEventListener("click", () => selectRegion(btn.dataset.region));
  });
}

searchInput.addEventListener("input", handleSearch);
searchInput.addEventListener("focus", () => {
  if (searchInput.value.trim()) updateSuggestions(searchInput.value);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const matches = searchRegions(searchInput.value);
    if (matches.length >= 1) selectRegion(matches[0].name);
  }
  if (e.key === "Escape") {
    hideSuggestions();
    searchInput.blur();
  }
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearBtn.hidden = true;
  hideSuggestions();
  showWelcome();
  searchInput.focus();
});

backBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearBtn.hidden = true;
  hideSuggestions();
  showWelcome();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

buildRouteBtn.addEventListener("click", buildRoute);

clearSelectionBtn.addEventListener("click", () => {
  resetSelection();
  renderRegionContent();
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-box")) hideSuggestions();
});

initQuickTags();
initRegionGrid();
