const map = L.map("map").setView([55.6867, 12.5700], 12);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const spot = {
    name: "En café på Østerbro",
    coordinates: [55.7061, 12.5835],
    price: 35,
    ratings: {
        bun: 6,
        cheese: 5,
        butter: 5,
        drink: 4,
        sweet: 5,
        surroundings: 6
    }
};

L.marker(spot.coordinates)
    .addTo(map)
    .bindPopup(`
        <div class="spot-popup">
            <strong>${spot.name}</strong>
            <p>${spot.price} kr. for en bolle med ost</p>
            <ul>
                <li>Bolle: ${spot.ratings.bun}</li>
                <li>Ost: ${spot.ratings.cheese}</li>
                <li>Smør: ${spot.ratings.butter}</li>
                <li>Drikke: ${spot.ratings.drink}</li>
                <li>Det søde: ${spot.ratings.sweet}</li>
                <li>Omgivelser: ${spot.ratings.surroundings}</li>
            </ul>
        </div>
    `, { maxWidth: 250 });
