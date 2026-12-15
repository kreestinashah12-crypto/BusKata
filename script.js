const recordsContainer = document.getElementById("records-container");
const searchInput = document.getElementById("search");
const heroSearchForm = document.getElementById("hero-search-form");
const heroSearchInput = document.getElementById("hero-search-input");
const wasteFilter = document.getElementById("waste-filter");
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

const helperInput = document.getElementById("helper-input");
const helperChips = document.getElementById("helper-chips");
const helperResultEl = document.getElementById("helper-result");

const scheduleAreaTabsEl = document.getElementById("schedule-area-tabs");
const scheduleStatusBannerEl = document.getElementById("schedule-status-banner");
const scheduleWeekGridEl = document.getElementById("schedule-week-grid");
const scheduleMetaEl = document.getElementById("schedule-meta");
const scheduleForm = document.getElementById("schedule-form");
const scheduleFormMsg = document.getElementById("schedule-form-msg");
const toggleScheduleFormBtn = document.getElementById("toggle-schedule-form");
const scheduleFormPanel = document.getElementById("schedule-form-panel");

const categorySummaryEl = document.getElementById("category-summary");
const chartTitleEl = document.getElementById("chart-title");
const segButtons = document.querySelectorAll("[data-chart-mode]");

const reportForm = document.getElementById("report-form");
const formClearBtn = document.getElementById("form-clear-btn");
const formMessage = document.getElementById("form-message");
const themeToggleBtn = document.getElementById("theme-toggle");

const STORAGE_ORGS_KEY = "cleanKathmanduOrgs_v2";
const STORAGE_FAVS_KEY = "cleanKathmanduFavs_v2";
const STORAGE_SCHEDULES_KEY = "cleanKathmanduSchedules_v1";
const STORAGE_ACTIVE_SCHED_KEY = "cleanKathmanduActiveSchedule_v1";
const STORAGE_THEME_KEY = "cleanKathmanduTheme";

const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const DEFAULT_SCHEDULE = {
    id: "ratopul-observed",
    area: "Ratopul",
    district: "Kathmandu",
    days: [1, 4], // Monday & Thursday
    note: "Direct field observation: Monday & Thursday pickup with limited public dustbins along the route. Keep waste sealed indoors until collection morning.",
    observed: true
};

