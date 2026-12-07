
/* =================================
   HEATGRID INDIA - JAVASCRIPT
================================= */


/* 1. ACTIVE NAVIGATION */

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* 2. BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* 3. REPORT FORM VALIDATION */

const reportForm = document.getElementById("reportForm");

reportForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const facility = document.getElementById("facility").value;

    const location = document.getElementById("location").value.trim();

    if (name === "" || facility === "" || location === "") {

        alert("Please fill in all required fields.");

        return;

    }

    alert(
        "Thank you, " + name +
        "! Your report form was validated. " +
        "This prototype does not save or send reports yet."
    );

    reportForm.reset();

});


/* 4. CONSOLE MESSAGE */

console.log("HeatGrid India website loaded successfully!");

