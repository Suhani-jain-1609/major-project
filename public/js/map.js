window.addEventListener("load", () => {
    console.log("map loaded");

    const coordinates = window.coordinates;
    const listingTitle = window.listingTitle;

    if (!coordinates || coordinates.length < 2) {
        console.error("No coordinates found");
        return;
    }

    const map = L.map("map");

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    map.setView([coordinates[1], coordinates[0]], 13);

    L.marker([coordinates[1], coordinates[0]])
        .addTo(map)
        .bindPopup(listingTitle)
        .openPopup();

    setTimeout(() => {
        map.invalidateSize();
    }, 200);
});