const WASTE_GUIDES = [
    {
        id: "organic",
        title: "Kitchen & Food Scraps",
        streamLabel: "Wet / Biodegradable (Green Bin)",
        streamClass: "stream-wet",
        matchWasteType: "Organic / Kitchen",
        keywords: ["food", "kitchen", "vegetable", "fruit", "banana", "peel", "rice", "dal", "tea", "leaves", "compost", "organic", "wet", "leftover"],
        summary: "Separate vegetable peels, fruit scraps, tea leaves, and cooked leftovers from dry plastic or paper so they can be composted instead of rotting in landfills.",
        howToSort: "Drain excess liquid first, then place in a dedicated covered green bucket or rooftop compost bin.",
        gapTip: "With a 3-day gap between pickups (like Ratopul's Mon/Thu route), sprinkle dry leaves, sawdust, or shredded newspaper on top to stop odor and keep stray animals away."
    },
    {
        id: "plastic",
        title: "Plastic Bottles, Containers & Clean Bags",
        streamLabel: "Dry / Recyclable (Blue Bin)",
        streamClass: "stream-dry",
        matchWasteType: "Plastic & Paper",
        keywords: ["plastic", "bottle", "pet", "bag", "wrapper", "container", "jug", "milk", "packaging", "polythene"],
        summary: "Clean PET bottles, shampoo containers, and dry plastics have real recycling value in Kathmandu Valley when kept separate from wet kitchen waste.",
        howToSort: "Empty and quickly rinse bottles, crush them flat to save space, and store them in a dry sack or blue bin.",
        gapTip: "Because clean dry plastic doesn't smell, you can hold it for 1–2 weeks and hand it directly to a recycler like Khaalisisi or Doko Recyclers instead of mixing it into street pickup."
    },
    {
        id: "paper",
        title: "Paper, Newspapers & Cardboard",
        streamLabel: "Dry / Recyclable (Blue Bin)",
        streamClass: "stream-dry",
        matchWasteType: "Plastic & Paper",
        keywords: ["paper", "cardboard", "box", "newspaper", "book", "notebook", "carton", "magazine", "receipt"],
        summary: "Dry newspapers, delivery boxes, and office paper are among the easiest materials to recycle across Kathmandu, Lalitpur, and Bhaktapur.",
        howToSort: "Flatten cardboard boxes, remove heavy plastic tape, and keep paper completely dry (wet or oil-soaked paper cannot be recycled).",
        gapTip: "Stack flat in a dry corner indoors and bundle once a month for local recyclers or community 3R groups like WEPCO, Khaalisisi, or Doko Recyclers."
    },
    {
        id: "glass-metal",
        title: "Glass Bottles, Jars & Metal Cans",
        streamLabel: "Dry / Recyclable (Blue Bin)",
        streamClass: "stream-dry",
        matchWasteType: "Metal & Glass",
        keywords: ["glass", "jar", "tin", "can", "metal", "aluminum", "steel", "beer", "soda", "broken glass"],
        summary: "Intact glass jars and aluminum or tin cans are recyclable. Broken glass is a major injury risk for Kathmandu waste workers if tossed loose in thin bags.",
        howToSort: "Rinse jars and cans. If glass is broken, wrap it tightly in thick newspaper or a cardboard box and clearly label it 'Broken Glass'.",
        gapTip: "Store separately from soft bags and hand intact glass/metal to recyclers like Khaalisisi, WEPCO, or Doko Recyclers."
    },
    {
        id: "ewaste",
        title: "E-Waste, Phones, Cables & Chargers",
        streamLabel: "Special / E-Waste Drop-Off",
        streamClass: "stream-ewaste",
        matchWasteType: "E-Waste",
        keywords: ["ewaste", "e-waste", "electronic", "phone", "mobile", "charger", "cable", "laptop", "computer", "earphone", "tv", "keyboard", "mouse", "adapter"],
        summary: "Old electronics contain heavy metals (lead, mercury, cadmium) that leach into soil and rivers if thrown in regular household garbage.",
        howToSort: "Never put electronics in wet or regular municipal bags. Wipe personal data from phones/laptops and collect cables and devices in one box.",
        gapTip: "Hold e-waste indoors until you have a small box, then schedule a pickup or drop-off with a dedicated e-waste recycler like Doko Recyclers (Sanothimi, Bhaktapur)."
    },
    {
        id: "hazardous",
        title: "Batteries, CFL Bulbs & Expired Medicine",
        streamLabel: "Hazardous — Keep Separate",
        streamClass: "stream-hazard",
        matchWasteType: "Policy & Guidance",
        keywords: ["battery", "batteries", "bulb", "cfl", "tube", "medicine", "paint", "chemical", "thermometer", "aerosol", "hazard"],
        summary: "Batteries, fluorescent bulbs, and chemicals can spark fires in collection trucks or contaminate groundwater at transfer stations like Teku.",
        howToSort: "Tape the terminals of used batteries, place unbroken CFL bulbs back in cardboard sleeves, and store in a clearly labeled sealed container away from children.",
        gapTip: "Do not mix into regular Mon/Thu household bags. Contact municipal Environment Management (KMC) or recycling advocacy groups for safe disposal guidance."
    },
    {
        id: "residual",
        title: "Sanitary Waste, Diapers & Soiled Wrappers",
        streamLabel: "Residual / Non-Recyclable",
        streamClass: "stream-residual",
        matchWasteType: "Household",
        keywords: ["diaper", "sanitary", "pad", "tissue", "mask", "dust", "sweep", "cigarette", "styrofoam", "chip packet", "mixed", "residual"],
        summary: "Multi-layer foil wrappers, diapers, and soiled tissues cannot currently be composted or recycled and must go to regular household collection.",
        howToSort: "Wrap sanitary items securely in paper before placing them in a tied residual bag so collectors handle them safely.",
        gapTip: "Keep sealed indoors until your area's scheduled pickup morning — avoid leaving loose bags on streets where there are no public dustbins."
    }
];

