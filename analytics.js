
/* =================================
   HEATGRID INDIA - ANALYTICS SYSTEM
================================= */

// Sample temperature data for demonstration only

const temperatureData = {
    labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ],

    datasets: [
        {
            label: "Sample Temperature (°C)",

            data: [34, 36, 35, 39, 38, 41, 37],

            borderColor: "#16834a",

            backgroundColor: "rgba(22, 131, 74, 0.12)",

            borderWidth: 3,

            fill: true,

            tension: 0.4,

            pointRadius: 5,

            pointBackgroundColor: "#16834a"
        }
    ]
};


// Create temperature chart

const chartCanvas = document.getElementById("temperatureChart");

if (chartCanvas && typeof Chart !== "undefined") {

    new Chart(chartCanvas, {

        type: "line",

        data: temperatureData,

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: true,
                    position: "top"
                },

                tooltip: {
                    enabled: true
                }

            },

            scales: {

                y: {
                    beginAtZero: false,

                    title: {
                        display: true,
                        text: "Temperature (°C)"
                    }
                },

                x: {
                    title: {
                        display: true,
                        text: "Days"
                    }
                }

            }

        }

    });

} else {

    console.error(
        "Chart.js is not loaded or chart canvas is missing."
    );

}

console.log("HeatGrid Analytics Dashboard loaded!");

/* =================================
   CITY-WISE HEAT RISK SELECTOR
================================= */

const citySelector = document.getElementById("citySelector");

const cityRiskDetails = document.getElementById("cityRiskDetails");

// Illustrative demonstration data only

const cityRiskData = {

    Delhi: {
        risk: "High",
        temperature: "39°C",
        message: "Heat safety awareness is important."
    },

    Ahmedabad: {
        risk: "High",
        temperature: "40°C",
        message: "Stay hydrated and avoid peak afternoon heat."
    },

    Mumbai: {
        risk: "Moderate",
        temperature: "33°C",
        message: "Follow local heat safety guidance."
    },

    Jaipur: {
        risk: "High",
        temperature: "38°C",
        message: "Use shade and maintain hydration."
    },

    Bengaluru: {
        risk: "Low",
        temperature: "29°C",
        message: "Continue regular heat safety precautions."
    }

};


function updateCityRisk() {

    const selectedCity = citySelector.value;

    const city = cityRiskData[selectedCity];

    if (!city) return;

    cityRiskDetails.innerHTML = `
        <h3>${selectedCity} Heat Risk Overview</h3>

        <p><strong>Risk Category:</strong> ${city.risk}</p>

        <p><strong>Sample Temperature:</strong> ${city.temperature}</p>

        <p><strong>Safety Advice:</strong> ${city.message}</p>

        <p><small>Demonstration data only — not live weather.</small></p>
    `;

}


if (citySelector && cityRiskDetails) {

    citySelector.addEventListener("change", updateCityRisk);

    updateCityRisk();

}

console.log("City risk selector activated!");
