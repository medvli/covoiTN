
import { getTrips } from "./trips.js";

const container = document.querySelector("#home-trips");

function createTripCard(trip) {
  return `
    <article class="card trip-card">
      <span class="badge">Disponible</span>
      <h3>${trip.conducteur}</h3>

      <div class="trip-route">
        <span>${trip.depart}</span>
        <span>→</span>
        <span>${trip.arrivee}</span>
      </div>

      <div class="trip-meta">
        <span>📅 ${trip.date}</span>
        <span>🕒 ${trip.heure}</span>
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
  `;
}

if (container) {
  container.innerHTML = getTrips()
    .slice(0, 3)
    .map(createTripCard)
    .join("");
}

const searchForm = document.querySelector("#home-search");

searchForm?.addEventListener("submit", event => {
  event.preventDefault();

  const params = new URLSearchParams({
    depart: document.querySelector("#home-from").value.trim(),
    arrivee: document.querySelector("#home-to").value.trim(),
    date: document.querySelector("#home-date").value
  });

  window.location.href = `trajets.html?${params.toString()}`;
});
