
/* =================================
   HEATGRID INDIA - FACILITIES
================================= */

// Get HTML elements

const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const facilityCards = document.querySelectorAll(".facility-card");
const emptyMessage = document.getElementById("emptyMessage");


// Search and filter function

function filterFacilities() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedType = typeFilter.value;

    let visibleCount = 0;

    facilityCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        const cardType = card.dataset.type;

        const matchesSearch = cardText.includes(searchText);

        const matchesType =
            selectedType === "all" || cardType === selectedType;

        if (matchesSearch && matchesType) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Show message when no results are found

    emptyMessage.hidden = visibleCount !== 0;

}


// Listen for user input

searchInput.addEventListener("input", filterFacilities);

typeFilter.addEventListener("change", filterFacilities);


// Initial display

filterFacilities();

console.log("HeatGrid Facilities page loaded!");

