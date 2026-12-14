const menuButton = document.getElementById("menu-button")
const sidebar = document.getElementById("sidebar")

menuButton.addEventListener("click", () => {
    //When button is clicked toggle giving sidebar the class "open"
    sidebar.classList.toggle("open");
});

const map = L.map("map").setView([55.6867, 12.5700], 12);

L.maplibreGL({
    style: "https://tiles.openfreemap.org/styles/bright"
}).addTo(map);

map.attributionControl.addAttribution(
    '<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a> · © OpenStreetMap'
);

let routeLine = null;
let userLocationMarker = null;

document.getElementById("spot-details").addEventListener("click", (event) => {
    const routeLink = event.target.closest("a[data-route]");
    if (!routeLink) return;

    event.preventDefault();

    if (!navigator.geolocation) {
        alert("Din browser understøtter ikke placeringstjenester.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const start = [position.coords.latitude, position.coords.longitude];
            const destination = [
                Number(routeLink.dataset.latitude),
                Number(routeLink.dataset.longitude)
            ];

            if (routeLine) map.removeLayer(routeLine);
            if (userLocationMarker) map.removeLayer(userLocationMarker);

            routeLine = L.polyline([start, destination], {
                color: "#f18a38",
                weight: 5,
                opacity: 0.9,
                dashArray: "8 8"
            }).addTo(map);

            userLocationMarker = L.circleMarker(start, {
                radius: 8,
                color: "#5c3926",
                weight: 2,
                fillColor: "#f18a38",
                fillOpacity: 1
            }).addTo(map).bindPopup("Din placering");

            map.fitBounds(routeLine.getBounds(), {padding: [32, 32]});
        },
        () => alert("Vi kunne ikke finde din placering. Tjek browserens placeringstilladelse."),
        {enableHighAccuracy: true, timeout: 10000}
    );
});