let organizations = [];
let favourites = loadStorageArray(STORAGE_FAVS_KEY);
let customSchedules = loadStorageArray(STORAGE_SCHEDULES_KEY);
let activeScheduleId = localStorage.getItem(STORAGE_ACTIVE_SCHED_KEY) || DEFAULT_SCHEDULE.id;
let activeGuideId = "organic";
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

function defaultWasteTypesForCategory(category) {
    switch (category) {
        case "Recycling & 3R":
            return ["Plastic & Paper", "Metal & Glass"];
        case "Community & Composting":
            return ["Organic / Kitchen", "Plastic & Paper"];
        case "Advocacy & Conservation":
            return ["Policy & Guidance"];
        case "Municipal Management":
            return ["Household", "Organic / Kitchen"];
        default:
            return ["Household", "Organic / Kitchen"];
    }
}

// ==========================================================================
// Theme Persistence
// ==========================================================================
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

// ==========================================================================
// Waste Helper ("What do I do with this?")
// ==========================================================================
function renderWasteHelper(guideId, matchedQuery = "") {
    activeGuideId = guideId;
    const guide = WASTE_GUIDES.find(item => item.id === guideId) || WASTE_GUIDES[0];

    helperChips.querySelectorAll(".helper-chip").forEach(btn => {
        const active = btn.dataset.wasteGuide === guide.id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
    });

    const matchingOrgs = organizations.filter(org =>
        Array.isArray(org.wasteTypes) && org.wasteTypes.includes(guide.matchWasteType)
    );
    const previewOrgs = matchingOrgs.slice(0, 3);

    const queryNote = matchedQuery
        ? `<span class="pill-neutral">Matched for "${escapeHtml(matchedQuery)}"</span>`
        : "";

    helperResultEl.innerHTML = `
        <div class="helper-result-grid">
            <div>
                <div class="stream-header">
                    <span class="stream-badge ${guide.streamClass}">${escapeHtml(guide.streamLabel)}</span>
                    ${queryNote}
                </div>
                <h3 class="helper-item-title">${escapeHtml(guide.title)}</h3>
                <p class="helper-summary">${escapeHtml(guide.summary)}</p>

                <div class="helper-tips">
                    <div class="tip-row">
                        <span class="tip-label">Sort</span>
                        <span class="tip-text">${escapeHtml(guide.howToSort)}</span>
                    </div>
                    <div class="tip-row">
                        <span class="tip-label">Storage</span>
                        <span class="tip-text">${escapeHtml(guide.gapTip)}</span>
                    </div>
                </div>
            </div>

            <div class="helper-matches">
                <div class="helper-matches-head">
                    <h4>Local services</h4>
                    <span class="pill-emerald">${matchingOrgs.length} ${matchingOrgs.length === 1 ? "match" : "matches"}</span>
                </div>
                <div class="helper-org-list">
                    ${previewOrgs.length > 0
                        ? previewOrgs
                              .map(
                                  org => `
                            <div class="helper-org-item">
                                <div>
                                    <div class="helper-org-name">${escapeHtml(org.name)}</div>
                                    <div class="helper-org-loc">${escapeHtml(org.location)}</div>
                                </div>
                                <span class="pill-neutral">${escapeHtml(org.district)}</span>
                            </div>
                        `
                              )
                              .join("")
                        : `<div class="helper-org-loc">Loading services...</div>`
                    }
                </div>
                <button type="button" class="helper-link-btn" data-filter-waste="${escapeHtml(guide.matchWasteType)}">
                    View all ${matchingOrgs.length} in directory &rarr;
                </button>
            </div>
        </div>
    `;
}

helperChips.addEventListener("click", event => {
    const chip = event.target.closest(".helper-chip");
    if (!chip) return;
    helperInput.value = "";
    renderWasteHelper(chip.dataset.wasteGuide);
});

helperInput.addEventListener("input", () => {
    const q = helperInput.value.trim().toLowerCase();
    if (!q) {
        renderWasteHelper(activeGuideId);
        return;
    }

    const found = WASTE_GUIDES.find(
        guide =>
            guide.title.toLowerCase().includes(q) ||
            guide.keywords.some(kw => kw.includes(q) || q.includes(kw))
    );

    if (found) {
        renderWasteHelper(found.id, helperInput.value.trim());
    } else {
        helperResultEl.innerHTML = `
            <div class="empty-state">
                No exact sorting rule for "<strong>${escapeHtml(helperInput.value.trim())}</strong>" yet.
                Try a category above (Kitchen, Plastic, Paper, Glass, E-Waste, Batteries, or Residual).
            </div>
        `;
    }
});

