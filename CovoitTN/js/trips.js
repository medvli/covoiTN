
const STORAGE_KEY = "covoitTN_trips";

const initialTrips = [
  {
    id: 1,
    depart: "Tunis",
    arrivee: "Sfax",
    date: "2027-01-15",
    heure: "08:00",
    conducteur: "Amine",
    prix: 25,
    places: 3
  },
  {
    id: 2,
    depart: "Sousse",
    arrivee: "Tunis",
    date: "2027-01-16",
    heure: "09:30",
    conducteur: "Yassine",
    prix: 15,
    places: 2
  },
  {
    id: 3,
    depart: "Sfax",
    arrivee: "Monastir",
    date: "2027-01-17",
    heure: "14:00",
    conducteur: "Sami",
    prix: 12,
    places: 3
  },
  {
    id: 4,
    depart: "Tunis",
    arrivee: "Nabeul",
    date: "2027-01-18",
    heure: "10:00",
    conducteur: "Ahmed",
    prix: 10,
    places: 4
  },
  {
    id: 5,
    depart: "Monastir",
    arrivee: "Sousse",
    date: "2027-01-19",
    heure: "16:00",
    conducteur: "Karim",
    prix: 8,
    places: 2
  },
  {
    id: 6,
    depart: "Tunis",
    arrivee: "Gabès",
    date: "2027-01-20",
    heure: "07:00",
    conducteur: "Mohamed",
    prix: 35,
    places: 3
  }
];

function readTrips() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : initialTrips;
  } catch {
    return initialTrips;
  }
}

let trips = readTrips();

function saveTrips() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

export function getTrips() {
  return [...trips];
}

export function getTripById(id) {
  return trips.find(trip => String(trip.id) === String(id));
}

export function searchTrips({ depart = "", arrivee = "", date = "" } = {}) {
  return trips.filter(trip => {
    const matchDepart = !depart ||
      trip.depart.toLowerCase().includes(depart.toLowerCase());

    const matchArrivee = !arrivee ||
      trip.arrivee.toLowerCase().includes(arrivee.toLowerCase());

    const matchDate = !date || trip.date === date;

    return matchDepart && matchArrivee && matchDate;
  });
}

export function addTrip(tripData) {
  const newTrip = {
    ...tripData,
    id: Date.now(),
    prix: Number(tripData.prix),
    places: Number(tripData.places)
  };

  trips.push(newTrip);
  saveTrips();

  return newTrip;
}

export function bookTrip(id) {
  const trip = getTripById(id);

  if (!trip || trip.places <= 0) {
    return false;
  }

  trip.places -= 1;
  saveTrips();

  return true;
}
