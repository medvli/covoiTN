
import { getTripById, bookTrip } from "./trips.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const container = document.querySelector("#trip-details");
const message = document.querySelector("#booking-message");

const trip = getTripById(id);

if (!trip) {
  container.innerHTML = `
    <div class="empty-state">
      <h2>Trajet introuvable</h2>
      <p>Ce trajet n'existe pas ou a été supprimé.</p>
    </div>
  `;
} else {
  container.innerHTML = `
    <h2>${trip.depart} → ${trip.arrivee}</h2>

    <hr>

    <p><strong>Conducteur :</strong> ${trip.conducteur}</p>
    <p><strong>Date :</strong> ${trip.date}</p>
    <p><strong>Heure :</strong> ${trip.heure}</p>
    <p><strong>Places disponibles :</strong> ${trip.places}</p>

    <p class="price">${trip.prix} DT / personne</p>

    <button id="book-button" class="btn btn-primary"
      type="button" ${trip.places <= 0 ? "disabled" : ""}>
      Réserver une place
    </button>
  `;

  document.querySelector("#book-button").addEventListener("click", () => {
    const confirmed = window.confirm("Confirmer la réservation ?");

    if (!confirmed) return;

    const success = bookTrip(id);

    if (success) {
      message.textContent = "Réservation effectuée localement avec succès.";
      message.className = "message success";

      const updatedTrip = getTripById(id);
      container.querySelector("p:nth-of-type(4)").textContent =
        `Places disponibles : ${updatedTrip.places}`;

      const button = document.querySelector("#book-button");

      if (updatedTrip.places === 0) {
        button.disabled = true;
        button.textContent = "Complet";
      }
    } else {
      message.textContent = "Désolé, aucune place disponible.";
      message.className = "message error";
    }
  });
}