const spots = [
    {
        name: "Den Gyldne Krumme",
        area: "Østerbro",
        address: "Fiktiv adresse på Østerbro, København Ø",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.7061, 12.5835],
        price: 42,
        ratings: {
            bun: {guests: 5.2, owner: 5.7},
            cheese: {guests: 4.8, owner: 5.5},
            butter: {guests: 4.5, owner: 5.2},
            drink: {guests: 4.1, owner: 4.8},
            sweet: {guests: 4.6, owner: 5.1},
            surroundings: {guests: 5.3, owner: 5.8}
        }
    },
    {
        name: "Morgenbrød & Mælkevejen",
        area: "Nørrebro",
        address: "Fiktiv adresse på Nørrebro, København N",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6915, 12.5592],
        price: 35,
        ratings: {
            bun: {guests: 4.6, owner: 5.1},
            cheese: {guests: 4.2, owner: 4.8},
            butter: {guests: 4.5, owner: 5.0},
            drink: {guests: 4.0, owner: 4.4},
            sweet: {guests: 4.3, owner: 4.7},
            surroundings: {guests: 4.7, owner: 5.2}
        }
    },
    {
        name: "Smørklatten",
        area: "Vesterbro",
        address: "Fiktiv adresse på Vesterbro, København V",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6698, 12.5541],
        price: 38,
        ratings: {
            bun: {guests: 3.8, owner: 4.3},
            cheese: {guests: 4.4, owner: 4.9},
            butter: {guests: 5.6, owner: 5.9},
            drink: {guests: 3.2, owner: 3.7},
            sweet: {guests: 4.0, owner: 4.5},
            surroundings: {guests: 3.7, owner: 4.2}
        }
    },
    {
        name: "Bollehjørnet",
        area: "Indre By",
        address: "Fiktiv adresse i Indre By, København K",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6814, 12.5702],
        price: 32,
        ratings: {
            bun: {guests: 3.7, owner: 4.2},
            cheese: {guests: 3.3, owner: 3.8},
            butter: {guests: 3.8, owner: 4.3},
            drink: {guests: 4.7, owner: 5.2},
            sweet: {guests: 4.1, owner: 4.6},
            surroundings: {guests: 3.5, owner: 4.0}
        }
    },
    {
        name: "Ostens Venner",
        area: "Frederiksberg",
        address: "Fiktiv adresse på Frederiksberg",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6819, 12.5328],
        price: 45,
        ratings: {
            bun: {guests: 4.9, owner: 5.4},
            cheese: {guests: 5.8, owner: 6.0},
            butter: {guests: 5.1, owner: 5.6},
            drink: {guests: 4.2, owner: 4.7},
            sweet: {guests: 4.8, owner: 5.3},
            surroundings: {guests: 5.0, owner: 5.5}
        }
    },
    {
        name: "Den Flade Tallerken",
        area: "Christianshavn",
        address: "Fiktiv adresse på Christianshavn, København K",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6732, 12.5931],
        price: 29,
        ratings: {
            bun: {guests: 3.1, owner: 3.6},
            cheese: {guests: 3.8, owner: 4.2},
            butter: {guests: 3.0, owner: 3.5},
            drink: {guests: 3.2, owner: 3.7},
            sweet: {guests: 3.7, owner: 4.1},
            surroundings: {guests: 4.0, owner: 4.5}
        }
    },
    {
        name: "Kaffekoppen & Krummen",
        area: "Amagerbro",
        address: "Fiktiv adresse på Amagerbro, København S",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6628, 12.6137],
        price: 36,
        ratings: {
            bun: {guests: 4.2, owner: 4.7},
            cheese: {guests: 4.0, owner: 4.5},
            butter: {guests: 4.1, owner: 4.6},
            drink: {guests: 5.7, owner: 6.0},
            sweet: {guests: 4.8, owner: 5.3},
            surroundings: {guests: 4.0, owner: 4.4}
        }
    },
    {
        name: "Surdejsdrømmen",
        area: "Nordvest",
        address: "Fiktiv adresse i Nordvest, København NV",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.7011, 12.5371],
        price: 40,
        ratings: {
            bun: {guests: 5.8, owner: 6.0},
            cheese: {guests: 5.8, owner: 5.9},
            butter: {guests: 5.9, owner: 5.8},
            drink: {guests: 5.9, owner: 5.8},
            sweet: {guests: 5.9, owner: 5.9},
            surroundings: {guests: 6.0, owner: 5.9}
        }
    },
    {
        name: "Den Lunkne Bolle",
        area: "Sydhavnen",
        address: "Fiktiv adresse i Sydhavnen, København SV",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6505, 12.5437],
        price: 20,
        ratings: {
            bun: {guests: 1.2, owner: 1.2},
            cheese: {guests: 1.0, owner: 1.1},
            butter: {guests: 1.5, owner: 1.2},
            drink: {guests: 1.1, owner: 1.0},
            sweet: {guests: 1.2, owner: 1.1},
            surroundings: {guests: 1.1, owner: 1.2}
        }
    },
    {
        name: "Bolle med Udsigt",
        area: "Refshaleøen",
        address: "Fiktiv adresse på Refshaleøen, København K",
        reviewUrl: "anmeldelser.html",
        coordinates: [55.6950, 12.6180],
        price: 50,
        ratings: {
            bun: {guests: 5.0, owner: 5.5},
            cheese: {guests: 5.1, owner: 5.6},
            butter: {guests: 4.3, owner: 4.8},
            drink: {guests: 5.2, owner: 5.7},
            sweet: {guests: 5.8, owner: 6.0},
            surroundings: {guests: 5.9, owner: 6.0}
        }
    }
];

function getKitScore(spot) {
    const ratings = Object.values(spot.ratings).flatMap((rating) => [
        rating.guests,
        rating.owner
    ]);

    return ratings.reduce((sum, score) => sum + score, 0) / ratings.length;
}

