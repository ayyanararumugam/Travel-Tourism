const form = document.getElementById("travelForm");
const tripList = document.getElementById("tripList");

// Load trips from localStorage
let trips = JSON.parse(localStorage.getItem("trips")) || [];

function displayTrips() {
    tripList.innerHTML = "";
    trips.forEach((trip, index) => {
        const li = document.createElement("li");
        li.textContent = `${trip.name} - ${trip.destination} on ${trip.date}`;
        tripList.appendChild(li);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;

    const trip = { name, destination, date };
    trips.push(trip);

    localStorage.setItem("trips", JSON.stringify(trips));

    displayTrips();
    form.reset();
});

displayTrips();
