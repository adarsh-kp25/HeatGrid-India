
// HEATGRID INDIA - DASHBOARD JAVASCRIPT

// Display current date and time

function updateDashboardTime() {

    const now = new Date();

    const dateTime = now.toLocaleString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    const dateElement = document.getElementById("dashboardDate");

    if (dateElement) {
        dateElement.textContent = dateTime;
    }
}

// Run when page loads

updateDashboardTime();

// Update the clock every minute

setInterval(updateDashboardTime, 60000);

console.log("HeatGrid India Dashboard loaded successfully!");