helperResultEl.addEventListener("click", event => {
    const btn = event.target.closest("[data-filter-waste]");
    if (!btn) return;

    const targetWaste = btn.dataset.filterWaste;
    searchInput.value = "";
    heroSearchInput.value = "";
    categoryFilter.value = "all";
    districtFilter.value = "all";
    wasteFilter.value = targetWaste;
    showFavouritesOnly = false;
    displayRecords();
    document.getElementById("records").scrollIntoView({ behavior: "smooth" });
});

// ==========================================================================
// Area Pickup Schedule & Next-Pickup Countdown
// ==========================================================================
function getAllSchedules() {
    return [DEFAULT_SCHEDULE, ...customSchedules];
}

function getNextPickupInfo(days) {
    if (!Array.isArray(days) || days.length === 0) {
        return { headline: "No pickup days selected", sub: "Select at least one day to track." };
    }

    const sorted = [...days].sort((a, b) => a - b);
    const today = new Date().getDay();

    if (sorted.includes(today)) {
        return {
            headline: `Today (${DAY_FULL[today]}) is pickup day!`,
            sub: "Place segregated waste outside before the collection vehicle arrives."
        };
    }

    let minDiff = 7;
    let nextDay = sorted[0];
    for (const d of sorted) {
        const diff = (d - today + 7) % 7;
        if (diff > 0 && diff < minDiff) {
            minDiff = diff;
            nextDay = d;
        }
    }

    const whenLabel = minDiff === 1 ? "Tomorrow" : `In ${minDiff} days`;
    return {
        headline: `Next pickup: ${DAY_FULL[nextDay]} (${whenLabel})`,
        sub: `Today is ${DAY_FULL[today]}. Keep wet waste covered indoors until ${DAY_FULL[nextDay]} morning.`
    };
}

function getMaxGapDays(days) {
    if (!Array.isArray(days) || days.length === 0) return 0;
    if (days.length === 1) return 6;
    const sorted = [...days].sort((a, b) => a - b);
    let maxGap = 0;
    for (let i = 0; i < sorted.length; i++) {
        const curr = sorted[i];
        const next = sorted[(i + 1) % sorted.length];
        const diff = (next - curr + 7) % 7;
        const gapBetween = Math.max(diff - 1, 0);
        if (gapBetween > maxGap) maxGap = gapBetween;
    }
    return maxGap;
}

function renderSchedules() {
    const allSchedules = getAllSchedules();
    let active = allSchedules.find(s => s.id === activeScheduleId);
    if (!active) {
        active = DEFAULT_SCHEDULE;
        activeScheduleId = active.id;
    }

    scheduleAreaTabsEl.innerHTML = allSchedules
        .map(s => {
            const isActive = s.id === active.id;
            const badge = s.observed ? " (Observed)" : "";
            const removeBtn = s.observed
                ? ""
                : `<span class="area-tab-remove" data-remove-schedule="${escapeHtml(s.id)}" title="Remove area" aria-label="Remove ${escapeHtml(s.area)}">&times;</span>`;
            return `
                <button type="button" class="area-tab ${isActive ? "is-active" : ""}" data-select-schedule="${escapeHtml(s.id)}">
                    <span>${escapeHtml(s.area)}, ${escapeHtml(s.district)}${badge}</span>
                    ${removeBtn}
                </button>
            `;
        })
        .join("");

    const nextInfo = getNextPickupInfo(active.days);
    const dayLabels = active.days.map(d => DAY_SHORT[d]).join(" & ");

    scheduleStatusBannerEl.innerHTML = `
        <div>
            <div class="schedule-countdown">${escapeHtml(nextInfo.headline)}</div>
            <div class="schedule-status-sub">${escapeHtml(nextInfo.sub)}</div>
        </div>
        <span class="pill-emerald">${escapeHtml(dayLabels)}</span>
    `;

    const today = new Date().getDay();
    scheduleWeekGridEl.innerHTML = DAY_SHORT.map((name, idx) => {
        const isPickup = active.days.includes(idx);
        const isToday = idx === today;
        const classes = ["day-cell", isPickup ? "is-pickup" : "", isToday ? "is-today" : ""]
            .filter(Boolean)
            .join(" ");
        return `
            <div class="${classes}" aria-label="${DAY_FULL[idx]}${isPickup ? " pickup day" : ""}${isToday ? " (today)" : ""}">
                <span class="day-cell-name">${name}</span>
                <span class="day-cell-dot" aria-hidden="true"></span>
            </div>
        `;
    }).join("");

    const maxGap = getMaxGapDays(active.days);
    const gapText = maxGap > 0 ? `Longest gap between pickups: <strong>${maxGap} day${maxGap === 1 ? "" : "s"}</strong>.` : "Daily pickup schedule.";
    const noteText = active.note ? ` ${escapeHtml(active.note)}` : "";
    scheduleMetaEl.innerHTML = `${gapText}${noteText}`;
}

