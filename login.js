document.getElementById("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://127.0.0.1:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });
        const result = await response.json();

        if (response.status === 404) {
            alert("No account was found. Redirecting you to registration.");
            window.location.href = "REGISTRATION.HTML";
            return;
        }
        if (!response.ok) {
            alert(result.message || "Unable to log in.");
            return;
        }
        alert(result.message);
        window.location.href = "loginlink.html";
    } catch (error) {
        console.error(error);
        alert("Error connecting to server. Make sure app.py is running.");
    }
});
