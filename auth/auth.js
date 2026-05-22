const API = "https://YOUR_BACKEND_URL";

async function registerUser() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let res = await fetch(API + "/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    });

    let data = await res.json();
    document.getElementById("status").innerText = data.status;
}

async function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let res = await fetch(API + "/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    });

    let data = await res.json();

    if (data.status === "ok") {
        localStorage.setItem("user", username);
        window.location.href = "../index.html";
    } else {
        document.getElementById("status").innerText = "Invalid login";
    }
}