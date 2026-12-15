const recordsContainer = document.getElementById("records-container");
const searchInput = document.getElementById("search");
const heroSearchForm = document.getElementById("hero-search-form");
const heroSearchInput = document.getElementById("hero-search-input");
const categoryFilter = document.getElementById("category-filter");
const districtFilter = document.getElementById("district-filter");
const sortSelect = document.getElementById("sort");
const resetBtn = document.getElementById("reset-filters");

const favOnlyCheckbox = document.getElementById("fav-only-checkbox");
const navFavBtn = document.getElementById("nav-fav-btn");
const favCountEl = document.getElementById("fav-count");

const totalRecordsEl = document.getElementById("total-records");
const allRecordsCountEl = document.getElementById("all-records-count");
const statTotalEl = document.getElementById("stat-total");
const statKtmEl = document.getElementById("stat-ktm");
const statLalitpurEl = document.getElementById("stat-lalitpur");
const statBhaktapurEl = document.getElementById("stat-bhaktapur");

const categorySummaryEl = document.getElementById("category-summary");
const chartTitleEl = document.getElementById("chart-title");
const segButtons = document.querySelectorAll("[data-chart-mode]");

const reportForm = document.getElementById("report-form");
const formClearBtn = document.getElementById("form-clear-btn");
const formMessage = document.getElementById("form-message");
const themeToggleBtn = document.getElementById("theme-toggle");

const STORAGE_ORGS_KEY = "cleanKathmanduOrgs_v2";
const STORAGE_FAVS_KEY = "cleanKathmanduFavs_v2";
const STORAGE_THEME_KEY = "cleanKathmanduTheme";

let organizations = [];
let favourites = loadStorageArray(STORAGE_FAVS_KEY);
let showFavouritesOnly = false;
let chartMode = "category";

function loadStorageArray(key) {
    try {
        const parsed = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Theme persistence
function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
}

themeToggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(STORAGE_THEME_KEY, "light");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem(STORAGE_THEME_KEY, "dark");
    }
});

function updateStats() {
    const districtCounts = organizations.reduce((acc, org) => {
        acc[org.district] = (acc[org.district] || 0) + 1;
        return acc;
    }, {});

    statTotalEl.textContent = organizations.length;
    statKtmEl.textContent = districtCounts["Kathmandu"] || 0;
    statLalitpurEl.textContent = districtCounts["Lalitpur"] || 0;
    statBhaktapurEl.textContent = districtCounts["Bhaktapur"] || 0;

    allRecordsCountEl.textContent = organizations.length;
    favCountEl.textContent = favourites.length;
}

function updateResetVisibility() {
    const hasFilters =
        searchInput.value.trim() !== "" ||
        categoryFilter.value !== "all" ||
        districtFilter.value !== "all" ||
        sortSelect.value !== "default" ||
        showFavouritesOnly;

    resetBtn.hidden = !hasFilters;
}

function syncFavUI() {
    navFavBtn.setAttribute("aria-pressed", String(showFavouritesOnly));
    favOnlyCheckbox.checked = showFavouritesOnly;
}

// Insights bar chart computed using reduce()
function displayInsights() {
    const key = chartMode === "district" ? "district" : "category";
    chartTitleEl.textContent =
        chartMode === "district" ? "Organizations by District" : "Organizations by Category";

    const counts = organizations.reduce((acc, org) => {
        const label = org[key] || "Other";
        acc[label] = (acc[label] || 0) + 1;
        return acc;
    }, {});

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const maxCount = Math.max(...entries.map(([, count]) => count), 1);

    categorySummaryEl.innerHTML = entries
        .map(([label, count]) => {
            const pct = Math.round((count / maxCount) * 100);
            return `
                <div class="bar-row">
                    <span class="bar-label" title="${escapeHtml(label)}">${escapeHtml(label)}</span>
                    <div class="bar-track">
                        <div class="bar-fill" style="width: ${pct}%"></div>
                    </div>
                    <span class="bar-value">${count}</span>
                </div>
            `;
        })
        .join("");
}

