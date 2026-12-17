// ---------- Settings ----------
const FAV_KEY = "buskata-favourites";
const EXTRA_KEY = "buskata-extra-routes";

// ---------- Elements ----------
const els = {
  search: document.getElementById("search"),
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
    // storage full ya block bhayo bhane page nabigarne
  }
};

// ---------- Safe text (kasaile form ma HTML halyo bhane) ----------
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
    render();
  } catch (error) {
    els.message.textContent =
      "Data load garna sakiyena. Page refresh garnus, ya Live Server ma kholnus.";
  }
};

// ---------- Search + filter + sort ----------
const matchesText = ({ name, from, to, stops }, text) =>
  [name, from, to, ...stops].join(" ").toLowerCase().includes(text);

const getVisibleRoutes = () => {
  const text = els.search.value.trim().toLowerCase();
  const type = els.typeFilter.value;
  const sort = els.sortSelect.value;

  const result = allRoutes
    .filter((route) => type === "all" || route.type === type)
    .filter((route) => !els.savedOnly.checked || favourites.includes(route.id))
    .filter((route) => matchesText(route, text));

  if (sort === "asc") return [...result].sort((a, b) => a.fare - b.fare);
  if (sort === "desc") return [...result].sort((a, b) => b.fare - a.fare);
  return result;
};

// ---------- Cards ----------
const cardHTML = (route) => {
  const { id, name, from, to, type, fare, studentFare, firstBus, lastBus, runsSaturday, note } = route;
  const mapUrl = from && to
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from + ", Kathmandu")}&destination=${encodeURIComponent(to + ", Kathmandu")}`
    : "";
  const saved = favourites.includes(id);
  const time = firstBus && lastBus
    ? `${firstBus} dekhi ${lastBus} samma`
    : "Dinbhari chalchha, fix time chhaina";

  return `
    <article class="route-card">
      <h3>${escapeHtml(name)}</h3>
      <p><span class="badge">${escapeHtml(type)}</span></p>
      <p>Fare: Rs ${fare}</p>
      <p>Student fare: ${studentFare !== null ? "Rs " + studentFare : "thaha chhaina"}</p>
      <p>Time: ${time}</p>
      <p>Sanibar: ${runsSaturday ? "chalchha" : "chaldaina"}</p>
      ${note ? `<p>${escapeHtml(note)}</p>` : ""}
      ${mapUrl ? `<p><a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener">Map ma herne</a></p>` : ""}
      <button class="fav-btn ${saved ? "saved" : ""}" data-id="${id}" aria-pressed="${saved}">
        ${saved ? "Saved" : "Save garnus"}
      </button>
    </article>`;
};

const renderCards = (routes) => {
  els.list.innerHTML = routes.map(cardHTML).join("");
  els.message.textContent = routes.length === 0
    ? "Kunai route bhetiyena. Arko shabda ya filter try garnus."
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
    <div class="stat"><strong>${count}</strong><span>route dekhaiyeko</span></div>
    <div class="stat"><strong>Rs ${average}</strong><span>average fare</span></div>
    <div class="stat"><strong>Rs ${count ? cheapest : 0}</strong><span>sabai bhanda sasto</span></div>
    <div class="stat"><strong>${saturday} of ${count}</strong><span>sanibar chalchha</span></div>`;
};

const render = () => {
  const routes = getVisibleRoutes();
  renderCards(routes);
  renderSummary(routes);
};

// ---------- Favourites (event delegation: euta listener) ----------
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
els.search.addEventListener("input", render);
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
    setError("errName", "Route ko naam kamti ma 3 akshar ko hunu parcha.");
    valid = false;
  }
  if (type === "") {
    setError("errType", "Type chhannus.");
    valid = false;
  }
  if (!Number.isFinite(fare) || fare < 1 || fare > 500) {
    setError("errFare", "Fare 1 dekhi 500 bichko number hunu parcha.");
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
    runsSaturday, stops: [], note: "Naya report gareko route",
  };

  const extras = readStorage(EXTRA_KEY, []);
  writeStorage(EXTRA_KEY, [...extras, newRoute]);
  allRoutes = [...allRoutes, newRoute];

  els.form.reset();
  render();
});

// ---------- Start ----------
loadRoutes();