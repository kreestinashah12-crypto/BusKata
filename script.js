// ---------- Settings ----------
const FAV_KEY = "buskata-favourites";
const EXTRA_KEY = "buskata-extra-routes";

// ---------- Elements ----------
const els = {
  from: document.getElementById("fromStop"),
  to: document.getElementById("toStop"),
  stopList: document.getElementById("stopList"),
  typeFilter: document.getElementById("typeFilter"),
  sortSelect: document.getElementById("sortSelect"),
  savedOnly: document.getElementById("savedOnly"),
  list: document.getElementById("routeList"),
  summary: document.getElementById("summary"),
  message: document.getElementById("message"),
  form: document.getElementById("reportForm"),
};

// ---------- State ----------
let allRoutes = [];
let favourites = [];

// ---------- localStorage helpers ----------
const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: the page should still work
  }
};

// ---------- Safe text (in case someone types HTML in the form) ----------
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));

// ---------- Load data ----------
const loadRoutes = async () => {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const extras = readStorage(EXTRA_KEY, []);
    allRoutes = [...data, ...extras];
    favourites = readStorage(FAV_KEY, []);
    fillStopSuggestions();
    render();
  } catch (error) {
    els.message.textContent =
      "Could not load the route data. Please refresh the page or open it with Live Server.";
  }
};

// ---------- Stop suggestions (datalist) ----------
const fillStopSuggestions = () => {
  const stops = allRoutes
    .flatMap(({ from, to, stops }) => [from, to, ...stops])
    .filter(Boolean);
  const unique = [...new Set(stops)].sort();
  els.stopList.innerHTML = unique
    .map((stop) => `<option value="${escapeHtml(stop)}"></option>`)
    .join("");
};

// ---------- Search + filter + sort ----------
// Every typed word must appear somewhere in the route's places, in any order.
// Routes run both ways, so "from" and "to" can match any place on the route.
const matchesPlace = ({ name, from, to, stops }, text) => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const places = [name, from, to, ...stops].join(" ").toLowerCase();
  return words.every((word) => places.includes(word));
};

const getVisibleRoutes = () => {
  const fromText = els.from.value;
  const toText = els.to.value;
  const type = els.typeFilter.value;
  const sort = els.sortSelect.value;

  const result = allRoutes
    .filter((route) => type === "all" || route.type === type)
    .filter((route) => !els.savedOnly.checked || favourites.includes(route.id))
    .filter((route) => matchesPlace(route, fromText))
    .filter((route) => matchesPlace(route, toText));

  if (sort === "asc") return [...result].sort((a, b) => a.fare - b.fare);
  if (sort === "desc") return [...result].sort((a, b) => b.fare - a.fare);
  return result;
};

// ---------- Cards ----------
const cardHTML = (route) => {
  const { id, name, from, to, type, fare, studentFare, firstBus, lastBus, runsSaturday, note } = route;
  const saved = favourites.includes(id);
  const mapUrl = from && to
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from + ", Kathmandu")}&destination=${encodeURIComponent(to + ", Kathmandu")}`
    : "";
  const time = firstBus && lastBus
    ? `${firstBus} to ${lastBus}`
    : "Runs all day, no fixed time";

  return `
    <article class="route-card">
      <h3>${escapeHtml(name)}</h3>
      <p><span class="badge">${escapeHtml(type)}</span></p>
      <p>Fare: Rs ${fare}</p>
      <p>Student fare: ${studentFare !== null ? "Rs " + studentFare : "not known"}</p>
      <p>Time: ${time}</p>
      <p>Saturday: ${runsSaturday ? "runs" : "does not run"}</p>
      ${note ? `<p>${escapeHtml(note)}</p>` : ""}
      ${mapUrl ? `<p><a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener">View on map</a></p>` : ""}
      <button class="fav-btn ${saved ? "saved" : ""}" data-id="${id}" aria-pressed="${saved}">
        ${saved ? "Saved" : "Save"}
      </button>
    </article>`;
};

const renderCards = (routes) => {
  els.list.innerHTML = routes.map(cardHTML).join("");
  els.message.textContent = routes.length === 0
    ? "No route found. Try a different stop, or clear the search and filters."
    : "";
};

// ---------- Summary (reduce) ----------
const renderSummary = (routes) => {
  const { total, saturday, cheapest } = routes.reduce(
    (acc, { fare, runsSaturday }) => ({
      total: acc.total + fare,
      saturday: acc.saturday + (runsSaturday ? 1 : 0),
      cheapest: Math.min(acc.cheapest, fare),
    }),
    { total: 0, saturday: 0, cheapest: Infinity }
  );

  const count = routes.length;
  const average = count ? Math.round(total / count) : 0;

  els.summary.innerHTML = `
    <div class="stat"><strong>${count}</strong><span>routes shown</span></div>
    <div class="stat"><strong>Rs ${average}</strong><span>average fare</span></div>
    <div class="stat"><strong>Rs ${count ? cheapest : 0}</strong><span>cheapest fare</span></div>
    <div class="stat"><strong>${saturday} of ${count}</strong><span>run on Saturday</span></div>`;
};

const render = () => {
  const routes = getVisibleRoutes();
  renderCards(routes);
  renderSummary(routes);
};

// ---------- Favourites (event delegation: one listener) ----------
const toggleFavourite = (id) => {
  favourites = favourites.includes(id)
    ? favourites.filter((favId) => favId !== id)
    : [...favourites, id];
  writeStorage(FAV_KEY, favourites);
  render();
};

els.list.addEventListener("click", (event) => {
  const button = event.target.closest(".fav-btn");
  if (!button) return;
  toggleFavourite(Number(button.dataset.id));
});

// ---------- Controls ----------
els.from.addEventListener("input", render);
els.to.addEventListener("input", render);
els.typeFilter.addEventListener("change", render);
els.sortSelect.addEventListener("change", render);
els.savedOnly.addEventListener("change", render);

// ---------- Report form ----------
const setError = (id, text) => {
  document.getElementById(id).textContent = text;
};

const validateForm = (name, type, fare) => {
  let valid = true;
  setError("errName", "");
  setError("errType", "");
  setError("errFare", "");

  if (name.length < 3) {
    setError("errName", "Route name must be at least 3 characters.");
    valid = false;
  }
  if (/^\d+$/.test(name)) {
    setError("errName", "Route name cannot be only numbers.");
    valid = false;
  }
  if (type === "") {
    setError("errType", "Please choose a type.");
    valid = false;
  }
  if (!Number.isFinite(fare) || fare < 1 || fare > 500) {
    setError("errFare", "Fare must be a number between 1 and 500.");
    valid = false;
  }
  return valid;
};

els.form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("fName").value.trim();
  const type = document.getElementById("fType").value;
  const fare = Number(document.getElementById("fFare").value);
  const runsSaturday = document.getElementById("fSat").checked;

  if (!validateForm(name, type, fare)) return;

  const newRoute = {
    id: Date.now(),
    name, from: "", to: "", type, fare,
    studentFare: null, firstBus: null, lastBus: null,
    runsSaturday, stops: [], note: "Reported by a visitor",
  };

  const extras = readStorage(EXTRA_KEY, []);
  writeStorage(EXTRA_KEY, [...extras, newRoute]);
  allRoutes = [...allRoutes, newRoute];

  els.form.reset();
  fillStopSuggestions();
  render();
});

// ---------- Start ----------
loadRoutes();