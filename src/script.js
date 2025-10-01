document.addEventListener("DOMContentLoaded", function () {
    const userId = localStorage.getItem("user_id");
    const authButtons = document.getElementById("auth-buttons");

    if (userId) {
        authButtons.innerHTML = '<button onclick="logout()">Logout</button>';
    } else {
        authButtons.innerHTML = '<button id="login-btn">Login</button><button id="register-btn">Register</button>';

        // Add event listeners after the buttons are created
        setTimeout(() => {
            const loginBtn = document.getElementById("login-btn");
            const registerBtn = document.getElementById("register-btn");
            
            if (loginBtn) {
                loginBtn.addEventListener("click", () => {
                    window.location.href = "login.html";
                });
            }
            
            if (registerBtn) {
                registerBtn.addEventListener("click", () => {
                    window.location.href = "register.html";
                });
            }
        }, 0);
    }

    loadServices(Boolean(userId));
});

// Load services dynamically
function loadServices(isLoggedIn) {
    fetch("http://localhost/smart_home_service_hub/backend/get_services.php")
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            const servicesDiv = document.getElementById("services");
            servicesDiv.innerHTML = "";

            if (!data || data.length === 0) {
                servicesDiv.innerHTML = "<p>No services available.</p>";
                return;
            }

            data.forEach(service => {
                const serviceCard = document.createElement('div');
                serviceCard.className = 'service-card';
                
                let buttonHtml = '';
                if (isLoggedIn) {
                    buttonHtml = '<button onclick="bookService(' + service.id + ')">Book Now</button>';
                } else {
                    buttonHtml = '<p>Login to book services</p>';
                }
                
                serviceCard.innerHTML = '<h3>' + service.service_name + '</h3><p>' + service.description + '</p>' + buttonHtml;
                servicesDiv.appendChild(serviceCard);
            });
        })
        .catch(error => {
            console.error("Error fetching services:", error);
            const servicesDiv = document.getElementById("services");
            servicesDiv.innerHTML = "<p>Error loading services. Please try again later.</p>";
        });
}

// Handle login (store user_id in localStorage)
function loginUser() {
    const email = prompt("Enter your email:");
    if (!email) return;

    const password = prompt("Enter your password:");
    if (!password) return;

    fetch("http://localhost/smart_home_service_hub/backend/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "email=" + encodeURIComponent(email) + "&password=" + encodeURIComponent(password)
    } )
}