scheduleAreaTabsEl.addEventListener("click", event => {
    const removeEl = event.target.closest("[data-remove-schedule]");
    if (removeEl) {
        event.stopPropagation();
        const removeId = removeEl.dataset.removeSchedule;
        customSchedules = customSchedules.filter(s => s.id !== removeId);
        localStorage.setItem(STORAGE_SCHEDULES_KEY, JSON.stringify(customSchedules));
        if (activeScheduleId === removeId) {
            activeScheduleId = DEFAULT_SCHEDULE.id;
            localStorage.setItem(STORAGE_ACTIVE_SCHED_KEY, activeScheduleId);
        }
        renderSchedules();
        return;
    }

    const tab = event.target.closest("[data-select-schedule]");
    if (!tab) return;
    activeScheduleId = tab.dataset.selectSchedule;
    localStorage.setItem(STORAGE_ACTIVE_SCHED_KEY, activeScheduleId);
    renderSchedules();
});

toggleScheduleFormBtn.addEventListener("click", () => {
    const isOpen = !scheduleFormPanel.hidden;
    scheduleFormPanel.hidden = isOpen;
    toggleScheduleFormBtn.setAttribute("aria-expanded", String(!isOpen));
    toggleScheduleFormBtn.textContent = isOpen ? "+ Add your area" : "Close";
});

scheduleForm.addEventListener("submit", event => {
    event.preventDefault();
    const area = document.getElementById("sched-area").value.trim();
    const district = document.getElementById("sched-district").value;
    const note = document.getElementById("sched-note").value.trim();
    const checkedDays = Array.from(
        document.querySelectorAll("#sched-day-picker input[type='checkbox']:checked")
    ).map(el => Number(el.value));

    if (!area || checkedDays.length === 0) {
        scheduleFormMsg.textContent = "Enter an area name and select at least one pickup day.";
        scheduleFormMsg.className = "form-message is-error";
        return;
    }

    const newSchedule = {
        id: `custom-${Date.now()}`,
        area,
        district,
        days: checkedDays.sort((a, b) => a - b),
        note,
        observed: false
    };

    customSchedules.push(newSchedule);
    localStorage.setItem(STORAGE_SCHEDULES_KEY, JSON.stringify(customSchedules));

    activeScheduleId = newSchedule.id;
    localStorage.setItem(STORAGE_ACTIVE_SCHED_KEY, activeScheduleId);

    renderSchedules();
    scheduleForm.reset();
    scheduleFormMsg.textContent = "";
    scheduleFormPanel.hidden = true;
    toggleScheduleFormBtn.setAttribute("aria-expanded", "false");
    toggleScheduleFormBtn.textContent = "+ Add your area";
});

