/* =================================
   HEATGRID INDIA - REGISTER SYSTEM
================================= */

const registerForm = document.getElementById("registerForm");

const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("registerEmail").value.trim();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const role = document.getElementById("userRole").value;

    if (!name || !email || !password || !confirmPassword || !role) {

        showMessage("Please complete all fields.", "red");

        return;
    }

    if (password.length < 6) {

        showMessage("Password must contain at least 6 characters.", "red");

        return;
    }

    if (password !== confirmPassword) {

        showMessage("Passwords do not match. Please try again.", "red");

        return;
    }

    showMessage(
        "Registration form validated successfully! Real account creation is not connected yet.",
        "green"
    );

    console.log("Registration validation completed.");

});

function showMessage(message, color) {

    registerMessage.textContent = message;

    registerMessage.style.color = color;

}

console.log("HeatGrid registration system loaded!");