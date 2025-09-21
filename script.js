const submitBtn = document.getElementById('submitBtn');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');
const confirmPassError = document.getElementById('confirmPassError');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (validateName() && validateEmail() && validatePassword() && validateConfirmPassword()) {
        alert("Form Submitted Successfully ✅");
    }
});

// ✅ Full Name Validation
function validateName() {
    let name = document.getElementById('name').value.trim();

    if (name.length === 0) {
        nameError.innerHTML = "Name is required";
        setIcon(nameError, "xmark", "red");
        return false;
    }

    // At least 2 words (letters only)
    if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)+$/.test(name)) {
        nameError.innerHTML = "Enter your full name (at least 2 words)";
        setIcon(nameError, "xmark", "red");
        return false;
    }

    nameError.innerHTML = "";
    setIcon(nameError, "check", "green");
    return true;
}

// ✅ Email Validation
function validateEmail() {
    let email = document.getElementById('email').value.trim();

    if (email.length === 0) {
        emailError.innerHTML = "Email is required";
        setIcon(emailError, "xmark", "red");
        return false;
    }

    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
        emailError.innerHTML = "Enter a valid email";
        setIcon(emailError, "xmark", "red");
        return false;
    }

    emailError.innerHTML = "";
    setIcon(emailError, "check", "green");
    return true;
}

// ✅ Password Validation
function validatePassword() {
    let password = document.getElementById('password').value;

    if (password.length === 0) {
        passError.innerHTML = "Password is required";
        setIcon(passError, "xmark", "red");
        return false;
    }

    // Must have uppercase, lowercase, digit & special char, 8–30 chars
    if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,30}$/.test(password)) {
        passError.innerHTML = "Password must include uppercase, lowercase, number & symbol";
        setIcon(passError, "xmark", "red");
        return false;
    }

    passError.innerHTML = "";
    setIcon(passError, "check", "green");
    return true;
}

// ✅ Confirm Password Validation
function validateConfirmPassword() {
    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirmPassword').value;

    if (confirmPassword.length === 0) {
        confirmPassError.innerHTML = "Confirm your password";
        setIcon(confirmPassError, "xmark", "red");
        return false;
    }

    if (password !== confirmPassword) {
        confirmPassError.innerHTML = "Passwords do not match";
        setIcon(confirmPassError, "xmark", "red");
        return false;
    }

    confirmPassError.innerHTML = "";
    setIcon(confirmPassError, "check", "green");
    return true;
}

// ✅ Helper function to set icons
function setIcon(errorElement, icon, color) {
    const iconEl = errorElement.previousElementSibling;
    iconEl.className = `fa-solid fa-${icon}`;
    iconEl.style.color = color;
    iconEl.style.transform = "scale(1.2)";
    setTimeout(() => {
        iconEl.style.transform = "scale(1)";
    }, 200);
}