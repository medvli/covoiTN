
import { addTrip } from "./trips.js";

const form = document.querySelector("#propose-form");
const message = document.querySelector("#form-message");

const dateInput = document.querySelector("#date");

// Empêcher les dates passées
dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", event => {
  event.preventDefault();

  const depart = document.querySelector("#depart").value.trim();
  const arrivee = document.querySelector("#arrivee").value.trim();

  if (depart.toLowerCase() === arrivee.toLowerCase()) {
    message.textContent = "Le départ et la destination doivent être différents.";
    message.className = "message error";
    return;
  }

  const trip = {
    conducteur: document.querySelector("#conducteur").value.trim(),
    depart,
    arrivee,
    date: dateInput.value,
    heure: document.querySelector("#heure").value,
    prix: Number(document.querySelector("#prix").value),
    places: Number(document.querySelector("#places").value)
  };

  if (new Date(`${trip.date}T${trip.heure}`) <= new Date()) {
    message.textContent = "Choisissez une date et une heure futures.";
    message.className = "message error";
    return;
  }

  addTrip(trip);

  message.textContent = "Votre trajet a été ajouté avec succès !";
  message.className = "message success";

  form.reset();
  dateInput.min = new Date().toISOString().split("T")[0];
});
