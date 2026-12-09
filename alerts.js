
const riskFilter = document.getElementById("riskFilter");
const alertCards = document.querySelectorAll(".alert-card");
const emptyMessage = document.getElementById("emptyMessage");

riskFilter.addEventListener("change", function () {
    const selectedRisk = riskFilter.value;
    let visibleCount = 0;

    alertCards.forEach(function (card) {
        const cardRisk = card.dataset.risk;

        if (selectedRisk === "all" || selectedRisk === cardRisk) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    emptyMessage.hidden = visibleCount !== 0;
});