// ==========================================================================
// Directory Stats, Insights & Cards
// ==========================================================================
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
        wasteFilter.value !== "all" ||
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
    let counts;

    if (chartMode === "wasteType") {
        chartTitleEl.textContent = "Organizations by Waste Type Handled";
        counts = organizations.reduce((acc, org) => {
            const types = Array.isArray(org.wasteTypes) && org.wasteTypes.length
                ? org.wasteTypes
                : defaultWasteTypesForCategory(org.category);
            types.forEach(type => {
                acc[type] = (acc[type] || 0) + 1;
            });
            return acc;
        }, {});
    } else {
        const key = chartMode === "district" ? "district" : "category";
        chartTitleEl.textContent =
            chartMode === "district" ? "Organizations by District" : "Organizations by Category";

        counts = organizations.reduce((acc, org) => {
            const label = org[key] || "Other";
            acc[label] = (acc[label] || 0) + 1;
            return acc;
        }, {});
    }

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
    const waste = wasteFilter.value;
    const cat = categoryFilter.value;
    const dist = districtFilter.value;
    const sort = sortSelect.value;

    let filtered = organizations.filter(org => {
        const types = Array.isArray(org.wasteTypes) ? org.wasteTypes : [];
        const text = `${org.name} ${org.location} ${org.district} ${org.category} ${org.type} ${org.description} ${types.join(" ")}`.toLowerCase();
        return (
            text.includes(q) &&
            (waste === "all" || types.includes(waste)) &&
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
            const types = Array.isArray(org.wasteTypes) && org.wasteTypes.length
                ? org.wasteTypes
                : defaultWasteTypesForCategory(org.category);

            return `
                <article class="org-card">
                    <div class="card-top">
                        <span class="pill-emerald">${escapeHtml(org.district)}</span>
                        <button
                            type="button"
                            class="fav-btn"
                            data-favourite="${org.id}"
                            aria-pressed="${isFav}"
                            aria-label="${isFav ? "Remove from saved" : "Save organization"}"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                            </svg>
                        </button>
                    </div>

                    <h3 class="org-title">${escapeHtml(org.name)}</h3>
                    <p class="org-location">${escapeHtml(org.location)}</p>
                    <p class="org-desc">${escapeHtml(org.description)}</p>

                    <div class="card-footer-meta">
                        <span class="org-waste-line">${escapeHtml(types.slice(0, 2).join(" · "))}</span>
                        <span>${escapeHtml(org.category)}</span>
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
        const savedOrgs = loadStorageArray(STORAGE_ORGS_KEY).map(org => ({
            ...org,
            wasteTypes: Array.isArray(org.wasteTypes) && org.wasteTypes.length
                ? org.wasteTypes
                : defaultWasteTypesForCategory(org.category)
        }));

        organizations = [...data, ...savedOrgs];
        updateStats();
        renderWasteHelper(activeGuideId);
        displayRecords();
        displayInsights();
    } catch (error) {
        console.error("Error loading organizations:", error);
        recordsContainer.innerHTML = `<div class="empty-state">Unable to load data.json. Open via Live Server.</div>`;
    }
}

// ==========================================================================
// Hero Search, Quick Chips & Filters
// ==========================================================================
heroSearchForm.addEventListener("submit", event => {
    event.preventDefault();
    searchInput.value = heroSearchInput.value.trim();
    displayRecords();
    document.getElementById("records").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".quick-chips").addEventListener("click", event => {
    const chip = event.target.closest(".quick-chip");
    if (!chip) return;

    if (chip.dataset.quickJump) {
        const section = document.getElementById(chip.dataset.quickJump);
        if (section) section.scrollIntoView({ behavior: "smooth" });
        return;
    }

    if (chip.dataset.quickHelper) {
        helperInput.value = "";
        renderWasteHelper(chip.dataset.quickHelper);
        document.getElementById("helper").scrollIntoView({ behavior: "smooth" });
        return;
    }

    searchInput.value = "";
    heroSearchInput.value = "";
    wasteFilter.value = "all";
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

searchInput.addEventListener("input", () => {
    heroSearchInput.value = searchInput.value;
    displayRecords();
});
wasteFilter.addEventListener("change", displayRecords);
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
    wasteFilter.value = "all";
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
        wasteTypes: defaultWasteTypesForCategory(category),
        description
    };

    const savedOrgs = loadStorageArray(STORAGE_ORGS_KEY);
    savedOrgs.push(newOrg);
    localStorage.setItem(STORAGE_ORGS_KEY, JSON.stringify(savedOrgs));

    organizations.push(newOrg);
    updateStats();
    renderWasteHelper(activeGuideId);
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

// Initialize
initTheme();
renderSchedules();
renderWasteHelper(activeGuideId);
loadOrganizations();