
import { searchTrips, getTrips } from "./trips.js";

const container = document.querySelector("#trips");
const count = document.querySelector("#count");
const form = document.querySelector("#filters");

const fromInput = document.querySelector("#from");
const toInput = document.querySelector("#to");
const dateInput = document.querySelector("#date");

const params = new URLSearchParams(window.location.search);

fromInput.value = params.get("depart") || "";
toInput.value = params.get("arrivee") || "";
dateInput.value = params.get("date") || "";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderTrips(trips) {
  count.textContent = `${trips.length} trajet(s) trouvé(s)`;

  if (trips.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Aucun trajet trouvé</h3>
        <p>Essayez une autre ville ou une autre date.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = trips.map(trip => `
    <article class="card trip-card">
      <span class="badge">${trip.places} place(s) disponible(s)</span>
      <h3>${escapeHTML(trip.conducteur)}</h3>

      <div class="trip-route">
        <span>${escapeHTML(trip.depart)}</span>
        <span>→</span>
        <span>${escapeHTML(trip.arrivee)}</span>
      </div>

      <div class="trip-meta">
        <span>📅 ${escapeHTML(trip.date)}</span>
        <span>🕒 ${escapeHTML(trip.heure)}</span>
      </div>

      <div class="trip-meta">
        <span>Places : ${trip.places}</span>
        <span class="price">${trip.prix} DT</span>
      </div>

      <a class="btn btn-primary"
        href="detail.html?id=${encodeURIComponent(trip.id)}">
        Voir détails
      </a>
    </article>
  `).join("");
}

function applyFilters() {
  const results = searchTrips({
    depart: fromInput.value.trim(),
    arrivee: toInput.value.trim(),
    date: dateInput.value
  });

  renderTrips(results);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  applyFilters();
});

document.querySelector("#reset-filters").addEventListener("click", () => {
  form.reset();
  renderTrips(getTrips());
});

renderTrips(searchTrips({
  depart: fromInput.value,
  arrivee: toInput.value,
  date: dateInput.value
}));
