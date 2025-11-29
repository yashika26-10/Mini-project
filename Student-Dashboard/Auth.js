// Get users from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Registration
const registerBtn = document.getElementById("registerBtn");
if (registerBtn) {
    registerBtn.addEventListener("click", () => {
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirm = document.getElementById("regConfirm").value;
        const error = document.getElementById("registerError");

        error.innerText = "";
        if (!name || !email || !password || !confirm) return error.innerText = "Please fill all fields";
        if (password !== confirm) return error.innerText = "Passwords do not match";
        if (users.find(u => u.email === email)) return error.innerText = "Email already exists";

        users.push({name, email, password});
        localStorage.setItem("users", JSON.stringify(users));
        alert("Registration successful! Please login.");
        window.location.href = "index.html";
    });
}

// Login
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const error = document.getElementById("loginError");

        error.innerText = "";
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(user));
            window.location.href = "dashboard.html";
        } else {
            error.innerText = "Invalid email or password";
        }
    });
}

// Check login for dashboard
if (window.location.pathname.includes("dashboard.html")) {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) window.location.href = "index.html"; // redirect if not logged in
    document.getElementById("userName").innerText = user.name;
}

// Logout function
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
