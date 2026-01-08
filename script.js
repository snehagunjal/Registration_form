document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;
    document.getElementById("topError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    // values
    let fname = document.getElementById("fname");
    let lname = document.getElementById("lname");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");
    let terms = document.getElementById("terms");

    // Clear errors
    document.querySelectorAll(".error").forEach(e => e.innerText = "");
    document.querySelectorAll("input").forEach(i => i.classList.remove("error-border"));

    if (fname.value === "") {
        fname.classList.add("error-border");
        document.getElementById("fnameErr").innerText = "First Name required";
        valid = false;
    }

    if (lname.value === "") {
        lname.classList.add("error-border");
        document.getElementById("lnameErr").innerText = "Last Name required";
        valid = false;
    }

    if (email.value === "" || email.value.includes("tempmail")) {
        email.classList.add("error-border");
        document.getElementById("emailErr").innerText = "Enter valid email";
        valid = false;
    }

    if (phone.value.length < 10) {
        phone.classList.add("error-border");
        document.getElementById("phoneErr").innerText = "Enter valid phone number";
        valid = false;
    }

    let genderChecked = document.querySelector('input[name="gender"]:checked');
    if (!genderChecked) {
        document.getElementById("genderErr").innerText = "Select gender";
        valid = false;
    }

    if (password.value !== confirmPassword.value || password.value.length < 6) {
        document.getElementById("passErr").innerText = "Passwords must match & be strong";
        valid = false;
    }

    if (!terms.checked) {
        document.getElementById("termsErr").innerText = "Accept terms & conditions";
        valid = false;
    }

    if (!valid) {
        document.getElementById("topError").innerText = "❌ Please fix the errors below";
        return;
    }

    document.getElementById("successMsg").innerText =
        "✅ Registration Successful! Your profile has been submitted.";

    document.getElementById("regForm").reset();
});

// Password 
document.getElementById("password").addEventListener("input", function () {
    let strength = document.getElementById("strength");
    if (this.value.length < 4) {
        strength.innerText = "Weak Password";
        strength.style.color = "red";
    } else if (this.value.length < 7) {
        strength.innerText = "Medium Password";
        strength.style.color = "orange";
    } else {
        strength.innerText = "Strong Password";
        strength.style.color = "green";
    }
});
