const map = L.map("map").setView([55.6867, 12.5700], 12);

L.maplibreGL({
    style: "https://tiles.openfreemap.org/styles/bright"
}).addTo(map);

map.attributionControl.addAttribution(
    '<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a> · © OpenStreetMap'
);

const spots = [
    {
        name: "Den Gyldne Krumme",
        area: "Østerbro",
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
    const allRatings = Object.values(spot.ratings).flatMap((rating) => [
        rating.guests,
        rating.owner
    ]);

    const averageRating =
        allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length;

    const iconNumber = Math.max(1, Math.min(6, Math.round(averageRating)));

    const ratingIcon = L.icon({
        iconUrl: `Icons/rating-${iconNumber}.png`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18]
    });
    const marker = L.marker(spot.coordinates, {icon: ratingIcon}).addTo(map);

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
