
function checkPassword() {
    const password = document.getElementById("password").value;
    const result = document.getElementById("result");

    let score = 0;
    let feedback = [];

    const commonPasswords = [
        "password",
        "123456",
        "qwerty",
        "admin",
        "welcome",
        "abc123"
    ];

    if (password.length >= 8) {
        score++;
    } else {
        feedback.push("Use at least 8 characters.");
    }

    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        feedback.push("Add an uppercase letter.");
    }

    if (/[a-z]/.test(password)) {
        score++;
    } else {
        feedback.push("Add a lowercase letter.");
    }

    if (/[0-9]/.test(password)) {
        score++;
    } else {
        feedback.push("Add a number.");
    }

    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        score++;
    } else {
        feedback.push("Add a special character.");
    }

    if (commonPasswords.includes(password.toLowerCase())) {
        score -= 2;
        feedback.push("Avoid common passwords.");
    }

    if (/(.)\1{2,}/.test(password)) {
        score--;
        feedback.push("Avoid repeating the same character.");
    }

    let strength;

    if (score <= 2) {
        strength = "Weak";
    } else if (score <= 4) {
        strength = "Medium";
    } else {
        strength = "Strong";
    }

    if (password.length === 0) {
        result.textContent = "Please enter a password.";
        return;
    }

    let message = "Strength: " + strength;
    message += "\nScore: " + score + "/5";

    if (feedback.length > 0) {
        message += "\n\nSuggestions:\n- " + feedback.join("\n- ");
    } else {
        message += "\n\nGreat! Your password meets all checks.";
    }

    result.textContent = message;
}

function togglePassword() {
    const password = document.getElementById("password");
    const button = document.getElementById("toggleBtn");

    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide Password";
    } else {
        password.type = "password";
        button.textContent = "Show Password";
    }
}