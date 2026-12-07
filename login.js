/* =================================
   HEATGRID INDIA - LOGIN SYSTEM
================================= */

const loginForm = document.getElementById("loginForm");

const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    if (!email || !password) {

        loginMessage.textContent = "Please enter email and password.";

        loginMessage.style.color = "red";

        return;
    }

    if (password.length < 6) {

        loginMessage.textContent =
            "Password must contain at least 6 characters.";

        loginMessage.style.color = "red";

        return;
    }

    loginMessage.textContent =
        "Demo validation successful! Real authentication is not connected yet.";

    loginMessage.style.color = "green";

    console.log("Login form validation completed.");

});

console.log("HeatGrid login system loaded!");