function showSpotResults(title, spotsToShow) {
    const details = document.getElementById("spot-details");

    details.innerHTML = `
        <h2>${title}</h2>
        <ol>
            ${spotsToShow.map((spot) => `
                <li>
                    <a href="#map"
                       data-route="true"
                       data-latitude="${spot.coordinates[0]}"
                       data-longitude="${spot.coordinates[1]}">
                        ${spot.name}
                    </a>
                    — KIT: ${getKitScore(spot).toFixed(1)}/6
                    — ${spot.price} kr.
                </li>
            `).join("")}
        </ol>
    `;
}

document.getElementById("top-rated-button").addEventListener("click", () => {
    const bestSpots = [...spots]
        .sort((a, b) => getKitScore(b) - getKitScore(a))
        .slice(0, 3);

    showSpotResults("3 Bedste", bestSpots);
});

document.getElementById("cheapest-spot-button").addEventListener("click", () => {
    const cheapestSpots = [...spots]
        .sort((a, b) => a.price - b.price)
        .slice(0, 3);

    showSpotResults("3 Billigste", cheapestSpots);
});

const ratingCategories = [
    ["Bolle", "bun"],
    ["Ost", "cheese"],
    ["Smør", "butter"],
    ["Drikke", "drink"],
    ["Det søde", "sweet"],
    ["Omgivelser", "surroundings"]
];

function makeRatingBuns(score, color) {
    return Array.from({length: 6}, (_, index) => {
        const fill = Math.max(0, Math.min(1, score - index)) * 100;

        return `<span class="rating-bun"
            style="--fill: ${fill}%; --bun-color: ${color}"></span>`;
    }).join("");
}

function makeRatingRows(spot, source) {
    const color = source === "guests" ? "#ffd84b" : "#f18a38";

    return ratingCategories.map(([label, category]) => {
        const score = spot.ratings[category][source];

        return `
            <div class="rating-row">
                <strong>${label}</strong>
                <div class="rating-buns">${makeRatingBuns(score, color)}</div>
                <span>${score.toFixed(1)}/6</span>
            </div>
        `;
    }).join("");
}

spots.forEach((spot) => {
    const averageRating = getKitScore(spot);
    const iconNumber = Math.max(1, Math.min(6, Math.round(averageRating)));

    const ratingIcon = L.icon({
        iconUrl: `Icons/rating-${iconNumber}.png`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18]
    });
    const marker = L.marker(spot.coordinates, {icon: ratingIcon}).addTo(map);

    marker.on("click", () => {
        const details = document.getElementById("spot-details");

        details.innerHTML = `
            <h2>${spot.name}</h2>
            <p><strong>Område:</strong> ${spot.area}</p>
            <p><strong>Samlet KIT-score:</strong> ${averageRating.toFixed(1)}/6</p>
            <p><strong>Adresse:</strong> <a class="spot-route-link" href="#map"
                data-route="true"
                data-latitude="${spot.coordinates[0]}"
                data-longitude="${spot.coordinates[1]}">${spot.address}</a></p>
            <a href="${spot.reviewUrl}">Læs anmeldelser</a>
        `;
    });

    marker.bindPopup(`
    <div class="spot-popup">
        <strong>${spot.name}</strong>
        <p>${spot.price} kr. for en bolle med ost</p>

        <div class="rating-toggle">
          <button type="button" data-source="guests" aria-pressed="true">Gæster</button>
<button type="button" data-source="owner" aria-pressed="false">BMO</button>
        </div>

        <div class="rating-list">${makeRatingRows(spot, "guests")}</div>
    </div>
`, {maxWidth: 280});

    marker.on("popupopen", (event) => {
        const popup = event.popup.getElement();
        const content = popup.querySelector(".spot-popup");
        const toggle = content.querySelector(".rating-toggle");

        toggle.onclick = (clickEvent) => {
            const button = clickEvent.target.closest("button[data-source]");
            if (!button) return;
            toggle.querySelectorAll("button").forEach((toggleButton) => {
                toggleButton.setAttribute(
                    "aria-pressed",
                    String(toggleButton === button)
                );
            });

            content.querySelector(".rating-list").innerHTML =
                makeRatingRows(spot, button.dataset.source);
        };
    });
});