function displayRecords() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const dist = districtFilter.value;
    const sort = sortSelect.value;

    let filtered = organizations.filter(org => {
        const text = `${org.name} ${org.location} ${org.district} ${org.category} ${org.type} ${org.description}`.toLowerCase();
        return (
            text.includes(q) &&
            (cat === "all" || org.category === cat) &&
            (dist === "all" || org.district === dist) &&
            (!showFavouritesOnly || favourites.includes(org.id))
        );
    });

    if (sort === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "name-desc") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === "district") {
        filtered.sort((a, b) => a.district.localeCompare(b.district) || a.name.localeCompare(b.name));
    } else {
        filtered.sort((a, b) => a.id - b.id);
    }

    totalRecordsEl.textContent = filtered.length;
    updateResetVisibility();
    syncFavUI();

    if (filtered.length === 0) {
        recordsContainer.innerHTML = `
            <div class="empty-state">
                ${showFavouritesOnly ? "No favourite organizations saved yet." : "No organizations match your filters."}
            </div>
        `;
        return;
    }

    recordsContainer.innerHTML = filtered
        .map(org => {
            const isFav = favourites.includes(org.id);
            return `
                <article class="org-card">
                    <div class="card-top">
                        <div class="card-pills">
                            <span class="pill-neutral">${escapeHtml(org.category)}</span>
                            <span class="pill-emerald">${escapeHtml(org.district)}</span>
                        </div>
                        <button
                            type="button"
                            class="fav-btn"
                            data-favourite="${org.id}"
                            aria-pressed="${isFav}"
                            aria-label="${isFav ? "Remove from favourites" : "Add to favourites"}"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                            </svg>
                        </button>
                    </div>

                    <h3 class="org-title">${escapeHtml(org.name)}</h3>
                    <p class="org-location">${escapeHtml(org.location)}</p>

                    <div class="card-divider"></div>

                    <p class="org-desc">${escapeHtml(org.description)}</p>

                    <div class="card-meta-row">
                        <span class="org-type-tag">${escapeHtml(org.type || "Organization")}</span>
                        <span class="org-status">Verified</span>
                    </div>
                </article>
            `;
        })
        .join("");
}

async function loadOrganizations() {
    try {
        const response = await fetch("./data.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        const savedOrgs = loadStorageArray(STORAGE_ORGS_KEY);

        organizations = [...data, ...savedOrgs];
        updateStats();
        displayRecords();
        displayInsights();
    } catch (error) {
        console.error("Error loading organizations:", error);
        recordsContainer.innerHTML = `<div class="empty-state">Unable to load data.json. Open via Live Server.</div>`;
    }
}

// Hero search & quick chips
heroSearchForm.addEventListener("submit", event => {
    event.preventDefault();
    searchInput.value = heroSearchInput.value.trim();
    displayRecords();
    document.getElementById("records").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".quick-chips").addEventListener("click", event => {
    const chip = event.target.closest(".quick-chip");
    if (!chip) return;

    searchInput.value = "";
    heroSearchInput.value = "";
    showFavouritesOnly = false;

    if (chip.dataset.quickDistrict) {
        districtFilter.value = chip.dataset.quickDistrict;
        categoryFilter.value = "all";
    } else if (chip.dataset.quickCategory) {
        categoryFilter.value = chip.dataset.quickCategory;
        districtFilter.value = "all";
    }

    displayRecords();
    document.getElementById("records").scrollIntoView({ behavior: "smooth" });
});

// Directory filters
searchInput.addEventListener("input", () => {
    heroSearchInput.value = searchInput.value;
    displayRecords();
});
categoryFilter.addEventListener("change", displayRecords);
districtFilter.addEventListener("change", displayRecords);
sortSelect.addEventListener("change", displayRecords);

favOnlyCheckbox.addEventListener("change", () => {
    showFavouritesOnly = favOnlyCheckbox.checked;
    displayRecords();
});

navFavBtn.addEventListener("click", () => {
    showFavouritesOnly = !showFavouritesOnly;
    displayRecords();
    if (showFavouritesOnly) {
        document.getElementById("records").scrollIntoView({ behavior: "smooth" });
    }
});

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    heroSearchInput.value = "";
    categoryFilter.value = "all";
    districtFilter.value = "all";
    sortSelect.value = "default";
    showFavouritesOnly = false;
    displayRecords();
});

// Favourites via event delegation
recordsContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-favourite]");
    if (!button) return;

    const id = Number(button.dataset.favourite);
    favourites = favourites.includes(id)
        ? favourites.filter(item => item !== id)
        : [...favourites, id];

    localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favourites));
    updateStats();
    displayRecords();
});

// Insights segmented control
segButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        chartMode = btn.dataset.chartMode;
        segButtons.forEach(b => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
        });
        displayInsights();
    });
});

// Add Organization form
reportForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("org-name").value.trim();
    const category = document.getElementById("org-category").value;
    const location = document.getElementById("org-location").value.trim();
    const district = document.getElementById("org-district").value;
    const description = document.getElementById("org-description").value.trim();

    if (!name || !category || !location || !district || !description) {
        formMessage.textContent = "Please fill in all required fields.";
        formMessage.className = "form-message is-error";
        return;
    }

    const newOrg = {
        id: Date.now(),
        name,
        location,
        district,
        category,
        type: "Community Listing",
        description
    };

    const savedOrgs = loadStorageArray(STORAGE_ORGS_KEY);
    savedOrgs.push(newOrg);
    localStorage.setItem(STORAGE_ORGS_KEY, JSON.stringify(savedOrgs));

    organizations.push(newOrg);
    updateStats();
    displayRecords();
    displayInsights();

    formMessage.textContent = `Saved "${name}" to directory.`;
    formMessage.className = "form-message is-success";
    reportForm.reset();
});

formClearBtn.addEventListener("click", () => {
    formMessage.textContent = "";
    formMessage.className = "form-message";
});

initTheme();
loadOrganizations();
