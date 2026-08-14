// ================= VALIDATION FUNCTION =================
function validateform() {
    var FIRSTNAME = document.getElementById("firstName").value;
    var LASTNAME = document.getElementById("lastName").value;
    var ROLLNUMBER = document.getElementById("rollnumber").value;
    var EMAILID = document.getElementById("email").value;
    var MOBILE = document.getElementById("mobile").value;
    var PASSWORD = document.getElementById("password").value;

    // Gender check
    var gender = document.querySelector('input[name="gender"]:checked');

    if (FIRSTNAME.length < 5) {
        alert("First name must be more than 5 characters");
        return false;
    }

    if (LASTNAME.length < 5) {
        alert("Last name must be more than 5 characters");
        return false;
    }

    if (ROLLNUMBER.length !== 13) {
        alert("Roll number must be exactly 13 characters");
        return false;
    }

    if (!EMAILID.includes("@")) {
        alert("Email must contain @");
        return false;
    }

    if (MOBILE.length < 10) {
        alert("Mobile must contain at least 10 digits");
        return false;
    }

    if (!gender) {
        alert("Please select gender");
        return false;
    }

    if (PASSWORD.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    return true;
}

// ================= REGISTER FUNCTION =================
function registerUser(event) {
    event.preventDefault(); // stop page refresh

    if (!validateform()) {
        return;
    }

    const data = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        gender: document.querySelector('input[name="gender"]:checked').value,
        rollnumber: document.getElementById("rollnumber").value,
        email: document.getElementById("email").value,
        branch: document.querySelector('[name="branch"]').value,
        mobile: document.getElementById("mobile").value,
        password: document.getElementById("password").value
    };

    fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        alert(response.message);
        if (response.message === "Registered successfully!") {
            window.location.href = "login.html";
        }
    })
    .catch(err => {
        console.error(err);
        alert("Error connecting to server");
    });
}
