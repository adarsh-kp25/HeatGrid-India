
/* =================================
   HEATGRID INDIA - REPORT SYSTEM
================================= */

const reportForm = document.getElementById("communityReportForm");

const reportMessage = document.getElementById("reportMessage");

reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("reporterName").value.trim();
    const email = document.getElementById("reporterEmail").value.trim();
    const facility = document.getElementById("facilityType").value;
    const facilityName = document.getElementById("facilityName").value.trim();
    const city = document.getElementById("city").value.trim();
    const state = document.getElementById("state").value.trim();
    const address = document.getElementById("facilityAddress").value.trim();

    if (
        !name ||
        !email ||
        !facility ||
        !facilityName ||
        !city ||
        !state ||
        !address
    ) {
        reportMessage.textContent = "Please complete all required fields.";
        return;
    }

    reportMessage.textContent =
        "Thank you, " + name +
        "! Your report has passed form validation. " +
        "It has NOT been sent or saved yet.";

    reportForm.reset();

});

console.log("HeatGrid community report form loaded!");

