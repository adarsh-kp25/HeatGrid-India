
/* =================================
   HEATGRID INDIA - INTERACTIVE MAP
================================= */

// 1. Create India map

const indiaMap = L.map("indiaMap").setView([22.5, 79.0], 5);


// 2. Add map tiles

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18
}).addTo(indiaMap);


// 3. Demo location data
// These are illustrative markers, NOT verified facilities.

const demoLocations = [

    {
        name: "Delhi Demo Cooling Centre",
        type: "Cooling Centre",
        coordinates: [28.6139, 77.2090],
        color: "#e67e22"
    },

    {
        name: "Ahmedabad Demo Water Point",
        type: "Water Point",
        coordinates: [23.0225, 72.5714],
        color: "#16816a"
    },

    {
        name: "Mumbai Demo Cooling Centre",
        type: "Cooling Centre",
        coordinates: [19.0760, 72.8777],
        color: "#e67e22"
    },

    {
        name: "Jaipur Demo Water Point",
        type: "Water Point",
        coordinates: [26.9124, 75.7873],
        color: "#16816a"
    },

    {
        name: "Bengaluru Demo Cooling Centre",
        type: "Cooling Centre",
        coordinates: [12.9716, 77.5946],
        color: "#e67e22"
    }

];


// 4. Add markers to map

demoLocations.forEach(function(location) {

    const marker = L.circleMarker(location.coordinates, {
        radius: 9,
        color: location.color,
        fillColor: location.color,
        fillOpacity: 0.85,
        weight: 2
    });

    marker.addTo(indiaMap);

    marker.bindPopup(`
        <h3>${location.name}</h3>
        <p><strong>Type:</strong> ${location.type}</p>
        <p><strong>Status:</strong> Illustrative demo marker</p>
        <small>Not a verified operational facility.</small>
    `);

});


// 5. Console message

console.log("HeatGrid India interactive map loaded!");
